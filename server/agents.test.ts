import { describe, it, expect, vi } from "vitest";
import { runAgentSwarm } from "./agents";

/**
 * Agent Swarm Integration Tests
 * Tests the orchestrator, agent lifecycle, and output composition.
 */

describe("Agent Swarm", () => {
  it("should run all six agents in sequence with progress tracking", async () => {
    const updates: string[] = [];
    const result = await runAgentSwarm("https://example.com", {
      onAgentUpdate: (report) => {
        updates.push(`${report.agent}:${report.status}`);
      },
    });

    // Verify all agents ran
    expect(result.visualAuditor).toBeDefined();
    expect(result.techDetective).toBeDefined();
    expect(result.motionAnalyst).toBeDefined();
    expect(result.patternRecognizer).toBeDefined();
    expect(result.bibleComposer).toBeDefined();
    expect(result.modeGenerator).toBeDefined();

    // Verify progress updates were fired
    expect(updates.length).toBeGreaterThan(0);
    expect(updates.some((u) => u.includes("running"))).toBe(true);
    expect(updates.some((u) => u.includes("completed"))).toBe(true);
  });

  it("should produce a valid Design Bible from Visual Auditor", async () => {
    const result = await runAgentSwarm("https://example.com");
    const visual = result.visualAuditor;

    expect(visual.siteName).toBeTruthy();
    expect(visual.designStyle).toBeTruthy();
    expect(visual.summary).toBeTruthy();
    expect(visual.emotionalTone).toBeDefined();
    expect(visual.emotionalTone.label).toBeTruthy();
    expect(visual.colors.length).toBeGreaterThan(0);
    expect(visual.typography).toBeDefined();
    expect(visual.typography.primaryFont).toBeTruthy();
  });

  it("should detect real frameworks and libraries", async () => {
    const result = await runAgentSwarm("https://example.com");
    const tech = result.techDetective;

    expect(Array.isArray(tech.frameworks)).toBe(true);
    expect(Array.isArray(tech.libraries)).toBe(true);
    expect(Array.isArray(tech.infrastructure)).toBe(true);
  });

  it("should analyze motion systems and effects", async () => {
    const result = await runAgentSwarm("https://example.com");
    const motion = result.motionAnalyst;

    expect(motion.motionSystem).toBeDefined();
    expect(motion.motionSystem.overallRhythm).toBeTruthy();
    expect(motion.motionSystem.primaryEasing).toBeTruthy();
    expect(Array.isArray(motion.motionSystem.effects)).toBe(true);
  });

  it("should map UX patterns and layout", async () => {
    const result = await runAgentSwarm("https://example.com");
    const patterns = result.patternRecognizer;

    expect(patterns.uxPatterns).toBeDefined();
    expect(patterns.uxPatterns.navigationStyle).toBeTruthy();
    expect(patterns.uxPatterns.layoutGrid).toBeTruthy();
    expect(Array.isArray(patterns.uxPatterns.keyPatterns)).toBe(true);
  });

  it("should compose a narrative and three-line pitch", async () => {
    const result = await runAgentSwarm("https://example.com");
    const bible = result.bibleComposer;

    expect(bible.narrative).toBeTruthy();
    expect(bible.narrative.length).toBeGreaterThan(50);
    expect(Array.isArray(bible.pitch)).toBe(true);
    expect(bible.pitch.length).toBe(3);
    bible.pitch.forEach((line) => {
      expect(typeof line).toBe("string");
      expect(line.length).toBeGreaterThan(0);
    });
  });

  it("should generate AI prompts and code snippets", async () => {
    const result = await runAgentSwarm("https://example.com");
    const modes = result.modeGenerator;

    expect(Array.isArray(modes.aiPrompts)).toBe(true);
    expect(modes.aiPrompts.length).toBeGreaterThan(0);
    modes.aiPrompts.forEach((prompt) => {
      expect(prompt.title).toBeTruthy();
      expect(prompt.context).toBeTruthy();
      expect(prompt.prompt).toBeTruthy();
    });

    expect(Array.isArray(modes.codeSnippets)).toBe(true);
    expect(modes.codeSnippets.length).toBeGreaterThan(0);
    modes.codeSnippets.forEach((snippet) => {
      expect(snippet.title).toBeTruthy();
      expect(snippet.language).toBeTruthy();
      expect(snippet.code).toBeTruthy();
    });

    expect(Array.isArray(modes.devTutorial)).toBe(true);
    expect(modes.devTutorial.length).toBeGreaterThan(0);
  });

  it("should handle invalid URLs gracefully", async () => {
    expect(async () => {
      await runAgentSwarm("not-a-valid-url");
    }).rejects.toThrow();
  });

  it("should track agent timing and duration", async () => {
    const reports: any[] = [];
    await runAgentSwarm("https://example.com", {
      onAgentUpdate: (report) => {
        reports.push(report);
      },
    });

    const completedReports = reports.filter((r) => r.status === "completed");
    completedReports.forEach((report) => {
      expect(report.durationMs).toBeGreaterThan(0);
      expect(report.completedAt).toBeGreaterThan(report.startedAt);
    });
  });
});
