"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone, DoorOpen, MessageSquare, QrCode,
  CheckCircle2, XCircle, ChevronRight, RotateCcw, Trophy,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { scenarios } from "@/lib/data/scenarios";

const iconMap: Record<string, React.ElementType> = {
  Phone, DoorOpen, MessageSquare, QrCode,
};

export default function SocialEngineeringPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const scenario = scenarios[currentIndex];
  const Icon = iconMap[scenario.icon] || Phone;
  const selected = scenario.options.find((o) => o.id === selectedOption);
  const allDone = completed.size === scenarios.length;

  function handleSelect(optionId: string) {
    if (showResult) return;
    setSelectedOption(optionId);
    setShowResult(true);
    const option = scenario.options.find((o) => o.id === optionId);
    if (option?.correct) setScore((s) => s + 1);
    setCompleted((prev) => new Set(prev).add(scenario.id));
  }

  function handleNext() {
    setSelectedOption(null);
    setShowResult(false);
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  }

  function handleReset() {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setCompleted(new Set());
  }

  return (
    <div>
      <PageHeader
        title="Social Engineering Simulator"
        description="Scenario-based training for real-world manipulation tactics."
      >
        <Badge variant="default">{score}/{scenarios.length} Correct</Badge>
        <Button variant="ghost" size="sm" onClick={handleReset}>
          <RotateCcw className="w-4 h-4" />
        </Button>
      </PageHeader>

      {/* Scenario tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {scenarios.map((s, i) => {
          const SIcon = iconMap[s.icon] || Phone;
          return (
            <button
              key={s.id}
              onClick={() => { setCurrentIndex(i); setSelectedOption(null); setShowResult(false); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                i === currentIndex
                  ? "bg-primary/15 text-primary border border-primary/30"
                  : "bg-white/3 text-text-secondary hover:bg-white/5"
              }`}
            >
              <SIcon className="w-4 h-4" />
              {s.title}
              {completed.has(s.id) && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      <GlassCard className="neon-purple">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          <div>
            <Badge variant="secondary" className="mb-1">{scenario.type}</Badge>
            <h2 className="text-xl font-bold">{scenario.title}</h2>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-white/3 border border-white/8 mb-6">
          <p className="text-sm text-text-secondary leading-relaxed">{scenario.description}</p>
        </div>

        <p className="text-sm font-semibold mb-4">How do you respond?</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {scenario.options.map((option) => {
            let variant = "bg-white/3 border-white/8 hover:bg-white/5";
            if (showResult) {
              if (option.correct) variant = "bg-emerald-500/10 border-emerald-500/30";
              else if (option.id === selectedOption && !option.correct) variant = "bg-red-500/10 border-red-500/30";
            } else if (option.id === selectedOption) {
              variant = "bg-primary/10 border-primary/30";
            }

            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                disabled={showResult}
                className={`p-4 rounded-lg border text-left text-sm transition-all ${variant} ${
                  showResult ? "cursor-default" : "cursor-pointer"
                }`}
              >
                <div className="flex items-start gap-2">
                  {showResult && option.correct && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                  {showResult && option.id === selectedOption && !option.correct && <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
                  <span>{option.text}</span>
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {showResult && selected && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 p-4 rounded-lg border ${
                selected.correct
                  ? "bg-emerald-500/10 border-emerald-500/20"
                  : "bg-amber-500/10 border-amber-500/20"
              }`}
            >
              <p className="text-sm font-semibold mb-1">
                {selected.correct ? "Great choice!" : "Not the best response"}
              </p>
              <p className="text-sm text-text-secondary">{selected.explanation}</p>
              {currentIndex < scenarios.length - 1 ? (
                <Button size="sm" className="mt-3 gap-2" onClick={handleNext}>
                  Next Scenario <ChevronRight className="w-4 h-4" />
                </Button>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {allDone && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <GlassCard className="text-center py-8 neon-purple">
            <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">All Scenarios Complete!</h3>
            <p className="text-text-secondary mb-4">
              Score: {score}/{scenarios.length} ({Math.round((score / scenarios.length) * 100)}%)
            </p>
            <Button onClick={handleReset}>Restart Training</Button>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
}
