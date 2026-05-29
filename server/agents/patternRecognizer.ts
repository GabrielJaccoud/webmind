import type { Agent, AgentContext, PatternRecognizerOutput } from "./types";
import { askLLMForJSON, buildSignalsBlock } from "./llmHelper";

export const patternRecognizer: Agent<PatternRecognizerOutput> = {
  name: "pattern_recognizer",
  displayName: "Pattern Recognizer",
  role: "Maps UX patterns: navigation, layout grids, content hierarchy, CTAs, mobile adaptation.",

  async run(ctx: AgentContext): Promise<PatternRecognizerOutput> {
    const system = `You are the Pattern Recognizer agent of the WebMind swarm.
You analyze the structural and behavioral UX patterns of a website.

Return ONLY valid JSON.`;

    const user = `Site: ${ctx.url}

REAL SIGNALS:
${buildSignalsBlock(ctx.inspection)}

Produce this exact JSON:

{
  "uxPatterns": {
    "navigationStyle": "string — e.g. 'Minimal top nav with mega menu'",
    "layoutGrid": "string — e.g. '12-column with fluid breakpoints'",
    "contentHierarchy": "string — how attention flows",
    "cta": "string — primary CTA strategy",
    "loadingStates": "string — e.g. 'Skeleton screens with shimmer'",
    "mobileAdaptation": "string — how the site adapts to mobile",
    "keyPatterns": ["4-7 distinctive UX patterns used"]
  }
}

Be specific and observational, not generic.`;

    return await askLLMForJSON<PatternRecognizerOutput>(system, user);
  },
};
