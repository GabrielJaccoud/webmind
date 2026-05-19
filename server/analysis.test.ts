import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module
vi.mock("./db", () => ({
  createAnalysis: vi.fn().mockResolvedValue(42),
  updateAnalysis: vi.fn().mockResolvedValue(undefined),
  getAnalysisById: vi.fn().mockResolvedValue({
    id: 42,
    url: "https://apple.com",
    status: "completed",
    siteName: "Apple",
    designStyle: "Luxury Premium",
    summary: "A premium digital experience.",
    colors: JSON.stringify([{ name: "Background", hex: "#000000", usage: "Page background", emotion: "Sophisticated" }]),
    typography: JSON.stringify({ primaryFont: "SF Pro", letterSpacing: "tight", typographyPersonality: "Clean and precise." }),
    motionSystem: JSON.stringify({ overallRhythm: "Slow & Cinematic", primaryEasing: "ease-out", averageDuration: "0.8s", effects: [], scrollBehavior: "Smooth", microInteractions: "Subtle hover states" }),
    uxPatterns: JSON.stringify({ navigationStyle: "Minimal top nav", layoutGrid: "12-column", contentHierarchy: "Product-first", cta: "Single primary CTA", loadingStates: "Skeleton screens", mobileAdaptation: "Mobile-first", keyPatterns: ["Progressive disclosure"] }),
    emotionalTone: JSON.stringify({ label: "Premium & Aspirational", description: "Evokes desire.", keywords: ["premium", "clean", "aspirational"] }),
    frameworks: JSON.stringify(["React", "Next.js"]),
    libraries: JSON.stringify(["GSAP", "Framer Motion"]),
    infrastructure: JSON.stringify(["Vercel"]),
    aiPrompts: JSON.stringify([{ title: "Recreate hero", context: "Landing page", prompt: "Design a minimalist hero..." }]),
    codeSnippets: JSON.stringify([{ title: "Smooth scroll", language: "css", description: "Smooth scroll", code: "html { scroll-behavior: smooth; }" }]),
    devTutorial: JSON.stringify([{ step: 1, title: "Setup", description: "Install dependencies", tip: "Use pnpm" }]),
    errorMessage: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  listAnalysesByUser: vi.fn().mockResolvedValue([]),
  listRecentAnalyses: vi.fn().mockResolvedValue([]),
  createShareToken: vi.fn().mockResolvedValue(undefined),
  getAnalysisByToken: vi.fn().mockResolvedValue(null),
  getShareTokenByAnalysis: vi.fn().mockResolvedValue(null),
  upsertUser: vi.fn().mockResolvedValue(undefined),
  getUserByOpenId: vi.fn().mockResolvedValue(undefined),
}));

// Mock the LLM
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn().mockResolvedValue({
    choices: [{
      message: {
        content: JSON.stringify({
          siteName: "Apple",
          designStyle: "Luxury Premium",
          summary: "A premium experience.",
          emotionalTone: { label: "Premium", description: "Aspirational.", keywords: ["premium"] },
          colors: [{ name: "Background", hex: "#000", usage: "BG", emotion: "Sophisticated" }],
          typography: { primaryFont: "SF Pro", letterSpacing: "tight", typographyPersonality: "Clean." },
          motionSystem: { overallRhythm: "Slow", primaryEasing: "ease-out", averageDuration: "0.8s", effects: [], scrollBehavior: "Smooth", microInteractions: "Subtle" },
          uxPatterns: { navigationStyle: "Top nav", layoutGrid: "12-col", contentHierarchy: "Product-first", cta: "Single CTA", loadingStates: "Skeleton", mobileAdaptation: "Mobile-first", keyPatterns: [] },
          frameworks: ["React"],
          libraries: ["GSAP"],
          infrastructure: ["Vercel"],
          aiPrompts: [],
          codeSnippets: [],
          devTutorial: [],
        }),
      },
    }],
  }),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

function createAuthContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

describe("analysis.create", () => {
  it("creates a new analysis and returns an id", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.analysis.create({ url: "https://apple.com" });
    expect(result).toHaveProperty("id");
    expect(typeof result.id).toBe("number");
  });

  it("rejects invalid URLs", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    await expect(caller.analysis.create({ url: "not-a-url" })).rejects.toThrow();
  });
});

describe("analysis.get", () => {
  it("returns analysis data for a valid id", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.analysis.get({ id: 42 });
    expect(result).toHaveProperty("id", 42);
    expect(result).toHaveProperty("status", "completed");
    expect(result).toHaveProperty("siteName", "Apple");
  });
});

describe("analysis.list", () => {
  it("requires authentication", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    await expect(caller.analysis.list()).rejects.toThrow();
  });

  it("returns empty array for authenticated user with no analyses", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.analysis.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("analysis.createShare", () => {
  it("creates a share token for an analysis", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.analysis.createShare({ analysisId: 42 });
    expect(result).toHaveProperty("token");
    expect(typeof result.token).toBe("string");
    expect(result.token.length).toBeGreaterThan(0);
  });

  it("reuses existing token when one already exists", async () => {
    const { getShareTokenByAnalysis } = await import("./db");
    vi.mocked(getShareTokenByAnalysis).mockResolvedValueOnce({
      id: 1,
      analysisId: 42,
      token: "existing-token-abc",
      createdAt: new Date(),
    });
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.analysis.createShare({ analysisId: 42 });
    expect(result.token).toBe("existing-token-abc");
  });

  it("getByToken returns analysis when token exists", async () => {
    const { getAnalysisByToken } = await import("./db");
    vi.mocked(getAnalysisByToken).mockResolvedValueOnce({
      id: 42,
      url: "https://apple.com",
      status: "completed",
      siteName: "Apple",
      designStyle: "Luxury Premium",
      summary: "A premium experience.",
      colors: null,
      typography: null,
      motionSystem: null,
      uxPatterns: null,
      emotionalTone: null,
      frameworks: null,
      libraries: null,
      infrastructure: null,
      aiPrompts: null,
      codeSnippets: null,
      devTutorial: null,
      screenshotUrl: null,
      errorMessage: null,
      userId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.analysis.getByToken({ token: "valid-token" });
    expect(result).toHaveProperty("id", 42);
    expect(result).toHaveProperty("siteName", "Apple");
  });

  it("getByToken throws when token does not exist", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    await expect(caller.analysis.getByToken({ token: "nonexistent" })).rejects.toThrow("Shared analysis not found");
  });
});

describe("auth.logout", () => {
  it("clears session cookie and returns success", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.logout();
    expect(result).toEqual({ success: true });
  });
});
