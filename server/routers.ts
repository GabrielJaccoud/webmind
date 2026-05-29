import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { nanoid } from "nanoid";
import { runAgentSwarm, AGENT_METADATA } from "./agents";
import type { AgentReport } from "./agents/types";
import {
  createAnalysis,
  updateAnalysis,
  getAnalysisById,
  listAnalysesByUser,
  listRecentAnalyses,
  createShareToken,
  getAnalysisByToken,
  getShareTokenByAnalysis,
} from "./db";

/**
 * Runs the full WebMind agent swarm and persists progress + final results.
 * Each agent state transition is written to `agentReports` so the UI can
 * stream live progress via polling.
 */
async function runAnalysis(analysisId: number, url: string) {
  // Initial empty agent report skeleton (so the UI shows all 6 agents instantly)
  const reportsByAgent: Record<string, AgentReport> = {};
  for (const name of Object.keys(AGENT_METADATA)) {
    reportsByAgent[name] = { agent: name as any, status: "pending", startedAt: 0 };
  }
  await updateAnalysis(analysisId, {
    status: "processing",
    agentReports: JSON.stringify(Object.values(reportsByAgent)),
  });

  const persistReports = async () => {
    await updateAnalysis(analysisId, {
      agentReports: JSON.stringify(Object.values(reportsByAgent)),
    });
  };

  try {
    const result = await runAgentSwarm(url, {
      onAgentUpdate: async (report) => {
        reportsByAgent[report.agent] = report;
        // Write progress (best-effort, swallow errors)
        try { await persistReports(); } catch {}
      },
    });

    const visual = result.visualAuditor;
    const tech = result.techDetective;
    const motion = result.motionAnalyst;
    const patterns = result.patternRecognizer;
    const bible = result.bibleComposer;
    const modes = result.modeGenerator;

    // Compose typography object that matches existing UI shape
    const typographyOut = {
      primaryFont: visual.typography.primaryFont,
      secondaryFont: visual.typography.secondaryFont,
      headingStyle: visual.typography.headingWeight
        ? `Heading weight ${visual.typography.headingWeight}`
        : "Editorial",
      bodyStyle: visual.typography.bodyStyle || "Reader-friendly body type",
      letterSpacing: visual.typography.letterSpacing,
      fontWeight: visual.typography.bodyWeight || visual.typography.headingWeight || "regular",
      typographyPersonality: visual.typography.typographyPersonality,
    };

    const motionOut = {
      ...motion.motionSystem,
      effects: motion.motionSystem.effects.map((e) => ({
        ...e,
        technology: undefined,
      })),
    };

    await updateAnalysis(analysisId, {
      status: "completed",
      siteName: visual.siteName || new URL(url).hostname,
      designStyle: visual.designStyle,
      summary: visual.summary,
      emotionalTone: JSON.stringify(visual.emotionalTone),
      colors: JSON.stringify(visual.colors),
      typography: JSON.stringify(typographyOut),
      motionSystem: JSON.stringify(motionOut),
      uxPatterns: JSON.stringify(patterns.uxPatterns),
      frameworks: JSON.stringify(tech.frameworks),
      libraries: JSON.stringify(tech.libraries),
      infrastructure: JSON.stringify(tech.infrastructure),
      aiPrompts: JSON.stringify(modes.aiPrompts || []),
      codeSnippets: JSON.stringify(modes.codeSnippets || []),
      devTutorial: JSON.stringify(modes.devTutorial || []),
      narrative: bible.narrative,
      pitch: JSON.stringify(bible.pitch || []),
      agentReports: JSON.stringify(Object.values(reportsByAgent)),
    });
  } catch (error: any) {
    console.error("[Analysis] Failed:", error);
    await updateAnalysis(analysisId, {
      status: "failed",
      errorMessage: error?.message || "Analysis failed",
      agentReports: JSON.stringify(Object.values(reportsByAgent)),
    });
  }
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  analysis: router({
    create: publicProcedure
      .input(z.object({ url: z.string().url("Please enter a valid URL") }))
      .mutation(async ({ ctx, input }) => {
        const userId = ctx.user?.id ?? null;
        const id = await createAnalysis({
          url: input.url,
          userId: userId ?? undefined,
          status: "pending",
        });
        runAnalysis(id, input.url).catch(console.error);
        return { id };
      }),

    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const analysis = await getAnalysisById(input.id);
        if (!analysis) throw new Error("Analysis not found");
        return analysis;
      }),

    list: protectedProcedure
      .query(async ({ ctx }) => listAnalysesByUser(ctx.user.id)),

    listRecent: publicProcedure
      .query(async () => listRecentAnalyses(6)),

    createShare: publicProcedure
      .input(z.object({ analysisId: z.number() }))
      .mutation(async ({ input }) => {
        const existing = await getShareTokenByAnalysis(input.analysisId);
        if (existing) return { token: existing.token };
        const token = nanoid(16);
        await createShareToken(input.analysisId, token);
        return { token };
      }),

    getByToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .query(async ({ input }) => {
        const analysis = await getAnalysisByToken(input.token);
        if (!analysis) throw new Error("Shared analysis not found");
        return analysis;
      }),

    /** Public roster of the six agents — used by the /agents page. */
    agents: publicProcedure.query(() => {
      return Object.entries(AGENT_METADATA)
        .map(([name, meta]) => ({ name, ...meta }))
        .sort((a, b) => a.order - b.order);
    }),
  }),
});

export type AppRouter = typeof appRouter;
