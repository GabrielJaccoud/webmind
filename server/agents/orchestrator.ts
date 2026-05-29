import type {
  Agent, AgentContext, AgentName, AgentReport, OrchestratorResult,
  VisualAuditorOutput, TechDetectiveOutput, MotionAnalystOutput,
  PatternRecognizerOutput, BibleComposerOutput, ModeGeneratorOutput,
} from "./types";
import { inspectSite } from "../siteInspector";
import { visualAuditor } from "./visualAuditor";
import { techDetective } from "./techDetective";
import { motionAnalyst } from "./motionAnalyst";
import { patternRecognizer } from "./patternRecognizer";
import { bibleComposer } from "./bibleComposer";
import { modeGenerator } from "./modeGenerator";

export interface OrchestratorEvents {
  /** Called whenever an agent transitions state. Useful for live UI updates. */
  onAgentUpdate?: (report: AgentReport) => void | Promise<void>;
}

/**
 * Runs the full WebMind agent swarm.
 *
 * Execution graph:
 *   inspect → [Visual Auditor || Tech Detective || Motion Analyst || Pattern Recognizer]   (parallel)
 *           → Bible Composer (depends on the four above)
 *           → Mode Generator (depends on the four above)
 */
export async function runAgentSwarm(
  url: string,
  events: OrchestratorEvents = {},
): Promise<OrchestratorResult> {
  const hostname = new URL(url).hostname.replace(/^www\./, "");

  // 1. Site inspection (deterministic, no LLM)
  const inspection = await inspectSite(url);

  const reports: Record<AgentName, AgentReport> = {} as any;

  const runAgent = async <T>(agent: Agent<T>, ctx: AgentContext): Promise<T> => {
    const startedAt = Date.now();
    const initial: AgentReport = {
      agent: agent.name,
      status: "running",
      startedAt,
    };
    reports[agent.name] = initial;
    await events.onAgentUpdate?.(initial);

    try {
      const output = await agent.run(ctx);
      const completedAt = Date.now();
      const report: AgentReport = {
        agent: agent.name,
        status: "completed",
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        output,
      };
      reports[agent.name] = report;
      await events.onAgentUpdate?.(report);
      return output;
    } catch (err: any) {
      const completedAt = Date.now();
      const report: AgentReport = {
        agent: agent.name,
        status: "failed",
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        error: err?.message || String(err),
      };
      reports[agent.name] = report;
      await events.onAgentUpdate?.(report);
      throw err;
    }
  };

  const baseCtx: AgentContext = { url, hostname, inspection, upstream: {} };

  // Mark all agents as pending up front so the UI can render the full swarm
  const allAgents: AgentName[] = [
    "visual_auditor", "tech_detective", "motion_analyst",
    "pattern_recognizer", "bible_composer", "mode_generator",
  ];
  for (const name of allAgents) {
    const pending: AgentReport = { agent: name, status: "pending", startedAt: 0 };
    reports[name] = pending;
    await events.onAgentUpdate?.(pending);
  }

  // 2. Run the four primary agents in parallel
  const [visual, tech, motion, patterns] = await Promise.all([
    runAgent<VisualAuditorOutput>(visualAuditor, baseCtx),
    runAgent<TechDetectiveOutput>(techDetective, baseCtx),
    runAgent<MotionAnalystOutput>(motionAnalyst, baseCtx),
    runAgent<PatternRecognizerOutput>(patternRecognizer, baseCtx),
  ]);

  // 3. Run synthesis agents with upstream context
  const synthesisCtx: AgentContext = {
    ...baseCtx,
    upstream: {
      visual_auditor: reports.visual_auditor,
      tech_detective: reports.tech_detective,
      motion_analyst: reports.motion_analyst,
      pattern_recognizer: reports.pattern_recognizer,
    },
  };

  const [bible, modes] = await Promise.all([
    runAgent<BibleComposerOutput>(bibleComposer, synthesisCtx),
    runAgent<ModeGeneratorOutput>(modeGenerator, synthesisCtx),
  ]);

  return {
    reports,
    visualAuditor: visual,
    techDetective: tech,
    motionAnalyst: motion,
    patternRecognizer: patterns,
    bibleComposer: bible,
    modeGenerator: modes,
  };
}
