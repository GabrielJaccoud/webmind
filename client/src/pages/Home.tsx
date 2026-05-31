import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  ArrowRight, Sparkles, Eye, Code2, Layers, Zap, Globe,
  Palette, Cpu, Wand2, ScanSearch, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WebMindLogo } from "@/components/WebMindLogo";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const EXAMPLE_URLS = [
  { domain: "apple.com", label: "Apple" },
  { domain: "linear.app", label: "Linear" },
  { domain: "stripe.com", label: "Stripe" },
  { domain: "vercel.com", label: "Vercel" },
  { domain: "framer.com", label: "Framer" },
];

const AGENTS = [
  {
    icon: ScanSearch,
    name: "Visual Auditor",
    role: "Detects design language, palette & emotional tone",
    accent: "gold",
  },
  {
    icon: Cpu,
    name: "Tech Detective",
    role: "Identifies frameworks, libraries & infrastructure",
    accent: "steel",
  },
  {
    icon: Zap,
    name: "Motion Analyst",
    role: "Deconstructs animations, easings & timing",
    accent: "gold",
  },
  {
    icon: Layers,
    name: "Pattern Recognizer",
    role: "Maps UX patterns, layout grids & navigation",
    accent: "steel",
  },
  {
    icon: BookOpen,
    name: "Bible Composer",
    role: "Synthesizes findings into a Design Bible",
    accent: "gold",
  },
  {
    icon: Wand2,
    name: "Mode Generator",
    role: "Crafts AI prompts and dev-ready code",
    accent: "steel",
  },
];

const PILLARS = [
  {
    icon: Eye,
    title: "Visual Intelligence",
    description: "Six specialized agents read color, typography, hierarchy and emotional intent — the way a creative director would.",
  },
  {
    icon: Layers,
    title: "Design Bible",
    description: "A complete reference document with five canonical sections: Colors, Typography, Motion System, UX Patterns, Emotional Tone.",
  },
  {
    icon: Code2,
    title: "Tech Forensics",
    description: "Real HTML inspection detects React, Next.js, GSAP, Three.js, Framer Motion, WebGL and the hosting stack.",
  },
  {
    icon: Sparkles,
    title: "Dual Output Modes",
    description: "AI Mode delivers ready-to-paste prompts and snippets. Dev Human Mode walks through a step-by-step VS Code tutorial.",
  },
];

