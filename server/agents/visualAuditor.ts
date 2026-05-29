import type { Agent, AgentContext, VisualAuditorOutput } from "./types";
import { askLLMForJSON, buildSignalsBlock } from "./llmHelper";

export const visualAuditor: Agent<VisualAuditorOutput> = {
  name: "visual_auditor",
  displayName: "Visual Auditor",
  role: "Reads the site like a creative director — palette, mood, typography, emotional tone.",

  async run(ctx: AgentContext): Promise<VisualAuditorOutput> {
    const system = `You are the Visual Auditor agent of the WebMind swarm.
You read websites the way a senior creative director would — perceiving palette, hierarchy, typography
and emotional intent. Your output feeds the Design Bible's Colors, Typography and Emotional Tone sections.

Return ONLY a single valid JSON object — no markdown, no commentary.`;

    const user = `Site to audit: ${ctx.url}

REAL TECHNICAL SIGNALS DETECTED FROM THE SITE:
${buildSignalsBlock(ctx.inspection)}

Using the signals above plus your knowledge of "${ctx.hostname}", produce this exact JSON:

{
  "siteName": "string — clean brand name",
  "designStyle": "string — e.g. 'Luxury Premium', 'Cinematic Minimalist', 'Cyberpunk Brutalist', 'Editorial Serif'",
  "summary": "string — 2-3 sentences capturing the site's design DNA",
  "emotionalTone": {
    "label": "string — concise emotional descriptor",
    "description": "string — 1-2 sentences",
    "keywords": ["3-6 emotional keywords"]
  },
  "colors": [
    { "name": "string", "hex": "#RRGGBB", "usage": "string", "emotion": "string" }
  ],
  "typography": {
    "primaryFont": "string — best-guess font family",
    "secondaryFont": "optional string",
    "headingWeight": "optional string (e.g. '700')",
    "bodyWeight": "optional string",
    "letterSpacing": "tight | normal | wide",
    "typographyPersonality": "string — 1 sentence describing how the type feels",
    "bodyStyle": "optional string — sample body-text style"
  }
}

Rules:
- Provide AT LEAST 5 colors covering background, foreground, primary, secondary, accent.
- If color hints are present, use them as anchors; otherwise infer from the brand's visual identity.
- Be specific and evocative — never generic.`;

    return await askLLMForJSON<VisualAuditorOutput>(system, user);
  },
};
