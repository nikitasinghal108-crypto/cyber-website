"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Inbox, AlertCircle, CheckCircle2,
  XCircle, HelpCircle, RotateCcw, Trophy,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { emails } from "@/lib/data/emails";

type Classification = "safe" | "suspicious" | "malicious";

export default function InboxDefenderPage() {
  const [selectedEmail, setSelectedEmail] = useState(emails[0]);
  const [answered, setAnswered] = useState<Record<string, Classification>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [lastChoice, setLastChoice] = useState<Classification | null>(null);

  const totalAnswered = Object.keys(answered).length;
  const correctCount = Object.entries(answered).filter(
    ([id, choice]) => emails.find((e) => e.id === id)?.classification === choice
  ).length;
  const score = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  function handleClassify(choice: Classification) {
    setAnswered((prev) => ({ ...prev, [selectedEmail.id]: choice }));
    setLastChoice(choice);
    setShowExplanation(true);
  }

  function handleNext() {
    setShowExplanation(false);
    const unanswered = emails.find((e) => !answered[e.id] && e.id !== selectedEmail.id);
    if (unanswered) setSelectedEmail(unanswered);
    else {
      const next = emails.find((e) => e.id !== selectedEmail.id);
      if (next) setSelectedEmail(next);
    }
  }

  function handleReset() {
    setAnswered({});
    setShowExplanation(false);
    setSelectedEmail(emails[0]);
  }

  const isCorrect = lastChoice === selectedEmail.classification;

  return (
    <div>
      <PageHeader
        title="Inbox Defender"
        description="Classify emails as Safe, Suspicious, or Malicious."
      >
        <div className="flex items-center gap-3">
          <Badge variant="default">{score}% Score</Badge>
          <Badge variant="secondary">{correctCount}/{totalAnswered} Correct</Badge>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </PageHeader>

      <div className="grid lg:grid-cols-3 gap-4 h-[calc(100vh-200px)]">
        {/* Email List */}
        <GlassCard className="lg:col-span-1 overflow-hidden flex flex-col p-0">
          <div className="p-4 border-b border-white/8 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Inbox</span>
            <Badge variant="secondary" className="ml-auto">{emails.length}</Badge>
          </div>
          <div className="flex-1 overflow-y-auto">
            {emails.map((email) => {
              const isSelected = selectedEmail.id === email.id;
              const wasAnswered = !!answered[email.id];
              const wasCorrect = answered[email.id] === email.classification;
              return (
                <button
                  key={email.id}
                  onClick={() => { setSelectedEmail(email); setShowExplanation(false); }}
                  className={`w-full text-left p-4 border-b border-white/5 transition-all hover:bg-white/3 ${
                    isSelected ? "bg-primary/10 border-l-2 border-l-primary" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium truncate">{email.from}</span>
                    <span className="text-[10px] text-text-secondary shrink-0 ml-2">{email.timestamp}</span>
                  </div>
                  <p className="text-xs font-medium truncate">{email.subject}</p>
                  <p className="text-[10px] text-text-secondary truncate mt-0.5">{email.preview}</p>
                  {wasAnswered && (
                    <div className="mt-1">
                      {wasCorrect ? (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <XCircle className="w-3 h-3 text-red-400" />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Email Detail */}
        <GlassCard className="lg:col-span-2 flex flex-col p-0 overflow-hidden">
          <div className="p-4 border-b border-white/8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-electric/20 flex items-center justify-center">
                <Mail className="w-5 h-5 text-electric" />
              </div>
              <div>
                <p className="text-sm font-semibold">{selectedEmail.from}</p>
                <p className="text-xs text-text-secondary">{selectedEmail.fromEmail}</p>
              </div>
              <span className="text-xs text-text-secondary ml-auto">{selectedEmail.timestamp}</span>
            </div>
            <h2 className="text-lg font-semibold">{selectedEmail.subject}</h2>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            <pre className="text-sm text-text-secondary whitespace-pre-wrap font-sans leading-relaxed">
              {selectedEmail.body}
            </pre>
          </div>

          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className={`p-4 border-t ${isCorrect ? "bg-emerald-500/10 border-emerald-500/20" : "bg-red-500/10 border-red-500/20"}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                  <span className={`text-sm font-semibold ${isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                    {isCorrect ? "Correct!" : `Incorrect — This is ${selectedEmail.classification}`}
                  </span>
                </div>
                <p className="text-sm text-text-secondary mb-2">{selectedEmail.explanation}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {selectedEmail.indicators.map((ind) => (
                    <Badge key={ind} variant="secondary">{ind}</Badge>
                  ))}
                </div>
                <Button size="sm" onClick={handleNext}>Next Email</Button>
              </motion.div>
            )}
          </AnimatePresence>

          {!showExplanation && (
            <div className="p-4 border-t border-white/8 flex items-center gap-3">
              <Button variant="success" className="flex-1 gap-2" onClick={() => handleClassify("safe")}>
                <CheckCircle2 className="w-4 h-4" /> Safe
              </Button>
              <Button variant="warning" className="flex-1 gap-2" onClick={() => handleClassify("suspicious")}>
                <HelpCircle className="w-4 h-4" /> Suspicious
              </Button>
              <Button variant="destructive" className="flex-1 gap-2" onClick={() => handleClassify("malicious")}>
                <AlertCircle className="w-4 h-4" /> Malicious
              </Button>
            </div>
          )}
        </GlassCard>
      </div>

      {totalAnswered === emails.length && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <GlassCard className="text-center py-8 neon-purple">
            <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Simulation Complete!</h3>
            <p className="text-text-secondary mb-4">You scored {score}% — {correctCount} of {emails.length} correct.</p>
            <Button onClick={handleReset}>Try Again</Button>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
}
