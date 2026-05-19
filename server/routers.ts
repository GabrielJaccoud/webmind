import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { nanoid } from "nanoid";
import { invokeLLM } from "./_core/llm";
import { inspectSite } from "./siteInspector";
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

// ─── AI Analysis Engine ────────────────────────────────────────────────────────

async function runAnalysis(analysisId: number, url: string) {
  try {
    await updateAnalysis(analysisId, { status: "processing" });

    const hostname = new URL(url).hostname.replace("www.", "");

    // Real site inspection
    const inspection = await inspectSite(url);

    const systemPrompt = `You are WebMind, an elite AI visual intelligence engine specialized in deep analysis of digital experiences. You analyze websites with the precision of a creative director, the depth of a UX researcher, and the technical knowledge of a senior frontend engineer.

Your task: Analyze the website at the given URL using the real HTML and technical signals provided. Produce a comprehensive Design Bible. You must return a valid JSON object with EXACTLY this structure — no extra keys, no missing keys.

Return ONLY valid JSON, no markdown, no explanation.`;

    const techContext = `
REAL TECHNICAL SIGNALS DETECTED FROM THE SITE:
- Page title: ${inspection.title || "(not detected)"}
- Meta description: ${inspection.metaDescription || "(not detected)"}
- Detected frameworks: ${inspection.detectedFrameworks.length ? inspection.detectedFrameworks.join(", ") : "none detected"}
- Detected libraries: ${inspection.detectedLibraries.length ? inspection.detectedLibraries.join(", ") : "none detected"}
- Detected infrastructure: ${inspection.detectedInfrastructure.length ? inspection.detectedInfrastructure.join(", ") : "none detected"}
- Has GSAP: ${inspection.hasGSAP}
- Has Three.js: ${inspection.hasThreeJS}
- Has Framer Motion: ${inspection.hasFramerMotion}
- Has WebGL: ${inspection.hasWebGL}
- Has Canvas: ${inspection.hasCanvas}
- Has Parallax: ${inspection.hasParallax}
- Has Glassmorphism: ${inspection.hasGlassmorphism}
- Has Scroll Animations: ${inspection.hasScrollAnimations}
- Has SVG Animations: ${inspection.hasSVGAnimations}
- Color hints from CSS: ${inspection.colorHints.slice(0, 10).join(", ") || "none"}
- Font hints: ${inspection.fontHints.join(", ") || "none"}
- Script sources (first 10): ${inspection.scriptSrcs.slice(0, 10).join(", ") || "none"}
`;

    const userPrompt = `Analyze this website: ${url}

${techContext}

Using the real technical signals above AND your knowledge of the site "${hostname}", generate a comprehensive Design Bible analysis. The detected frameworks/libraries are REAL — incorporate them accurately.

Return this exact JSON structure:

{
  "siteName": "string - the site/brand name",
  "designStyle": "string - primary design style label (e.g. 'Luxury Premium', 'Minimalist Futuristic', 'Cyberpunk', 'Cinematic', 'Corporate Clean', 'Organic Warm', 'Brutalist', 'Playful Creative')",
  "summary": "string - 2-3 sentence executive summary of the site's visual identity and experience",
  "emotionalTone": {
    "label": "string - primary emotional tone (e.g. 'Premium & Aspirational', 'Calm & Trustworthy', 'Energetic & Bold')",
    "description": "string - 2-3 sentences explaining the emotional experience",
    "keywords": ["string", "string", "string", "string", "string"]
  },
  "colors": [
    {
      "name": "string - color role name (e.g. 'Primary Background', 'Accent', 'Text Primary')",
      "hex": "string - hex color code",
      "usage": "string - how this color is used",
      "emotion": "string - emotional quality of this color"
    }
  ],
  "typography": {
    "primaryFont": "string - primary font name",
    "secondaryFont": "string or null",
    "headingStyle": "string - description of heading treatment",
    "bodyStyle": "string - description of body text treatment",
    "letterSpacing": "string - e.g. 'tight', 'normal', 'wide', 'very wide'",
    "fontWeight": "string - dominant weight usage",
    "typographyPersonality": "string - 2 sentences on typographic personality"
  },
  "motionSystem": {
    "overallRhythm": "string - e.g. 'Slow & Cinematic', 'Fast & Energetic', 'Fluid & Organic'",
    "primaryEasing": "string - e.g. 'power4.out', 'cubic-bezier(0.16, 1, 0.3, 1)', 'spring'",
    "averageDuration": "string - e.g. '0.8s - 1.5s'",
    "effects": [
      {
        "name": "string - effect name (e.g. 'Parallax Scroll', 'Glassmorphism', 'Scroll-triggered Reveal')",
        "description": "string - how this effect is used",
        "technology": "string - library/technique used",
        "intensity": "string - 'subtle', 'moderate', or 'dramatic'"
      }
    ],
    "scrollBehavior": "string - description of scroll experience",
    "microInteractions": "string - description of hover/click interactions"
  },
  "uxPatterns": {
    "navigationStyle": "string - navigation pattern description",
    "layoutGrid": "string - grid system description",
    "contentHierarchy": "string - how content is prioritized",
    "cta": "string - call-to-action style and placement",
    "loadingStates": "string - loading pattern description",
    "mobileAdaptation": "string - mobile UX approach",
    "keyPatterns": ["string", "string", "string", "string"]
  },
  "frameworks": ["string"],
  "libraries": ["string"],
  "infrastructure": ["string"],
  "aiPrompts": [
    {
      "title": "string - prompt title",
      "context": "string - what this prompt is for",
      "prompt": "string - the actual AI prompt to recreate this aspect"
    }
  ],
  "codeSnippets": [
    {
      "title": "string - snippet title",
      "language": "string - 'css', 'javascript', 'typescript', or 'jsx'",
      "description": "string - what this code does",
      "code": "string - actual code snippet (use \\n for newlines)"
    }
  ],
  "devTutorial": [
    {
      "step": 1,
      "title": "string - step title",
      "description": "string - detailed explanation",
      "code": "string or null - code example if applicable",
      "language": "string or null",
      "tip": "string - pro tip for this step"
    }
  ]
}

Provide at least 5 colors, 4 motion effects, 4 key UX patterns, 3 AI prompts, 3 code snippets, and 5 dev tutorial steps. Make the analysis deep, specific, and genuinely insightful — not generic.`;

    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" } as any,
    });

    const rawContent = response.choices?.[0]?.message?.content;
    if (!rawContent) throw new Error("No response from AI");
    const content = typeof rawContent === "string" ? rawContent : JSON.stringify(rawContent);

    let parsed: any;
    try {
      parsed = JSON.parse(content);
    } catch {
      // Try to extract JSON from the response
      const match = content.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("Could not parse AI response as JSON");
      parsed = JSON.parse(match[0]);
    }

    await updateAnalysis(analysisId, {
      status: "completed",
      siteName: parsed.siteName || hostname,
      designStyle: parsed.designStyle,
      summary: parsed.summary,
      emotionalTone: JSON.stringify(parsed.emotionalTone),
      colors: JSON.stringify(parsed.colors),
      typography: JSON.stringify(parsed.typography),
      motionSystem: JSON.stringify(parsed.motionSystem),
      uxPatterns: JSON.stringify(parsed.uxPatterns),
      // Merge real detected signals with LLM-inferred data
      frameworks: JSON.stringify(
        Array.from(new Set([...inspection.detectedFrameworks, ...(parsed.frameworks || [])]))
      ),
      libraries: JSON.stringify(
        Array.from(new Set([...inspection.detectedLibraries, ...(parsed.libraries || [])]))
      ),
      infrastructure: JSON.stringify(
        Array.from(new Set([...inspection.detectedInfrastructure, ...(parsed.infrastructure || [])]))
      ),
      screenshotUrl: inspection.ogImage || null,
      aiPrompts: JSON.stringify(parsed.aiPrompts || []),
      codeSnippets: JSON.stringify(parsed.codeSnippets || []),
      devTutorial: JSON.stringify(parsed.devTutorial || []),
    });

  } catch (error: any) {
    console.error("[Analysis] Failed:", error);
    await updateAnalysis(analysisId, {
      status: "failed",
      errorMessage: error?.message || "Analysis failed",
    });
  }
}

