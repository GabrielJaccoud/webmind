import type { Agent, AgentContext, MotionAnalystOutput } from "./types";
import { askLLMForJSON, buildSignalsBlock } from "./llmHelper";

export const motionAnalyst: Agent<MotionAnalystOutput> = {
  name: "motion_analyst",
  displayName: "Motion Analyst",
  role: "Deconstructs animations, easings, scroll behaviors and micro-interactions.",

  async run(ctx: AgentContext): Promise<MotionAnalystOutput> {
    const system = `You are the Motion Analyst agent of the WebMind swarm.
You deconstruct the motion language of a website — animations, easings, durations, scroll choreography, micro-interactions.

Return ONLY valid JSON.`;

    const user = `Site: ${ctx.url}

REAL TECHNICAL SIGNALS:
${buildSignalsBlock(ctx.inspection)}

Detected animation libraries: ${[
      ctx.inspection.hasGSAP ? "GSAP" : null,
      ctx.inspection.hasFramerMotion ? "Framer Motion" : null,
      ctx.inspection.hasThreeJS ? "Three.js" : null,
      ctx.inspection.hasWebGL ? "WebGL" : null,
    ].filter(Boolean).join(", ") || "none directly detected"}

Produce this exact JSON:

{
  "motionSystem": {
    "overallRhythm": "string — e.g. 'Slow & Cinematic', 'Energetic & Snappy', 'Restrained & Editorial'",
    "primaryEasing": "string — e.g. 'cubic-bezier(0.16, 1, 0.3, 1)' or 'ease-out'",
    "averageDuration": "string — e.g. '0.6s' or '800ms'",
    "effects": [
      {
        "name": "string — e.g. 'Parallax scroll', 'Glassmorphism', 'Magnetic cursor', 'Stagger reveal'",
        "description": "string — how it feels and where it appears",
        "intensity": "subtle | moderate | dramatic"
      }
    ],
    "scrollBehavior": "string — describes how the page reacts to scroll",
    "microInteractions": "string — describes hover/focus/press feedback"
  }
}

Provide AT LEAST 4 effects, ordered from most prominent to subtle.`;

    return await askLLMForJSON<MotionAnalystOutput>(system, user);
  },
};
