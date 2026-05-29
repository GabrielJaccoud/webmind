import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, AlertCircle, Circle } from "lucide-react";

export type AgentStatus = "pending" | "running" | "completed" | "failed";

export interface AgentReport {
  agent: string;
  status: AgentStatus;
  startedAt?: number;
  completedAt?: number;
  durationMs?: number;
  error?: string;
}

const AGENT_DISPLAY: Record<string, { name: string; role: string; accent: "gold" | "steel" }> = {
  visual_auditor: { name: "Visual Auditor", role: "Reading palette, mood & typography", accent: "gold" },
  tech_detective: { name: "Tech Detective", role: "Detecting frameworks & infrastructure", accent: "steel" },
  motion_analyst: { name: "Motion Analyst", role: "Deconstructing animations & easings", accent: "gold" },
  pattern_recognizer: { name: "Pattern Recognizer", role: "Mapping UX patterns & layout grid", accent: "steel" },
  bible_composer: { name: "Bible Composer", role: "Synthesizing the Design Bible", accent: "gold" },
  mode_generator: { name: "Mode Generator", role: "Crafting AI prompts & dev tutorial", accent: "steel" },
};

const ORDER = [
  "visual_auditor", "tech_detective", "motion_analyst",
  "pattern_recognizer", "bible_composer", "mode_generator",
];

function StatusIcon({ status, accent }: { status: AgentStatus; accent: "gold" | "steel" }) {
  const accentClass = accent === "gold" ? "text-gold" : "text-steel-bright";
  if (status === "completed") {
    return (
      <div className="w-7 h-7 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center">
        <Check className="w-3.5 h-3.5 text-gold" strokeWidth={2.5} />
      </div>
    );
  }
  if (status === "running") {
    return (
      <div className={`w-7 h-7 rounded-full border-2 border-transparent ${accent === "gold" ? "border-t-gold border-r-gold/40" : "border-t-steel-bright border-r-steel/40"} animate-spin flex items-center justify-center`}>
        <Loader2 className="w-3.5 h-3.5 opacity-0" />
      </div>
    );
  }
  if (status === "failed") {
    return (
      <div className="w-7 h-7 rounded-full bg-destructive/15 border border-destructive/40 flex items-center justify-center">
        <AlertCircle className="w-3.5 h-3.5 text-destructive" />
      </div>
    );
  }
  return (
    <div className="w-7 h-7 rounded-full border border-border flex items-center justify-center">
      <Circle className={`w-2 h-2 ${accentClass} opacity-30`} fill="currentColor" />
    </div>
  );
}

interface Props {
  reports: AgentReport[];
  url?: string;
}

export function AgentSwarmFeed({ reports, url }: Props) {
  // Build a map; default missing agents to pending
  const byAgent = new Map(reports.map(r => [r.agent, r]));
  const completedCount = reports.filter(r => r.status === "completed").length;
  const total = ORDER.length;
  const progress = (completedCount / total) * 100;

  return (
    <div className="w-full max-w-xl">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="tracking-luxury text-gold mb-1">Swarm in motion</div>
            {url && <p className="text-xs text-muted-foreground/70 truncate max-w-xs font-serif-italic">{url}</p>}
          </div>
          <div className="font-display text-2xl gradient-text-gold">
            {completedCount}<span className="text-muted-foreground/50">/{total}</span>
          </div>
        </div>
        <div className="h-1 rounded-full bg-border/50 overflow-hidden">
          <motion.div
            className="h-full"
            style={{ background: "linear-gradient(90deg, var(--gold) 0%, var(--gold-bright) 50%, var(--steel-bright) 100%)" }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      {/* Agent rows */}
      <div className="space-y-2.5">
        {ORDER.map((name, i) => {
          const meta = AGENT_DISPLAY[name];
          const r = byAgent.get(name) ?? { agent: name, status: "pending" as AgentStatus };
          const isActive = r.status === "running";
          const isDone = r.status === "completed";
          const isFailed = r.status === "failed";

          return (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                isActive
                  ? "glass-strong border-gold/40"
                  : isDone
                  ? "surface-luxe border-gold/20"
                  : isFailed
                  ? "border border-destructive/30 bg-destructive/5"
                  : "surface-luxe opacity-60"
              }`}
            >
              <StatusIcon status={r.status} accent={meta.accent} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`font-display text-base ${isActive ? "gradient-text-metallic" : "text-foreground"}`}>
                    {meta.name}
                  </span>
                  {r.durationMs !== undefined && isDone && (
                    <span className="text-xs text-muted-foreground/50 font-mono-code">
                      {(r.durationMs / 1000).toFixed(1)}s
                    </span>
                  )}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={r.status + meta.role}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="text-xs text-muted-foreground truncate"
                  >
                    {isFailed ? (r.error || "Failed") : meta.role}
                  </motion.p>
                </AnimatePresence>
              </div>
              {isActive && (
                <span className="tracking-luxury text-gold/80 hidden sm:block">running</span>
              )}
              {isDone && (
                <span className="tracking-luxury text-gold/60 hidden sm:block">complete</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
