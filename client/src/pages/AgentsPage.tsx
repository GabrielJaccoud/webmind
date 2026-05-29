import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ScanSearch, Cpu, Zap, Layers, BookOpen, Wand2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WebMindLogo } from "@/components/WebMindLogo";

const ICONS: Record<string, any> = {
  visual_auditor: ScanSearch,
  tech_detective: Cpu,
  motion_analyst: Zap,
  pattern_recognizer: Layers,
  bible_composer: BookOpen,
  mode_generator: Wand2,
};

const AGENTS = [
  {
    name: "visual_auditor",
    displayName: "Visual Auditor",
    role: "Reads the site like a creative director",
    accent: "gold" as const,
    expertise: [
      "Color palette extraction & emotional mapping",
      "Typography hierarchy & font pairing detection",
      "Visual style classification (luxury, brutalist, editorial…)",
      "Emotional tone & brand personality reading",
    ],
    quote: "Every pixel carries intent. I read the soul before the structure.",
  },
  {
    name: "tech_detective",
    displayName: "Tech Detective",
    role: "Identifies frameworks, libraries & infrastructure",
    accent: "steel" as const,
    expertise: [
      "Real HTML & script source inspection",
      "Framework fingerprinting (React, Next.js, Vue, Svelte, Astro…)",
      "Animation libraries (GSAP, Framer Motion, Three.js, Lottie)",
      "Hosting & CDN forensics",
    ],
    quote: "Every site leaves fingerprints. I read them in the wire.",
  },
  {
    name: "motion_analyst",
    displayName: "Motion Analyst",
    role: "Deconstructs animations & easings",
    accent: "gold" as const,
    expertise: [
      "Easing curve identification & duration analysis",
      "Scroll choreography & parallax depth detection",
      "Micro-interaction cataloging",
      "Glassmorphism, blur and layered material analysis",
    ],
    quote: "Motion is a language. I translate its grammar.",
  },
  {
    name: "pattern_recognizer",
    displayName: "Pattern Recognizer",
    role: "Maps UX patterns, layout & navigation",
    accent: "steel" as const,
    expertise: [
      "Navigation pattern classification",
      "Layout grid & rhythm detection",
      "CTA strategy & conversion architecture",
      "Mobile adaptation & responsive behavior",
    ],
    quote: "Structure is invisible craft. I make it visible.",
  },
  {
    name: "bible_composer",
    displayName: "Bible Composer",
    role: "Synthesizes findings into a Design Bible",
    accent: "gold" as const,
    expertise: [
      "Narrative synthesis from upstream agents",
      "Editorial-quality writing in design-magazine voice",
      "Three-line elevator pitch composition",
      "Cohesive identity articulation",
    ],
    quote: "Six observations become one story. Mine.",
  },
  {
    name: "mode_generator",
    displayName: "Mode Generator",
    role: "Crafts AI prompts and dev-ready code",
    accent: "steel" as const,
    expertise: [
      "AI Mode: ready-to-paste Cursor / GPT / Claude prompts",
      "Working code snippets matching the detected stack",
      "Dev Human Mode: step-by-step VS Code tutorial",
      "Pro tips for replication & adaptation",
    ],
    quote: "Insight without action is decoration. I close the loop.",
  },
];

export default function AgentsPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background grain">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 py-4 glass border-b border-border/40">
        <button onClick={() => navigate("/")} className="flex items-center gap-3 group hover:opacity-90">
          <WebMindLogo variant="horizontal" size={32} />
        </button>
        <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground tracking-luxury">
          <ArrowLeft className="w-4 h-4 mr-2" /> Home
        </Button>
      </nav>

      <section className="pt-40 pb-20 px-6 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="tracking-luxury text-gold mb-4">The Swarm</div>
          <h1 className="font-display text-5xl md:text-7xl mb-6">
            <span className="gradient-text-metallic">Six minds.</span>{" "}
            <span className="font-serif-italic">One vision.</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each agent is a domain specialist with a precise role, prompt, and output schema. Together they compose
            a Design Bible no single model could write alone — observed, deconstructed, then re-synthesized.
          </p>
        </motion.div>
      </section>

      <section className="px-6 max-w-6xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {AGENTS.map((agent, i) => {
            const Icon = ICONS[agent.name] ?? ScanSearch;
            const isGold = agent.accent === "gold";
            return (
              <motion.article
                key={agent.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.06 }}
                className="surface-luxe surface-luxe-hover p-7 rounded-2xl"
              >
                <div className="flex items-start gap-5 mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isGold ? "bg-gold/10 border border-gold/30 text-gold" : "bg-steel/10 border border-steel/30 text-steel-bright"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="tracking-luxury text-muted-foreground/60 mb-1">
                      Agent · {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-display text-2xl text-foreground mb-1">{agent.displayName}</h3>
                    <p className="text-sm text-muted-foreground">{agent.role}</p>
                  </div>
                </div>

                <blockquote className="font-serif-italic text-lg text-foreground/80 border-l-2 border-gold/40 pl-4 mb-5 leading-relaxed">
                  "{agent.quote}"
                </blockquote>

                <div className="tracking-luxury text-muted-foreground/60 mb-3">Expertise</div>
                <ul className="space-y-2">
                  {agent.expertise.map((skill) => (
                    <li key={skill} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${isGold ? "bg-gold" : "bg-steel-bright"}`} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => navigate("/")}
            className="btn-luxury inline-flex items-center gap-2 px-7 py-3 rounded-xl font-medium"
          >
            Run the swarm on a site
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
