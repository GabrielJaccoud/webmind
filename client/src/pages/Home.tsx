import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowRight, Sparkles, Eye, Code2, Layers, Zap, Globe, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EXAMPLE_URLS = [
  "apple.com",
  "linear.app",
  "stripe.com",
  "vercel.com",
  "framer.com",
];

const FEATURES = [
  {
    icon: Eye,
    title: "Visual Intelligence",
    description: "Detects design style, color palette, typography, and emotional tone with AI precision.",
  },
  {
    icon: Layers,
    title: "Design Bible",
    description: "Generates a complete design system document: Colors, Typography, Motion System, UX Patterns.",
  },
  {
    icon: Code2,
    title: "Tech Stack Detection",
    description: "Identifies React, Next.js, GSAP, Three.js, WebGL, Framer Motion and more.",
  },
  {
    icon: Zap,
    title: "Motion Deconstruction",
    description: "Analyzes parallax, glassmorphism, scroll animations, easing types and timing.",
  },
  {
    icon: Sparkles,
    title: "AI Mode",
    description: "Auto-generated prompts and code snippets to recreate any design element.",
  },
  {
    icon: Globe,
    title: "Shareable Reports",
    description: "Every analysis gets a unique URL for sharing with your team or clients.",
  },
];

export default function Home() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();

  const createAnalysis = trpc.analysis.create.useMutation({
    onSuccess: (data) => {
      navigate(`/analysis/${data.id}`);
    },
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

  const handleExampleClick = (example: string) => {
    setUrl("https://" + example);
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-border/50">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Eye className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">WebMind</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/history")}
            className="text-muted-foreground hover:text-foreground"
          >
            History
          </Button>
        </motion.div>
      </nav>

      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.2 0.01 260 / 0.3) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.2 0.01 260 / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center top, oklch(0.72 0.15 200 / 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-8">
            <Sparkles className="w-3 h-3" />
            AI Visual Intelligence Engine
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-4xl"
        >
          <span className="gradient-text">Decode any website's</span>
          <br />
          <span className="text-foreground">visual DNA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
        >
          Paste any URL and receive a deep visual intelligence analysis — a complete Design Bible covering design language, tech stack, motion systems, and emotional tone.
        </motion.p>

        {/* URL Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl"
        >
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative flex items-center glass rounded-2xl border border-border/80 focus-within:border-primary/60 focus-within:glow-primary transition-all duration-300">
              <Globe className="absolute left-4 w-5 h-5 text-muted-foreground pointer-events-none" />
              <Input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://apple.com"
                className="flex-1 bg-transparent border-0 pl-12 pr-4 py-5 text-base focus-visible:ring-0 placeholder:text-muted-foreground/50"
                disabled={isLoading}
              />
              <Button
                type="submit"
                disabled={isLoading || !url.trim()}
                className="m-1.5 px-6 py-2.5 rounded-xl font-medium transition-all duration-200 active:scale-95"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Analyzing…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Analyze
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </div>
          </form>

          {/* Example URLs */}
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            <span className="text-xs text-muted-foreground">Try:</span>
            {EXAMPLE_URLS.map((example) => (
              <button
                key={example}
                onClick={() => handleExampleClick(example)}
                className="text-xs text-muted-foreground hover:text-primary transition-colors duration-150 underline underline-offset-2 decoration-dotted"
              >
                {example}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-8 mt-16 text-center"
        >
          {[
            { value: "5 Sections", label: "Design Bible" },
            { value: "2 Modes", label: "AI + Dev Human" },
            { value: "∞", label: "Shareable Reports" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-display font-semibold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative px-6 pb-24 max-w-6xl mx-auto">
        <div className="section-divider mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Everything you need to understand
            <br />
            <span className="gradient-text-gold">any digital experience</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            WebMind doesn't just read code — it understands intent, emotion, and craft.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card-hover group p-6 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-200">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 pb-24">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 rounded-3xl border border-primary/20 bg-primary/5 backdrop-blur-sm"
          >
            <h2 className="font-display text-3xl font-semibold mb-4">
              Start your first analysis
            </h2>
            <p className="text-muted-foreground mb-6">
              Paste any URL above and receive your Design Bible in seconds.
            </p>
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              size="lg"
              className="rounded-xl px-8 gap-2"
            >
              Analyze a website
              <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 px-6 py-8 text-center text-xs text-muted-foreground">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Eye className="w-3.5 h-3.5" />
          <span className="font-display font-medium">WebMind</span>
        </div>
        <p>AI Visual Intelligence Engine — Decode any digital experience</p>
      </footer>
    </div>
  );
}
