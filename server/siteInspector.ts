/**
 * Site Inspector — fetches the target URL and extracts deterministic signals
 * about the tech stack, frameworks, and design characteristics from the HTML.
 */

export interface SiteInspectionResult {
  html: string;
  title: string;
  metaDescription: string;
  detectedFrameworks: string[];
  detectedLibraries: string[];
  detectedInfrastructure: string[];
  scriptSrcs: string[];
  linkHrefs: string[];
  inlineStyleSnippets: string[];
  colorHints: string[];
  fontHints: string[];
  hasWebGL: boolean;
  hasCanvas: boolean;
  hasScrollAnimations: boolean;
  hasParallax: boolean;
  hasGlassmorphism: boolean;
  hasGSAP: boolean;
  hasThreeJS: boolean;
  hasFramerMotion: boolean;
  hasSVGAnimations: boolean;
  ogImage?: string;
}

// ─── Framework / Library Signatures ──────────────────────────────────────────

const FRAMEWORK_SIGNATURES: Record<string, RegExp[]> = {
  "React": [/__REACT_DEVTOOLS/i, /react(?:\.min)?\.js/i, /_next\//i, /react-dom/i],
  "Next.js": [/_next\/static/i, /__NEXT_DATA__/i, /next\/dist/i],
  "Vue.js": [/vue(?:\.min)?\.js/i, /vue-router/i, /vuex/i, /__vue_/i],
  "Nuxt.js": [/_nuxt\//i, /nuxt/i],
  "Angular": [/angular(?:\.min)?\.js/i, /ng-version/i, /zone\.js/i],
  "Svelte": [/svelte/i, /__svelte/i],
  "Astro": [/astro/i, /@astrojs/i],
  "Remix": [/remix/i, /__remixContext/i],
  "Gatsby": [/gatsby/i, /___gatsby/i],
};

const LIBRARY_SIGNATURES: Record<string, RegExp[]> = {
  "GSAP": [/gsap(?:\.min)?\.js/i, /TweenMax/i, /TweenLite/i, /gsap\.com/i, /cdnjs.*gsap/i],
  "Three.js": [/three(?:\.min)?\.js/i, /THREE\./i, /three\/build/i],
  "Framer Motion": [/framer-motion/i, /framer\.com/i],
  "Lottie": [/lottie/i, /bodymovin/i],
  "ScrollTrigger": [/ScrollTrigger/i, /scroll-trigger/i],
  "Locomotive Scroll": [/locomotive-scroll/i, /locomotive/i],
  "Swiper": [/swiper(?:\.min)?\.js/i, /swiper-bundle/i],
  "AOS": [/aos(?:\.min)?\.js/i, /data-aos/i],
  "Anime.js": [/anime(?:\.min)?\.js/i, /animejs/i],
  "Barba.js": [/barba/i, /@barba/i],
  "WebGL": [/webgl/i, /gl\.createShader/i, /getContext\(['"]webgl/i],
  "Tailwind CSS": [/tailwindcss/i, /tailwind\.min\.css/i, /cdn\.tailwindcss/i],
  "Bootstrap": [/bootstrap(?:\.min)?\.css/i, /bootstrap(?:\.min)?\.js/i],
  "jQuery": [/jquery(?:\.min)?\.js/i, /jquery-/i],
  "Alpine.js": [/alpinejs/i, /x-data=/i],
};

const INFRA_SIGNATURES: Record<string, RegExp[]> = {
  "Vercel": [/vercel\.app/i, /_vercel/i, /x-vercel/i],
  "Netlify": [/netlify/i, /netlify\.app/i],
  "Cloudflare": [/cloudflare/i, /__cf_bm/i],
  "AWS CloudFront": [/cloudfront\.net/i, /x-amz/i],
  "Shopify": [/shopify/i, /cdn\.shopify/i, /Shopify\.theme/i],
  "WordPress": [/wp-content/i, /wp-includes/i, /wordpress/i],
  "Webflow": [/webflow/i, /\.webflow\.io/i],
  "Contentful": [/contentful/i],
  "Sanity": [/sanity\.io/i, /sanity/i],
};

// ─── CSS Pattern Detection ────────────────────────────────────────────────────

function detectCSSPatterns(html: string) {
  const lower = html.toLowerCase();
  return {
    hasGlassmorphism: /backdrop-filter|blur\(|glass/i.test(html),
    hasParallax: /parallax|data-parallax|data-speed/i.test(html),
    hasScrollAnimations: /scroll-animation|data-aos|data-scroll|intersection-observer|scroll-reveal/i.test(html),
    hasCanvas: /<canvas/i.test(html),
    hasSVGAnimations: /<animate|animateTransform|animateMotion/i.test(html),
  };
}

// ─── Color Extraction ─────────────────────────────────────────────────────────

function extractColorHints(html: string): string[] {
  const colors = new Set<string>();
  // Hex colors
  const hexMatches = html.match(/#(?:[0-9a-fA-F]{3}){1,2}\b/g) || [];
  hexMatches.slice(0, 20).forEach(c => colors.add(c));
  // RGB/RGBA
  const rgbMatches = html.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+/g) || [];
  rgbMatches.slice(0, 10).forEach(c => colors.add(c));
  return Array.from(colors).slice(0, 15);
}

// ─── Font Extraction ──────────────────────────────────────────────────────────

function extractFontHints(html: string): string[] {
  const fonts = new Set<string>();
  // Google Fonts
  const gfMatches = html.match(/fonts\.googleapis\.com\/css[^"']*family=([^"'&]+)/g) || [];
  gfMatches.forEach(m => {
    const fam = m.match(/family=([^"'&:]+)/);
    if (fam) fonts.add(decodeURIComponent(fam[1]).replace(/\+/g, " ").split("|")[0]);
  });
  // font-family CSS
  const ffMatches = html.match(/font-family:\s*['"]?([^;,'"]+)/gi) || [];
  ffMatches.slice(0, 5).forEach(m => {
    const name = m.replace(/font-family:\s*['"]?/i, "").trim();
    if (name) fonts.add(name);
  });
  return Array.from(fonts).slice(0, 8);
}

// ─── Main Inspector ───────────────────────────────────────────────────────────

export async function inspectSite(url: string): Promise<SiteInspectionResult> {
  let html = "";
  let title = "";
  let metaDescription = "";
  let ogImage: string | undefined;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; WebMindBot/1.0; +https://webmind.ai)",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    clearTimeout(timeout);

    if (response.ok) {
      // Limit HTML size to 500KB for performance
      const text = await response.text();
      html = text.slice(0, 500_000);
    }
  } catch (err) {
    console.warn("[SiteInspector] Fetch failed:", err);
    // Continue with empty HTML — LLM will still work from URL context
  }

  // Extract title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleMatch) title = titleMatch[1].trim();

  // Extract meta description
  const metaMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  if (metaMatch) metaDescription = metaMatch[1].trim();

  // Extract OG image
  const ogMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i);
  if (ogMatch) ogImage = ogMatch[1];

  // Extract script srcs
  const scriptSrcs = (html.match(/<script[^>]+src=["']([^"']+)/gi) || [])
    .map(s => s.match(/src=["']([^"']+)/i)?.[1] || "")
    .filter(Boolean);

  // Extract link hrefs
  const linkHrefs = (html.match(/<link[^>]+href=["']([^"']+)/gi) || [])
    .map(l => l.match(/href=["']([^"']+)/i)?.[1] || "")
    .filter(Boolean);

  // Combine all text for signature matching
  const allText = html + " " + scriptSrcs.join(" ") + " " + linkHrefs.join(" ");

  // Detect frameworks
  const detectedFrameworks: string[] = [];
  for (const [name, patterns] of Object.entries(FRAMEWORK_SIGNATURES)) {
    if (patterns.some(p => p.test(allText))) {
      detectedFrameworks.push(name);
    }
  }

  // Detect libraries
  const detectedLibraries: string[] = [];
  for (const [name, patterns] of Object.entries(LIBRARY_SIGNATURES)) {
    if (patterns.some(p => p.test(allText))) {
      detectedLibraries.push(name);
    }
  }

  // Detect infrastructure
  const detectedInfrastructure: string[] = [];
  for (const [name, patterns] of Object.entries(INFRA_SIGNATURES)) {
    if (patterns.some(p => p.test(allText))) {
      detectedInfrastructure.push(name);
    }
  }

  // CSS patterns
  const cssPatterns = detectCSSPatterns(html);

  // Specific library flags
  const hasGSAP = detectedLibraries.includes("GSAP");
  const hasThreeJS = detectedLibraries.includes("Three.js");
  const hasFramerMotion = detectedLibraries.includes("Framer Motion");
  const hasWebGL = detectedLibraries.includes("WebGL") || /webgl/i.test(html);

  // Extract inline style snippets (first 3)
  const styleMatches = (html.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || []).slice(0, 3);
  const inlineStyleSnippets = styleMatches.map(s =>
    s.replace(/<\/?style[^>]*>/gi, "").trim().slice(0, 500)
  );

  return {
    html: html.slice(0, 50_000), // Truncate for LLM context
    title,
    metaDescription,
    detectedFrameworks,
    detectedLibraries,
    detectedInfrastructure,
    scriptSrcs: scriptSrcs.slice(0, 30),
    linkHrefs: linkHrefs.slice(0, 20),
    inlineStyleSnippets,
    colorHints: extractColorHints(html),
    fontHints: extractFontHints(html),
    hasWebGL,
    hasCanvas: cssPatterns.hasCanvas,
    hasScrollAnimations: cssPatterns.hasScrollAnimations,
    hasParallax: cssPatterns.hasParallax,
    hasGlassmorphism: cssPatterns.hasGlassmorphism,
    hasGSAP,
    hasThreeJS,
    hasFramerMotion,
    hasSVGAnimations: cssPatterns.hasSVGAnimations,
    ogImage,
  };
}
