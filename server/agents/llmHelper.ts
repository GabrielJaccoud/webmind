import { invokeLLM } from "../_core/llm";

/**
 * Calls the LLM with a system+user prompt and returns parsed JSON.
 * Designed for agents that always emit a single JSON object.
 */
export async function askLLMForJSON<T = any>(
  systemPrompt: string,
  userPrompt: string,
): Promise<T> {
  const response = await invokeLLM({
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: { type: "json_object" } as any,
  });

  const raw = response.choices?.[0]?.message?.content;
  if (!raw) throw new Error("Empty LLM response");
  const text = typeof raw === "string" ? raw : JSON.stringify(raw);

  try {
    return JSON.parse(text) as T;
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("LLM did not return valid JSON");
    return JSON.parse(match[0]) as T;
  }
}

/** Concise context block describing what was detected from the site. */
export function buildSignalsBlock(inspection: import("../siteInspector").SiteInspectionResult): string {
  return [
    `Page title: ${inspection.title || "(none)"}`,
    `Meta description: ${inspection.metaDescription || "(none)"}`,
    `Detected frameworks: ${inspection.detectedFrameworks.join(", ") || "none"}`,
    `Detected libraries: ${inspection.detectedLibraries.join(", ") || "none"}`,
    `Detected infrastructure: ${inspection.detectedInfrastructure.join(", ") || "none"}`,
    `GSAP: ${inspection.hasGSAP} | Three.js: ${inspection.hasThreeJS} | Framer Motion: ${inspection.hasFramerMotion}`,
    `WebGL: ${inspection.hasWebGL} | Canvas: ${inspection.hasCanvas} | SVG anim: ${inspection.hasSVGAnimations}`,
    `Parallax: ${inspection.hasParallax} | Glassmorphism: ${inspection.hasGlassmorphism} | Scroll anim: ${inspection.hasScrollAnimations}`,
    `Color hints from CSS: ${inspection.colorHints.slice(0, 12).join(", ") || "none"}`,
    `Font hints: ${inspection.fontHints.join(", ") || "none"}`,
  ].join("\n");
}
