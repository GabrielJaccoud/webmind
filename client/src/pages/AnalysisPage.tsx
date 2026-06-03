import { useEffect, useState } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  Eye, ArrowLeft, Share2, Copy, Check, ExternalLink,
  Palette, Type, Zap, Layout, Heart, Code2, Sparkles,
  Terminal, ChevronDown, ChevronUp, Globe, Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { WebMindLogo } from "@/components/WebMindLogo";
import { AgentSwarmFeed, type AgentReport } from "@/components/AgentSwarmFeed";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ColorEntry { name: string; hex: string; usage: string; emotion: string; }
interface TypographySystem {
  primaryFont: string; secondaryFont?: string; headingStyle: string;
  bodyStyle: string; letterSpacing: string; fontWeight: string; typographyPersonality: string;
}
interface MotionEffect { name: string; description: string; technology: string; intensity: string; }
interface MotionSystem {
  overallRhythm: string; primaryEasing: string; averageDuration: string;
  effects: MotionEffect[]; scrollBehavior: string; microInteractions: string;
}
interface UXPatterns {
  navigationStyle: string; layoutGrid: string; contentHierarchy: string;
  cta: string; loadingStates: string; mobileAdaptation: string; keyPatterns: string[];
}
interface EmotionalTone { label: string; description: string; keywords: string[]; }
interface AIPrompt { title: string; context: string; prompt: string; }
interface CodeSnippet { title: string; language: string; description: string; code: string; }
interface DevTutorialStep { step: number; title: string; description: string; code?: string; language?: string; tip: string; }

// ─── Helpers ─────────────────────────────────────────────────────────────────

function safeJSON<T>(str: string | null | undefined, fallback: T): T {
  if (!str) return fallback;
  try { return JSON.parse(str) as T; } catch { return fallback; }
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="p-1.5 rounded-md hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground">
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

// ─── Loading Screen — live agent swarm ─────────────────────────────────────

function AnalysisLoading({ url, reports }: { url?: string; reports: AgentReport[] }) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-20 grain">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 30%, oklch(0.78 0.12 78 / 0.08), transparent 70%)" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center max-w-2xl"
      >
        <WebMindLogo variant="mark" size={72} className="animate-pulse-glow-gold rounded-full mb-6 animate-float" />
        <h2 className="font-display text-3xl md:text-4xl mb-2">
          <span className="gradient-text-metallic">The swarm</span>{" "}
          <span className="font-serif-italic">is reading the site.</span>
        </h2>
        <p className="text-muted-foreground text-sm mb-10">
          Six agents work in parallel · usually 20–45 seconds
        </p>
        <AgentSwarmFeed reports={reports} url={url} />
      </motion.div>
    </div>
  );
}

// ─── Section Components ───────────────────────────────────────────────────────

function SectionHeader({ icon: Icon, title, badge }: { icon: any; title: string; badge?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
        <Icon className="w-4.5 h-4.5 text-primary" />
      </div>
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        {badge && <span className="text-xs text-muted-foreground">{badge}</span>}
      </div>
    </div>
  );
}

