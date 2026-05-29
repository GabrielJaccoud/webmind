import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import {
  Eye, ArrowLeft, Clock, Globe, CheckCircle2, XCircle,
  Loader2, ChevronRight, Sparkles, Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WebMindLogo } from "@/components/WebMindLogo";

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { icon: any; label: string; className: string }> = {
    completed: { icon: CheckCircle2, label: "Completed", className: "text-green-400 bg-green-400/10 border-green-400/20" },
    failed: { icon: XCircle, label: "Failed", className: "text-red-400 bg-red-400/10 border-red-400/20" },
    processing: { icon: Loader2, label: "Processing", className: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
    pending: { icon: Clock, label: "Pending", className: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
  };
  const c = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium ${c.className}`}>
      <c.icon className={`w-3 h-3 ${status === "processing" ? "animate-spin" : ""}`} />
      {c.label}
    </span>
  );
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function HistoryPage() {
  const [, navigate] = useLocation();
  const { user, isAuthenticated, loading } = useAuth();

  const { data: analyses, isLoading } = trpc.analysis.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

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

      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-border/40">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground tracking-luxury"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button onClick={() => navigate("/")} className="hover:opacity-90">
          <WebMindLogo variant="horizontal" size={28} />
        </button>
        <button
          onClick={() => navigate("/")}
          className="btn-luxury inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
        >
          <Sparkles className="w-3.5 h-3.5" />
          New Analysis
        </button>
      </nav>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Analysis History</h1>
          <p className="text-muted-foreground">Your past visual intelligence analyses</p>
        </motion.div>

        {/* Not authenticated */}
        {!loading && !isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-semibold mb-2">Sign in to view history</h2>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Sign in to save your analyses and access them from any device.
            </p>
            <Button
              onClick={() => window.location.href = getLoginUrl()}
              className="gap-2"
            >
              Sign in to WebMind
            </Button>
          </motion.div>
        )}

        {/* Loading */}
        {isAuthenticated && isLoading && (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 rounded-2xl animate-shimmer" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {isAuthenticated && !isLoading && (!analyses || analyses.length === 0) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-2xl bg-card border border-border/60 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-display text-xl font-semibold mb-2">No analyses yet</h2>
            <p className="text-muted-foreground mb-6">Start by analyzing your first website.</p>
            <Button onClick={() => navigate("/")} className="gap-2">
              <Sparkles className="w-4 h-4" />
              Analyze a website
            </Button>
          </motion.div>
        )}

        {/* Analysis list */}
        {isAuthenticated && !isLoading && analyses && analyses.length > 0 && (
          <div className="space-y-3">
            {analyses.map((analysis, i) => {
              const hostname = (() => {
                try { return new URL(analysis.url).hostname.replace("www.", ""); }
                catch { return analysis.url; }
              })();

              return (
                <motion.div
                  key={analysis.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => analysis.status === "completed" && navigate(`/analysis/${analysis.id}`)}
                  className={`group flex items-center gap-4 p-5 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm transition-all duration-200 ${
                    analysis.status === "completed"
                      ? "cursor-pointer hover:border-primary/40 hover:bg-card/80 card-hover"
                      : "opacity-70"
                  }`}
                >
                  {/* Icon / Thumbnail */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {analysis.screenshotUrl ? (
                      <img src={analysis.screenshotUrl} alt={analysis.siteName || hostname} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    ) : (
                      <Globe className="w-5 h-5 text-primary" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-foreground truncate">
                        {analysis.siteName || hostname}
                      </span>
                      <StatusBadge status={analysis.status} />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="truncate">{hostname}</span>
                      {analysis.designStyle && (
                        <>
                          <span>·</span>
                          <Badge variant="outline" className="text-xs border-primary/20 text-primary/70 bg-primary/5 py-0">
                            {analysis.designStyle}
                          </Badge>
                        </>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground/60 mt-1">
                      {formatDate(analysis.createdAt)}
                    </div>
                  </div>

                  {/* Arrow */}
                  {analysis.status === "completed" && (
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