export default function Home() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const createAnalysis = trpc.analysis.create.useMutation({
    onSuccess: (data) => navigate(`/analysis/${data.id}`),
    onError: (err) => {
      toast.error(err.message || "Failed to start analysis");
      setIsLoading(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      toast.error("Please enter a URL");
      return;
    }
    let processedUrl = url.trim();
    if (!processedUrl.startsWith("http://") && !processedUrl.startsWith("https://")) {
      processedUrl = "https://" + processedUrl;
    }
    setIsLoading(true);
    createAnalysis.mutate({ url: processedUrl });
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden grain">
      {/* ─── Navbar ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 py-4 glass border-b border-border/40">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 group transition-opacity hover:opacity-90"
        >
          <WebMindLogo variant="horizontal" size={32} animated />
        </button>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <div className="w-px h-5 bg-border/30" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/agents")}
            className="text-muted-foreground hover:text-foreground tracking-luxury"
          >
            {t("nav.agents")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/history")}
            className="text-muted-foreground hover:text-foreground tracking-luxury"
          >
            {t("nav.history")}
          </Button>
        </div>
      </nav>

      {/* ─── Ambient backgrounds ─── */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.78 0.12 78 / 0.04) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.78 0.12 78 / 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 80%)",
        }}
      />

      {/* ─── Hero ─── */}
      <section className="relative pt-44 pb-20 px-6 flex flex-col items-center text-center">
        {/* Floating logo aura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 animate-float"
        >
          <WebMindLogo variant="mark" size={88} className="animate-pulse-glow-gold rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-glow-gold" />
          <span className="tracking-luxury text-foreground/80">{t("home.tagline")}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-8 max-w-5xl"
        >
          <span className="gradient-text-metallic">{t("home.headline").split(".")[0]}.</span>
          <br />
          <span className="font-serif-italic text-foreground/95"></span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl mb-12 leading-relaxed"
        >
          {t("home.description")}
        </motion.p>

        {/* ─── URL Input ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="w-full max-w-2xl"
        >
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative flex items-center glass-strong rounded-2xl border border-gold/25 transition-all duration-500 focus-within:border-gold/60 focus-within:glow-gold">
              <Globe className="absolute left-5 w-5 h-5 text-gold/70 pointer-events-none" />
              <Input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={t("home.inputPlaceholder")}
                className="flex-1 bg-transparent border-0 pl-14 pr-4 py-6 text-base focus-visible:ring-0 placeholder:text-muted-foreground/40 font-serif-italic"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !url.trim()}
                className="btn-luxury m-1.5 px-6 py-3 rounded-xl font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                    {t("loading.analyzing")}
                  </>
                ) : (
                  <>
                    {t("home.analyzeButton")}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="flex items-center justify-center gap-3 mt-5 flex-wrap">
            <span className="tracking-luxury text-muted-foreground/60">{t("home.inspirations")}</span>
            {EXAMPLE_URLS.map((ex) => (
              <button
                key={ex.domain}
                onClick={() => setUrl("https://" + ex.domain)}
                className="text-xs text-muted-foreground/80 hover:text-gold transition-colors px-2 py-0.5 rounded-md hover:bg-gold/5"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ─── Stats ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="flex items-center gap-12 mt-20"
        >
          {[
            { value: "6", label: "AI Agents" },
            { value: "5", label: "Bible Sections" },
            { value: "2", label: "Output Modes" },
            { value: "∞", label: "Shareable" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl gradient-text-gold">{stat.value}</div>
              <div className="tracking-luxury text-muted-foreground/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ─── Agents grid ─── */}
      <section className="relative px-6 py-24 max-w-6xl mx-auto">
        <div className="hairline mb-20" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="tracking-luxury text-gold mb-4">The Swarm</div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Six minds. <span className="font-serif-italic gradient-text-metallic">One vision.</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Each agent is a specialist — together they compose a Design Bible no single model could write alone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AGENTS.map((agent, i) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="surface-luxe surface-luxe-hover p-6 rounded-2xl group cursor-default"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${
                agent.accent === "gold"
                  ? "bg-gold/10 border border-gold/30 text-gold"
                  : "bg-steel/10 border border-steel/30 text-steel-bright"
              }`}>
                <agent.icon className="w-5 h-5" />
              </div>
              <div className="tracking-luxury text-muted-foreground/60 mb-2">Agent · {String(i + 1).padStart(2, "0")}</div>
              <h3 className="font-display text-xl mb-2 text-foreground group-hover:gradient-text-metallic transition-all">
                {agent.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{agent.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Pillars ─── */}
      <section className="relative px-6 py-24 max-w-6xl mx-auto">
        <div className="hairline mb-20" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="tracking-luxury text-gold mb-4">Capabilities</div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Built for craft, <span className="font-serif-italic gradient-text-gold">not just code.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="surface-luxe surface-luxe-hover p-7 rounded-2xl flex gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                <p.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-display text-2xl mb-2 text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Closing CTA ─── */}
      <section className="relative px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl mx-auto text-center glass-strong rounded-3xl p-12 md:p-16 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-30"
               style={{ background: "radial-gradient(circle, oklch(0.78 0.12 78 / 0.4), transparent 70%)" }} />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full opacity-30"
               style={{ background: "radial-gradient(circle, oklch(0.55 0.07 245 / 0.4), transparent 70%)" }} />

          <div className="relative">
            <WebMindLogo variant="mark" size={56} className="mx-auto mb-6 animate-float" />
            <h2 className="font-display text-4xl md:text-5xl mb-4">
              Begin your <span className="font-serif-italic gradient-text-gold">first audit</span>.
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Paste any URL. The swarm awakens. Your Design Bible arrives in seconds.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="btn-luxury px-8 py-3.5 rounded-xl font-medium inline-flex items-center gap-2"
            >
              Analyze a website
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-border/30 px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <WebMindLogo variant="horizontal" size={26} />
          <p className="text-xs text-muted-foreground/60 tracking-wide">
            AI Visual Intelligence Engine · Decode every digital experience
          </p>
        </div>
      </footer>
    </div>
  );
}