function ColorsSection({ colors, t }: { colors: ColorEntry[]; t: (key: string) => string }) {
  return (
    <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
      <SectionHeader icon={Palette} title={t("analysis.colors")} badge={t("analysis.colorsBadge")} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {colors.map((color, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 p-3 rounded-xl border border-border/40 bg-background/50 group"
          >
            <div
              className="w-10 h-10 rounded-lg flex-shrink-0 border border-white/10 shadow-lg"
              style={{ backgroundColor: color.hex }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground truncate">{color.name}</span>
                <span className="text-xs font-mono-code text-muted-foreground">{color.hex}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{color.usage}</p>
              <p className="text-xs text-primary/70 italic">{color.emotion}</p>
            </div>
            <CopyButton text={color.hex} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TypographySection({ typography, t }: { typography: TypographySystem; t: (key: string) => string }) {
  return (
    <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
      <SectionHeader icon={Type} title={t("analysis.typography")} badge={t("analysis.typographyBadge")} />
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border border-border/40 bg-background/50">
            <div className="text-xs text-muted-foreground mb-1">Primary Font</div>
            <div className="text-lg font-semibold text-foreground">{typography.primaryFont}</div>
          </div>
          {typography.secondaryFont && (
            <div className="p-4 rounded-xl border border-border/40 bg-background/50">
              <div className="text-xs text-muted-foreground mb-1">Secondary Font</div>
              <div className="text-lg font-semibold text-foreground">{typography.secondaryFont}</div>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: "Letter Spacing", value: typography.letterSpacing },
            { label: "Font Weight", value: typography.fontWeight },
            { label: "Heading Style", value: typography.headingStyle },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-xl border border-border/40 bg-background/50">
              <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
              <div className="text-sm font-medium text-foreground">{item.value}</div>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-xl border border-border/40 bg-background/50">
          <div className="text-xs text-muted-foreground mb-2">Typographic Personality</div>
          <p className="text-sm text-foreground leading-relaxed">{typography.typographyPersonality}</p>
        </div>
        {/* Typography Specimen */}
        <div className="p-5 rounded-xl border border-border/40 bg-background/50">
          <div className="text-xs text-muted-foreground mb-4">Specimen</div>
          <div
            style={{ fontFamily: typography.primaryFont + ', sans-serif' }}
            className="space-y-3"
          >
            <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.1, letterSpacing: typography.letterSpacing === 'tight' ? '-0.03em' : typography.letterSpacing === 'wide' ? '0.05em' : '0' }}
              className="text-foreground">
              The quick brown fox
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 500 }} className="text-foreground/80">
              Jumps over the lazy dog
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.6 }} className="text-muted-foreground">
              {typography.bodyStyle || 'Body text rendered in the detected typeface, showing how paragraphs and reading-level content would appear on the site.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MotionSystemSection({ motionSystem, t }: { motionSystem: MotionSystem; t: (key: string) => string }) {
  const intensityColor: Record<string, string> = {
    subtle: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    moderate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    dramatic: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  };

  return (
    <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
      <SectionHeader icon={Zap} title={t("analysis.motionSystem")} badge={t("analysis.motionSystemBadge")} />
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Overall Rhythm", value: motionSystem.overallRhythm },
            { label: "Primary Easing", value: motionSystem.primaryEasing },
            { label: "Avg Duration", value: motionSystem.averageDuration },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-xl border border-border/40 bg-background/50">
              <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
              <div className="text-sm font-medium text-foreground font-mono-code">{item.value}</div>
            </div>
          ))}
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-3">Detected Effects</div>
          <div className="space-y-2">
            {motionSystem.effects?.map((effect, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-border/40 bg-background/50">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-foreground">{effect.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${intensityColor[effect.intensity] || intensityColor.moderate}`}>
                      {effect.intensity}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{effect.description}</p>
                  <span className="text-xs text-primary/70 font-mono-code mt-1 block">{effect.technology}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border border-border/40 bg-background/50">
            <div className="text-xs text-muted-foreground mb-2">Scroll Behavior</div>
            <p className="text-sm text-foreground">{motionSystem.scrollBehavior}</p>
          </div>
          <div className="p-4 rounded-xl border border-border/40 bg-background/50">
            <div className="text-xs text-muted-foreground mb-2">Micro-interactions</div>
            <p className="text-sm text-foreground">{motionSystem.microInteractions}</p>
          </div>
        </div>
        {/* Motion Timeline Visualization */}
        {motionSystem.effects?.length > 0 && (
          <div className="p-4 rounded-xl border border-border/40 bg-background/50">
            <div className="text-xs text-muted-foreground mb-4">Effect Timeline</div>
            <div className="space-y-3">
              {motionSystem.effects.map((effect, i) => {
                const durationMs = motionSystem.averageDuration
                  ? parseFloat(motionSystem.averageDuration.replace(/[^0-9.]/g, '')) * 1000
                  : 800;
                const barWidth = Math.min(100, Math.max(20, (durationMs / 2000) * 100));
                const intensityOpacity = effect.intensity === 'dramatic' ? 1 : effect.intensity === 'moderate' ? 0.7 : 0.45;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-28 text-xs text-muted-foreground truncate flex-shrink-0">{effect.name}</div>
                    <div className="flex-1 h-5 bg-background rounded-full overflow-hidden border border-border/40">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${barWidth}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ background: `oklch(0.72 0.15 200 / ${intensityOpacity})` }}
                      />
                    </div>
                    <div className="w-16 text-xs text-muted-foreground text-right flex-shrink-0">{effect.intensity}</div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground/50 mt-2 px-28">
              <span>0ms</span>
              <span>1000ms</span>
              <span>2000ms+</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function UXPatternsSection({ patterns, t }: { patterns: UXPatterns; t: (key: string) => string }) {
  return (
    <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
      <SectionHeader icon={Layout} title={t("analysis.uxPatterns")} badge={t("analysis.uxPatternsBadge")} />
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: "Navigation Style", value: patterns.navigationStyle },
            { label: "Layout Grid", value: patterns.layoutGrid },
            { label: "Content Hierarchy", value: patterns.contentHierarchy },
            { label: "CTA Strategy", value: patterns.cta },
            { label: "Loading States", value: patterns.loadingStates },
            { label: "Mobile Adaptation", value: patterns.mobileAdaptation },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-xl border border-border/40 bg-background/50">
              <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
              <p className="text-sm text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
        {patterns.keyPatterns?.length > 0 && (
          <div className="p-4 rounded-xl border border-border/40 bg-background/50">
            <div className="text-xs text-muted-foreground mb-3">Key Patterns</div>
            <div className="flex flex-wrap gap-2">
              {patterns.keyPatterns.map((p, i) => (
                <span key={i} className="text-xs px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary">
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EmotionalToneSection({ tone, t }: { tone: EmotionalTone; t: (key: string) => string }) {
  return (
    <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
      <SectionHeader icon={Heart} title={t("analysis.emotionalTone")} badge={t("analysis.emotionalToneBadge")} />
      <div className="space-y-4">
        <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
          <div className="text-xs text-muted-foreground mb-1">Primary Tone</div>
          <div className="text-xl font-display font-semibold text-primary">{tone.label}</div>
        </div>
        <div className="p-4 rounded-xl border border-border/40 bg-background/50">
          <div className="text-xs text-muted-foreground mb-2">Description</div>
          <p className="text-sm text-foreground leading-relaxed">{tone.description}</p>
        </div>
        <div className="p-4 rounded-xl border border-border/40 bg-background/50">
          <div className="text-xs text-muted-foreground mb-3">Emotional Keywords</div>
          <div className="flex flex-wrap gap-2">
            {tone.keywords?.map((kw, i) => (
              <span key={i} className="text-xs px-3 py-1.5 rounded-full border border-border/60 bg-secondary text-foreground">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TechStackSection({ frameworks, libraries, infrastructure, t }: {
  frameworks: string[]; libraries: string[]; infrastructure: string[]; t: (key: string) => string;
}) {
  const groups = [
    { label: "Frameworks", items: frameworks, color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
    { label: "Libraries", items: libraries, color: "text-purple-400 bg-purple-400/10 border-purple-400/20" },
    { label: "Infrastructure", items: infrastructure, color: "text-green-400 bg-green-400/10 border-green-400/20" },
  ];
  return (
    <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
      <SectionHeader icon={Layers} title={t("analysis.techStack")} badge={t("analysis.techStackBadge")} />
      <div className="space-y-4">
        {groups.map((group) => group.items?.length > 0 && (
          <div key={group.label}>
            <div className="text-xs text-muted-foreground mb-2">{group.label}</div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, i) => (
                <span key={i} className={`text-xs px-3 py-1 rounded-full border font-medium ${group.color}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── AI Mode ─────────────────────────────────────────────────────────────────

function AIModeTab({ prompts, snippets }: { prompts: AIPrompt[]; snippets: CodeSnippet[] }) {
  const [expandedSnippet, setExpandedSnippet] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      {/* AI Prompts */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          AI Prompts
        </h4>
        <div className="space-y-3">
          {prompts.map((prompt, i) => (
            <div key={i} className="p-4 rounded-xl border border-border/60 bg-card/50">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="text-sm font-medium text-foreground">{prompt.title}</div>
                  <div className="text-xs text-muted-foreground">{prompt.context}</div>
                </div>
                <CopyButton text={prompt.prompt} />
              </div>
              <div className="p-3 rounded-lg bg-background/80 border border-border/40">
                <p className="text-xs text-foreground/80 leading-relaxed font-mono-code whitespace-pre-wrap">{prompt.prompt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Code Snippets */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" />
          Code Snippets
        </h4>
        <div className="space-y-3">
          {snippets.map((snippet, i) => (
            <div key={i} className="rounded-xl border border-border/60 overflow-hidden">
              <button
                onClick={() => setExpandedSnippet(expandedSnippet === i ? null : i)}
                className="w-full flex items-center justify-between p-4 bg-card/50 hover:bg-card/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-0.5 rounded font-mono-code bg-primary/10 text-primary border border-primary/20">
                    {snippet.language}
                  </span>
                  <span className="text-sm font-medium text-foreground">{snippet.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CopyButton text={snippet.code} />
                  {expandedSnippet === i ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </div>
              </button>
              <AnimatePresence>
                {expandedSnippet === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-1 bg-background/80 border-t border-border/40">
                      <p className="text-xs text-muted-foreground px-3 py-2">{snippet.description}</p>
                      <pre className="code-block p-4 overflow-x-auto text-xs text-foreground/90 scrollbar-thin">
                        <code>{snippet.code}</code>
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Dev Human Mode ───────────────────────────────────────────────────────────

function DevHumanModeTab({ steps }: { steps: DevTutorialStep[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 p-3 rounded-xl border border-amber-400/20 bg-amber-400/5 mb-6">
        <Terminal className="w-4 h-4 text-amber-400 flex-shrink-0" />
        <p className="text-xs text-amber-300/80">
          Step-by-step guide to build this manually in VS Code. Each step includes code examples and pro tips.
        </p>
      </div>
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          className="flex gap-4"
        >
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full border-2 border-primary/40 bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
              {step.step}
            </div>
            {i < steps.length - 1 && <div className="w-px flex-1 bg-border/40 mt-2" />}
          </div>
          <div className="flex-1 pb-6">
            <h4 className="text-sm font-semibold text-foreground mb-2">{step.title}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">{step.description}</p>
            {step.code && (
              <div className="relative rounded-xl border border-border/60 overflow-hidden mb-3">
                <div className="flex items-center justify-between px-4 py-2 bg-card/80 border-b border-border/40">
                  <span className="text-xs font-mono-code text-muted-foreground">{step.language || "code"}</span>
                  <CopyButton text={step.code} />
                </div>
                <pre className="code-block p-4 overflow-x-auto text-xs text-foreground/90 scrollbar-thin rounded-none border-0">
                  <code>{step.code}</code>
                </pre>
              </div>
            )}
            <div className="flex items-start gap-2 p-3 rounded-lg border border-primary/20 bg-primary/5">
              <Sparkles className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-primary/80">{step.tip}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AnalysisPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const [shareToken, setShareToken] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const { t } = useLanguage();

  const id = parseInt(params.id || "0");

  const { data: analysis, isLoading, error } = trpc.analysis.get.useQuery(
    { id },
    {
      refetchInterval: (data) => {
        if (!data) return false;
        const status = (data as any)?.status;
        return status === "pending" || status === "processing" ? 2000 : false;
      },
      enabled: !!id,
    }
  );

  const createShare = trpc.analysis.createShare.useMutation({
    onSuccess: (data) => {
      setShareToken(data.token);
      const url = `${window.location.origin}/share/${data.token}`;
      navigator.clipboard.writeText(url);
      setShareCopied(true);
      toast.success("Share link copied to clipboard!");
      setTimeout(() => setShareCopied(false), 3000);
    },
  });

  const handleShare = () => {
    if (shareToken) {
      const url = `${window.location.origin}/share/${shareToken}`;
      navigator.clipboard.writeText(url);
      setShareCopied(true);
      toast.success("Share link copied!");
      setTimeout(() => setShareCopied(false), 3000);
    } else {
      createShare.mutate({ analysisId: id });
    }
  };

  if (isLoading && !analysis) {
    return <AnalysisLoading reports={[]} />;
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Analysis not found</p>
          <Button onClick={() => navigate("/")} variant="outline">Go Home</Button>
        </div>
      </div>
    );
  }

  const status = analysis.status;

  if (status === "pending" || status === "processing") {
    const reports = safeJSON<AgentReport[]>((analysis as any).agentReports, []);
    return <AnalysisLoading url={analysis.url} reports={reports} />;
  }

  if (status === "failed") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="font-display text-2xl font-semibold mb-2">Analysis Failed</h2>
          <p className="text-muted-foreground mb-2">{analysis.errorMessage || "Something went wrong."}</p>
          <p className="text-sm text-muted-foreground mb-6">URL: {analysis.url}</p>
          <Button onClick={() => navigate("/")} variant="outline">Try Another URL</Button>
        </div>
      </div>
    );
  }

  // Parse all JSON fields
  const colors = safeJSON<ColorEntry[]>(analysis.colors, []);
  const typography = safeJSON<TypographySystem>(analysis.typography, {} as TypographySystem);
  const motionSystem = safeJSON<MotionSystem>(analysis.motionSystem, {} as MotionSystem);
  const uxPatterns = safeJSON<UXPatterns>(analysis.uxPatterns, {} as UXPatterns);
  const emotionalTone = safeJSON<EmotionalTone>(analysis.emotionalTone, {} as EmotionalTone);
  const frameworks = safeJSON<string[]>(analysis.frameworks, []);
  const libraries = safeJSON<string[]>(analysis.libraries, []);
  const infrastructure = safeJSON<string[]>(analysis.infrastructure, []);
  const aiPrompts = safeJSON<AIPrompt[]>(analysis.aiPrompts, []);
  const codeSnippets = safeJSON<CodeSnippet[]>(analysis.codeSnippets, []);
  const devTutorial = safeJSON<DevTutorialStep[]>(analysis.devTutorial, []);

  const hostname = (() => { try { return new URL(analysis.url).hostname.replace("www.", ""); } catch { return analysis.url; } })();

  return (
    <div className="min-h-screen bg-background">
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(oklch(0.2 0.01 260 / 0.2) 1px, transparent 1px), linear-gradient(90deg, oklch(0.2 0.01 260 / 0.2) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center top, oklch(0.72 0.15 200 / 0.08) 0%, transparent 70%)" }}
      />

      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-border/40">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors tracking-luxury"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("nav.back")}
        </button>
        <button onClick={() => navigate("/")} className="hover:opacity-90">
          <WebMindLogo variant="horizontal" size={28} />
        </button>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <div className="w-px h-5 bg-border/30" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/history")}
            className="text-xs tracking-luxury text-muted-foreground hover:text-foreground"
          >
            {t("nav.history")}
          </Button>
          <button
            onClick={handleShare}
            disabled={createShare.isPending}
            className="btn-luxury inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
          >
            {shareCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            {shareCopied ? t("actions.copied") : t("actions.share")}
          </button>
        </div>
      </nav>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <div className="flex items-start gap-4 flex-wrap">
            {analysis.screenshotUrl && (
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-border/60 flex-shrink-0">
                <img src={analysis.screenshotUrl} alt={analysis.siteName || hostname} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <a
                  href={analysis.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                >
                  {hostname}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
                {analysis.siteName || hostname}
              </h1>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10 text-xs">
                  {analysis.designStyle}
                </Badge>
                <span className="text-xs text-muted-foreground">Design Bible</span>
              </div>
            </div>
          </div>

          {analysis.summary && (
            <div className="mt-6 p-5 rounded-2xl surface-luxe">
              <p className="text-sm text-foreground/80 leading-relaxed">{analysis.summary}</p>
            </div>
          )}

          {/* Bible Composer narrative + pitch */}
          {(analysis as any).narrative && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 p-7 rounded-2xl glass-strong relative overflow-hidden"
            >
              <div className="absolute top-3 right-4 tracking-luxury text-gold/70">Bible Composer</div>
              <div className="font-serif-italic text-base sm:text-lg text-foreground/90 leading-relaxed whitespace-pre-line">
                {(analysis as any).narrative}
              </div>
              {(() => {
                const pitch = safeJSON<string[]>((analysis as any).pitch, []);
                if (!pitch.length) return null;
                return (
                  <div className="mt-6 pt-5 border-t border-gold/15">
                    <div className="tracking-luxury text-muted-foreground/60 mb-3">Pitch</div>
                    <div className="space-y-1.5">
                      {pitch.map((line, i) => (
                        <div key={i} className="font-display text-lg gradient-text-gold">{line}</div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </motion.div>

        {/* Tabs: Design Bible vs Output Modes */}
        <Tabs defaultValue="bible" className="w-full">
          <TabsList className="w-full mb-8 bg-card/50 border border-border/60 p-1 rounded-xl h-auto">
            <TabsTrigger value="bible" className="flex-1 rounded-lg text-sm py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Layers className="w-4 h-4 mr-2" />
              Design Bible
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex-1 rounded-lg text-sm py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              AI Mode
            </TabsTrigger>
            <TabsTrigger value="dev" className="flex-1 rounded-lg text-sm py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Terminal className="w-4 h-4 mr-2" />
              Dev Human Mode
            </TabsTrigger>
          </TabsList>

          {/* Design Bible Tab */}
          <TabsContent value="bible" className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {colors.length > 0 && <ColorsSection colors={colors} t={t} />}
              {typography.primaryFont && <TypographySection typography={typography} t={t} />}
              {motionSystem.overallRhythm && <MotionSystemSection motionSystem={motionSystem} t={t} />}
              {uxPatterns.navigationStyle && <UXPatternsSection patterns={uxPatterns} t={t} />}
              {emotionalTone.label && <EmotionalToneSection tone={emotionalTone} t={t} />}
              {(frameworks.length > 0 || libraries.length > 0) && (
                <TechStackSection frameworks={frameworks} libraries={libraries} infrastructure={infrastructure} t={t} />
              )}
            </motion.div>
          </TabsContent>

          {/* AI Mode Tab */}
          <TabsContent value="ai">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <AIModeTab prompts={aiPrompts} snippets={codeSnippets} />
            </motion.div>
          </TabsContent>

          {/* Dev Human Mode Tab */}
          <TabsContent value="dev">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <DevHumanModeTab steps={devTutorial} />
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
