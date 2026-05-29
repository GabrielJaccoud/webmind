export * from "./types";
export { runAgentSwarm } from "./orchestrator";
export { visualAuditor } from "./visualAuditor";
export { techDetective } from "./techDetective";
export { motionAnalyst } from "./motionAnalyst";
export { patternRecognizer } from "./patternRecognizer";
export { bibleComposer } from "./bibleComposer";
export { modeGenerator } from "./modeGenerator";

import type { AgentName } from "./types";

/** Public-facing metadata for the agent roster (used by the UI). */
export const AGENT_METADATA: Record<AgentName, {
  displayName: string;
  role: string;
  accent: "gold" | "steel";
  order: number;
}> = {
  visual_auditor: {
    displayName: "Visual Auditor",
    role: "Reads the site like a creative director",
    accent: "gold",
    order: 1,
  },
  tech_detective: {
    displayName: "Tech Detective",
    role: "Identifies frameworks, libraries & infrastructure",
    accent: "steel",
    order: 2,
  },
  motion_analyst: {
    displayName: "Motion Analyst",
    role: "Deconstructs animations, easings & timing",
    accent: "gold",
    order: 3,
  },
  pattern_recognizer: {
    displayName: "Pattern Recognizer",
    role: "Maps UX patterns, layout & navigation",
    accent: "steel",
    order: 4,
  },
  bible_composer: {
    displayName: "Bible Composer",
    role: "Synthesizes findings into a Design Bible",
    accent: "gold",
    order: 5,
  },
  mode_generator: {
    displayName: "Mode Generator",
    role: "Crafts AI prompts and dev-ready code",
    accent: "steel",
    order: 6,
  },
};
