"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fish, Users, Lock, Zap, Key, Database, UserX, ShieldCheck,
  Swords, AlertTriangle, Shield, X,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { threats } from "@/lib/data/threats";

const iconMap: Record<string, React.ElementType> = {
  Fish, Users, Lock, Zap, Key, Database, UserX, ShieldCheck,
};

export default function ThreatLibraryPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = threats.find((t) => t.id === selected);

  return (
    <div>
      <PageHeader
        title="Threat Library"
        description="Visual threat intelligence across 8 attack categories."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {threats.map((threat, i) => {
          const Icon = iconMap[threat.icon] || Shield;
          return (
            <GlassCard
              key={threat.id}
              delay={i * 0.05}
              className="cursor-pointer"
            >
              <button
                className="w-full text-left"
                onClick={() => setSelected(threat.id)}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${threat.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: threat.color }} />
                </div>
                <h3 className="text-lg font-semibold mb-1">{threat.title}</h3>
                <Badge variant="secondary" className="mb-3">{threat.category}</Badge>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <Swords className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />
                    <span className="text-text-secondary line-clamp-2">{threat.attack}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-3 h-3 text-amber-400 mt-0.5 shrink-0" />
                    <span className="text-text-secondary line-clamp-1">{threat.impact}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Shield className="w-3 h-3 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="text-text-secondary line-clamp-1">{threat.prevention}</span>
                  </div>
                </div>
                <Badge
                  variant={threat.difficulty === "Beginner" ? "success" : threat.difficulty === "Intermediate" ? "warning" : "destructive"}
                  className="mt-3"
                >
                  {threat.difficulty}
                </Badge>
              </button>
            </GlassCard>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card rounded-2xl p-8 max-w-lg w-full neon-purple"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{active.title}</h2>
                <button onClick={() => setSelected(null)} className="p-2 hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Swords className="w-4 h-4 text-red-400" />
                    <span className="text-sm font-semibold text-red-400">Attack</span>
                  </div>
                  <p className="text-sm text-text-secondary">{active.attack}</p>
                </div>
                <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span className="text-sm font-semibold text-amber-400">Impact</span>
                  </div>
                  <p className="text-sm text-text-secondary">{active.impact}</p>
                </div>
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-semibold text-emerald-400">Prevention</span>
                  </div>
                  <p className="text-sm text-text-secondary">{active.prevention}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
