import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { Eye, Globe, ExternalLink, ArrowRight, Layers, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { WebMindLogo } from "@/components/WebMindLogo";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

// Re-use the same section components from AnalysisPage via inline definitions
// (keeping SharePage self-contained for public access)

function safeJSON<T>(str: string | null | undefined, fallback: T): T {
  if (!str) return fallback;
  try { return JSON.parse(str) as T; } catch { return fallback; }
}

export default function SharePage() {
  const params = useParams<{ token: string }>();
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const { data: analysis, isLoading, error } = trpc.analysis.getByToken.useQuery(
    { token: params.token || "" },
    { enabled: !!params.token }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Loading shared analysis…</p>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-card border border-border/60 flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="font-display text-2xl font-semibold mb-2">Analysis not found</h2>
          <p className="text-muted-foreground mb-6">This shared link may have expired or doesn't exist.</p>
          <Button onClick={() => navigate("/")} className="gap-2">
            Analyze a website
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  const hostname = (() => { try { return new URL(analysis.url).hostname.replace("www.", ""); } catch { return analysis.url; } })();
  const colors = safeJSON<any[]>(analysis.colors, []);
  const typography = safeJSON<any>(analysis.typography, {});
  const motionSystem = safeJSON<any>(analysis.motionSystem, {});
  const uxPatterns = safeJSON<any>(analysis.uxPatterns, {});
  const emotionalTone = safeJSON<any>(analysis.emotionalTone, {});
  const frameworks = safeJSON<string[]>(analysis.frameworks, []);
  const libraries = safeJSON<string[]>(analysis.libraries, []);
  const aiPrompts = safeJSON<any[]>(analysis.aiPrompts, []);
  const codeSnippets = safeJSON<any[]>(analysis.codeSnippets, []);
  const devTutorial = safeJSON<any[]>(analysis.devTutorial, []);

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
        <button onClick={() => navigate("/")} className="flex items-center gap-3 hover:opacity-90">
          <WebMindLogo variant="horizontal" size={28} />
          <span className="hidden sm:inline tracking-luxury text-muted-foreground/70">{t("share.title")}</span>
        </button>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Button size="sm" onClick={() => navigate("/")} className="text-xs gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {t("share.tryWebMind")}
          </Button>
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
            <span className="text-xs text-muted-foreground">Design Bible · Shared Report</span>
          </div>

          {analysis.summary && (
            <div className="mt-6 p-5 rounded-2xl border border-border/60 bg-card/50">
              <p className="text-sm text-foreground/80 leading-relaxed">{analysis.summary}</p>
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="bible" className="w-full">
          <TabsList className="w-full mb-8 bg-card/50 border border-border/60 p-1 rounded-xl h-auto">
            <TabsTrigger value="bible" className="flex-1 rounded-lg text-sm py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Layers className="w-4 h-4 mr-2" />
              {t("analysis.designBible")}
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex-1 rounded-lg text-sm py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              {t("analysis.aiMode")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bible">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Colors */}
              {colors.length > 0 && (
                <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {t("analysis.colors")}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {colors.map((color: any, i: number) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-border/40 bg-background/50">
                        <div className="w-10 h-10 rounded-lg flex-shrink-0 border border-white/10" style={{ backgroundColor: color.hex }} />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-foreground">{color.name}</div>
                          <div className="text-xs font-mono-code text-muted-foreground">{color.hex}</div>
                          <div className="text-xs text-primary/70 italic">{color.emotion}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Typography */}
              {typography.primaryFont && (
                <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {t("analysis.typography")}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl border border-border/40 bg-background/50">
                      <div className="text-xs text-muted-foreground mb-1">Primary Font</div>
                      <div className="text-lg font-semibold">{typography.primaryFont}</div>
                    </div>
                    <div className="p-4 rounded-xl border border-border/40 bg-background/50">
                      <div className="text-xs text-muted-foreground mb-1">Letter Spacing</div>
                      <div className="text-sm font-medium">{typography.letterSpacing}</div>
                    </div>
                  </div>
                  <div className="mt-3 p-4 rounded-xl border border-border/40 bg-background/50">
                    <div className="text-xs text-muted-foreground mb-2">Personality</div>
                    <p className="text-sm text-foreground">{typography.typographyPersonality}</p>
                  </div>
                </div>
              )}

              {/* Motion System */}
              {motionSystem.overallRhythm && (
                <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {t("analysis.motionSystem")}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                    {[
                      { label: "Rhythm", value: motionSystem.overallRhythm },
                      { label: "Easing", value: motionSystem.primaryEasing },
                      { label: "Duration", value: motionSystem.averageDuration },
                    ].map((item) => (
                      <div key={item.label} className="p-3 rounded-xl border border-border/40 bg-background/50">
                        <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                        <div className="text-sm font-mono-code font-medium">{item.value}</div>
                      </div>
                    ))}
                  </div>
                  {motionSystem.effects?.map((effect: any, i: number) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-border/40 bg-background/50 mb-2">
                      <div>
                        <div className="text-sm font-medium text-foreground">{effect.name}</div>
                        <div className="text-xs text-muted-foreground">{effect.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* UX Patterns */}
              {uxPatterns.navigationStyle && (
                <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {t("analysis.uxPatterns")}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: "Navigation", value: uxPatterns.navigationStyle },
                      { label: "Layout Grid", value: uxPatterns.layoutGrid },
                      { label: "Content Hierarchy", value: uxPatterns.contentHierarchy },
                      { label: "CTA Strategy", value: uxPatterns.cta },
                    ].map((item) => (
                      <div key={item.label} className="p-3 rounded-xl border border-border/40 bg-background/50">
                        <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                        <p className="text-sm text-foreground">{item.value}</p>
                      </div>
                    ))}
                  </div>
                  {uxPatterns.keyPatterns?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {uxPatterns.keyPatterns.map((p: string, i: number) => (
                        <span key={i} className="text-xs px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary">{p}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Emotional Tone */}
              {emotionalTone.label && (
                <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {t("analysis.emotionalTone")}
                  </h3>
                  <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 mb-3">
                    <div className="text-xl font-display font-semibold text-primary">{emotionalTone.label}</div>
                  </div>
                  <p className="text-sm text-foreground/80 mb-3">{emotionalTone.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {emotionalTone.keywords?.map((kw: string, i: number) => (
                      <span key={i} className="text-xs px-3 py-1.5 rounded-full border border-border/60 bg-secondary text-foreground">{kw}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              {(frameworks.length > 0 || libraries.length > 0) && (
                <div className="p-6 rounded-2xl border border-border/60 bg-card/50">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {t("analysis.techStack")}
                  </h3>
                  {frameworks.length > 0 && (
                    <div className="mb-3">
                      <div className="text-xs text-muted-foreground mb-2">Frameworks</div>
                      <div className="flex flex-wrap gap-2">
                        {frameworks.map((f, i) => (
                          <span key={i} className="text-xs px-3 py-1 rounded-full border border-blue-400/20 bg-blue-400/10 text-blue-400 font-medium">{f}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {libraries.length > 0 && (
                    <div>
                      <div className="text-xs text-muted-foreground mb-2">Libraries</div>
                      <div className="flex flex-wrap gap-2">
                        {libraries.map((l, i) => (
                          <span key={i} className="text-xs px-3 py-1 rounded-full border border-purple-400/20 bg-purple-400/10 text-purple-400 font-medium">{l}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="ai">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {aiPrompts.map((prompt: any, i: number) => (
                <div key={i} className="p-4 rounded-xl border border-border/60 bg-card/50">
                  <div className="text-sm font-medium text-foreground mb-1">{prompt.title}</div>
                  <div className="text-xs text-muted-foreground mb-3">{prompt.context}</div>
                  <div className="p-3 rounded-lg bg-background/80 border border-border/40">
                    <p className="text-xs text-foreground/80 font-mono-code leading-relaxed">{prompt.prompt}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* CTA */}
        <div className="mt-12 p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center">
          <h3 className="font-display text-xl font-semibold mb-2">Analyze your own website</h3>
          <p className="text-muted-foreground text-sm mb-4">Get a full Design Bible for any URL in seconds.</p>
          <Button onClick={() => navigate("/")} className="gap-2">
            Try WebMind free
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
