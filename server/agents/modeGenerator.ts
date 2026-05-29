import type { Agent, AgentContext, ModeGeneratorOutput } from "./types";
import { askLLMForJSON } from "./llmHelper";

export const modeGenerator: Agent<ModeGeneratorOutput> = {
  name: "mode_generator",
  displayName: "Mode Generator",
  role: "Crafts AI Mode prompts/snippets and the Dev Human Mode VS Code tutorial.",

  async run(ctx: AgentContext): Promise<ModeGeneratorOutput> {
    const visual = ctx.upstream.visual_auditor?.output;
    const tech = ctx.upstream.tech_detective?.output;
    const motion = ctx.upstream.motion_analyst?.output;
    const patterns = ctx.upstream.pattern_recognizer?.output;

    const system = `You are the Mode Generator agent of the WebMind swarm.
You translate the analysis into actionable outputs in two modes:
  AI MODE → ready-to-paste prompts and code snippets
  DEV HUMAN MODE → step-by-step VS Code tutorial with practical tips

Return ONLY valid JSON.`;

    const user = `Site: ${ctx.url}

UPSTREAM FINDINGS:

VISUAL: ${JSON.stringify(visual)}
TECH: ${JSON.stringify(tech)}
MOTION: ${JSON.stringify(motion)}
PATTERNS: ${JSON.stringify(patterns)}

Produce:

{
  "aiPrompts": [
    {
      "title": "string — what the prompt achieves",
      "context": "string — when to use it",
      "prompt": "string — full ready-to-paste prompt for an AI like Cursor/GPT/Claude"
    }
  ],
  "codeSnippets": [
    {
      "title": "string",
      "language": "css | js | tsx | html",
      "description": "string",
      "code": "string — actual working code"
    }
  ],
  "devTutorial": [
    {
      "step": 1,
      "title": "string",
      "description": "string — what to do in this step",
      "tip": "optional string — pro tip"
    }
  ]
}

Provide AT LEAST 3 prompts, 3 snippets, 5 tutorial steps.
The tutorial should walk a developer through recreating the most distinctive design element of this site in VS Code.
Snippets must be runnable and reflect the detected stack (e.g. if Framer Motion was detected, prefer Framer Motion).`;

    return await askLLMForJSON<ModeGeneratorOutput>(system, user);
  },
};
