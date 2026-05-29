import type { Agent, AgentContext, BibleComposerOutput } from "./types";
import { askLLMForJSON } from "./llmHelper";

export const bibleComposer: Agent<BibleComposerOutput> = {
  name: "bible_composer",
  displayName: "Bible Composer",
  role: "Synthesizes the agents' findings into a polished narrative.",

  async run(ctx: AgentContext): Promise<BibleComposerOutput> {
    const visual = ctx.upstream.visual_auditor?.output;
    const tech = ctx.upstream.tech_detective?.output;
    const motion = ctx.upstream.motion_analyst?.output;
    const patterns = ctx.upstream.pattern_recognizer?.output;

    const system = `You are the Bible Composer agent of the WebMind swarm.
Your job is to read the findings from your fellow agents and weave them into a polished, editorial narrative
that captures the soul of the site as a single creative document.

Return ONLY valid JSON.`;

    const user = `Site: ${ctx.url}

UPSTREAM AGENT FINDINGS:

VISUAL AUDITOR:
${JSON.stringify(visual, null, 2)}

TECH DETECTIVE:
${JSON.stringify(tech, null, 2)}

MOTION ANALYST:
${JSON.stringify(motion, null, 2)}

PATTERN RECOGNIZER:
${JSON.stringify(patterns, null, 2)}

Compose an editorial-quality summary. Return:

{
  "narrative": "string — 3-4 elegant paragraphs (not bullet points). Tie design language, motion, tech and UX into one story. Editorial tone, like a feature in a design magazine.",
  "pitch": ["3 short lines — an elevator pitch for the site's identity"]
}`;

    return await askLLMForJSON<BibleComposerOutput>(system, user);
  },
};
