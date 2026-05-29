/**
 * WebMind Agent System — Shared Types
 *
 * Six specialized agents collaborate to produce the final Design Bible.
 * Each agent receives the same site inspection input and a focused prompt,
 * producing a typed slice of the final analysis.
 */

import type { SiteInspectionResult } from "../siteInspector";

export type AgentName =
  | "visual_auditor"
  | "tech_detective"
  | "motion_analyst"
  | "pattern_recognizer"
  | "bible_composer"
  | "mode_generator";

export type AgentStatus = "pending" | "running" | "completed" | "failed";

export interface AgentReport {
  agent: AgentName;
  status: AgentStatus;
  startedAt: number;
  completedAt?: number;
  durationMs?: number;
  output?: any;
  error?: string;
}

export interface AgentContext {
  url: string;
  hostname: string;
  inspection: SiteInspectionResult;
  /** Reports from agents that already finished (for downstream agents). */
  upstream: Partial<Record<AgentName, AgentReport>>;
}

export interface Agent<TOutput = any> {
  name: AgentName;
  displayName: string;
  role: string;
  run(ctx: AgentContext): Promise<TOutput>;
}

// ─── Output shapes per agent ──────────────────────────────────────────────────

export interface VisualAuditorOutput {
  siteName: string;
  designStyle: string;
  summary: string;
  emotionalTone: {
    label: string;
    description: string;
    keywords: string[];
  };
  colors: Array<{
    name: string;
    hex: string;
    usage: string;
    emotion: string;
  }>;
  typography: {
    primaryFont: string;
    secondaryFont?: string;
    headingWeight?: string;
    bodyWeight?: string;
    letterSpacing: string;
    typographyPersonality: string;
    bodyStyle?: string;
  };
}

export interface TechDetectiveOutput {
  frameworks: string[];
  libraries: string[];
  infrastructure: string[];
  evidence: Array<{ tech: string; signal: string }>;
  cmsOrPlatform?: string;
}

export interface MotionAnalystOutput {
  motionSystem: {
    overallRhythm: string;
    primaryEasing: string;
    averageDuration: string;
    effects: Array<{
      name: string;
      description: string;
      intensity: "subtle" | "moderate" | "dramatic";
    }>;
    scrollBehavior: string;
    microInteractions: string;
  };
}

export interface PatternRecognizerOutput {
  uxPatterns: {
    navigationStyle: string;
    layoutGrid: string;
    contentHierarchy: string;
    cta: string;
    loadingStates: string;
    mobileAdaptation: string;
    keyPatterns: string[];
  };
}

export interface BibleComposerOutput {
  /** A polished overall narrative tying every section together. */
  narrative: string;
  /** Three-line elevator pitch summarizing the site's identity. */
  pitch: string[];
}

export interface ModeGeneratorOutput {
  aiPrompts: Array<{
    title: string;
    context: string;
    prompt: string;
  }>;
  codeSnippets: Array<{
    title: string;
    language: string;
    description: string;
    code: string;
  }>;
  devTutorial: Array<{
    step: number;
    title: string;
    description: string;
    tip?: string;
  }>;
}

export interface OrchestratorResult {
  reports: Record<AgentName, AgentReport>;
  visualAuditor: VisualAuditorOutput;
  techDetective: TechDetectiveOutput;
  motionAnalyst: MotionAnalystOutput;
  patternRecognizer: PatternRecognizerOutput;
  bibleComposer: BibleComposerOutput;
  modeGenerator: ModeGeneratorOutput;
}