// ─── Router ───────────────────────────────────────────────────────────────────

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
    // Start a new analysis
    create: publicProcedure
      .input(z.object({ url: z.string().url("Please enter a valid URL") }))
      .mutation(async ({ ctx, input }) => {
        const userId = ctx.user?.id ?? null;
        const id = await createAnalysis({
          url: input.url,
          userId: userId ?? undefined,
          status: "pending",
        });
        // Run analysis asynchronously (fire and forget)
        runAnalysis(id, input.url).catch(console.error);
        return { id };
      }),

    // Poll analysis status
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const analysis = await getAnalysisById(input.id);
        if (!analysis) throw new Error("Analysis not found");
        return analysis;
      }),

    // List user's analysis history
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return listAnalysesByUser(ctx.user.id);
      }),

    // List recent public analyses (for landing page)
    listRecent: publicProcedure
      .query(async () => {
        return listRecentAnalyses(6);
      }),

    // Create a share token
    createShare: publicProcedure
      .input(z.object({ analysisId: z.number() }))
      .mutation(async ({ input }) => {
        const existing = await getShareTokenByAnalysis(input.analysisId);
        if (existing) return { token: existing.token };
        const token = nanoid(16);
        await createShareToken(input.analysisId, token);
        return { token };
      }),

    // Get analysis by share token (public)
    getByToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .query(async ({ input }) => {
        const analysis = await getAnalysisByToken(input.token);
        if (!analysis) throw new Error("Shared analysis not found");
        return analysis;
      }),
  }),
});

export type AppRouter = typeof appRouter;
