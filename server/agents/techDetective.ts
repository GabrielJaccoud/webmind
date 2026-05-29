import type { Agent, AgentContext, TechDetectiveOutput } from "./types";
import { askLLMForJSON, buildSignalsBlock } from "./llmHelper";

export const techDetective: Agent<TechDetectiveOutput> = {
  name: "tech_detective",
  displayName: "Tech Detective",
  role: "Identifies frameworks, libraries, CMS and infrastructure from real HTML evidence.",

  async run(ctx: AgentContext): Promise<TechDetectiveOutput> {
    // Start with the deterministic detections from the inspector
    const detected = {
      frameworks: [...ctx.inspection.detectedFrameworks],
      libraries: [...ctx.inspection.detectedLibraries],
      infrastructure: [...ctx.inspection.detectedInfrastructure],
    };

    const system = `You are the Tech Detective agent of the WebMind swarm.
You identify the real tech stack of a website using direct HTML/script evidence and your knowledge.

Return ONLY valid JSON.`;

    const user = `Site: ${ctx.url}

REAL SIGNALS DETECTED VIA HTML INSPECTION:
${buildSignalsBlock(ctx.inspection)}

The inspector ALREADY confirmed these (treat as ground truth — do not remove them):
- Frameworks: ${detected.frameworks.join(", ") || "none"}
- Libraries: ${detected.libraries.join(", ") || "none"}
- Infrastructure: ${detected.infrastructure.join(", ") || "none"}

Augment the list with confident additions based on your knowledge of "${ctx.hostname}".
Provide concrete evidence for any addition.

Return this exact JSON shape:

{
  "frameworks": ["string array — frontend frameworks"],
  "libraries": ["string array — UI/animation/3D/utility libraries"],
  "infrastructure": ["string array — CDN, hosting, analytics, CMS"],
  "evidence": [
    { "tech": "string", "signal": "string — short evidence" }
  ],
  "cmsOrPlatform": "optional string"
}

Provide AT LEAST 3 evidence entries. Keep arrays deduplicated.`;

    const llmOutput = await askLLMForJSON<TechDetectiveOutput>(system, user);

    // Merge detector + LLM (detector is authoritative)
    return {
      frameworks: Array.from(new Set([...detected.frameworks, ...(llmOutput.frameworks || [])])),
      libraries: Array.from(new Set([...detected.libraries, ...(llmOutput.libraries || [])])),
      infrastructure: Array.from(new Set([...detected.infrastructure, ...(llmOutput.infrastructure || [])])),
      evidence: llmOutput.evidence || [],
      cmsOrPlatform: llmOutput.cmsOrPlatform,
    };
  },
};
