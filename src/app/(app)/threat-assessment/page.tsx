"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, ChevronLeft, CheckCircle2, XCircle,
  ClipboardCheck, RotateCcw, Trophy,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { assessmentQuestions as fullQuestionPool } from "@/lib/data/assessment";
import { useAuth } from "@/contexts/auth-context";
import type { AssessmentQuestion } from "@/types";

function shuffleQuestions<T>(questions: T[]) {
  return [...questions].sort(() => Math.random() - 0.5);
}

function buildAssessmentSet(): AssessmentQuestion[] {
  return shuffleQuestions(fullQuestionPool).slice(0, 20);
}

export default function ThreatAssessmentPage() {
  const router = useRouter();
  const { completeAssessment } = useAuth();
  const [questionSet, setQuestionSet] = useState<AssessmentQuestion[]>(() => buildAssessmentSet());
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);

  const sections = useMemo(
    () => [...new Set(questionSet.map((q) => q.section))],
    [questionSet]
  );

  const question = questionSet[currentQ];
  const progress = ((currentQ + 1) / questionSet.length) * 100;
  const selectedAnswer = question ? answers[question.id] : undefined;

  const results = useMemo(() => {
    if (!finished) return null;
    const correct = questionSet.filter(
      (q) => answers[q.id] && q.options.find((o) => o.id === answers[q.id])?.correct
    ).length;
    const score = Math.round((correct / questionSet.length) * 100);
    const sectionScores = sections.map((section) => {
      const sectionQs = questionSet.filter((q) => q.section === section);
      const sectionCorrect = sectionQs.filter(
        (q) => answers[q.id] && q.options.find((o) => o.id === answers[q.id])?.correct
      ).length;
      return { section, score: Math.round((sectionCorrect / sectionQs.length) * 100) };
    });
    return { correct, score, sectionScores };
  }, [finished, answers, questionSet, sections]);

  useEffect(() => {
    if (finished && results) {
      completeAssessment(results.score, results.sectionScores);
    }
  }, [finished, results, completeAssessment]);

  function handleSelect(optionId: string) {
    if (!question) return;
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }));
    setShowResult(true);
  }

  function handleNext() {
    setShowResult(false);
    if (currentQ < questionSet.length - 1) {
      setCurrentQ((q) => q + 1);
    } else {
      setFinished(true);
    }
  }

  function handlePrev() {
    if (currentQ > 0) {
      const previousIndex = currentQ - 1;
      setCurrentQ(previousIndex);
      setShowResult(Boolean(answers[questionSet[previousIndex].id]));
    }
  }

  function handleReset() {
    setQuestionSet(buildAssessmentSet());
    setCurrentQ(0);
    setAnswers({});
    setShowResult(false);
    setFinished(false);
  }

  const isCorrect = selectedAnswer
    ? question?.options.find((o) => o.id === selectedAnswer)?.correct
    : null;

  if (!question) {
    return null;
  }

  if (finished && results) {
    return (
      <div>
        <PageHeader title="Assessment Complete" description="Your security readiness results." />
        <GlassCard className="text-center py-12 neon-purple max-w-2xl mx-auto">
          <Trophy className="w-16 h-16 text-primary mx-auto mb-6" />
          <p className="text-5xl font-bold gradient-text mb-2">{results.score}%</p>
          <p className="text-text-secondary mb-6">
            {results.correct} of {questionSet.length} correct
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 text-left">
            {results.sectionScores.map((s) => (
              <div key={s.section} className="p-3 rounded-lg bg-white/3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{s.section}</span>
                  <span className="text-sm font-bold" style={{
                    color: s.score >= 80 ? "#10B981" : s.score >= 60 ? "#F59E0B" : "#EF4444"
                  }}>{s.score}%</span>
                </div>
                <Progress value={s.score} />
              </div>
            ))}
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={handleReset} variant="secondary" className="gap-2">
              <RotateCcw className="w-4 h-4" /> Retake
            </Button>
            <Button onClick={() => router.push("/certification")}>View Certificate</Button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Threat Assessment"
        description="20-question adaptive security readiness test."
      >
        <Badge variant="secondary">Question {currentQ + 1}/{assessmentQuestions.length}</Badge>
      </PageHeader>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-text-secondary">{question.section}</span>
          <span className="text-xs text-text-secondary">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
        <div className="flex gap-1 mt-2">
          {sections.map((section) => (
            <div
              key={section}
              className={`h-1 flex-1 rounded-full ${
                question.section === section ? "bg-primary" : "bg-white/5"
              }`}
            />
          ))}
        </div>
      </div>

      <GlassCard className="max-w-3xl mx-auto neon-purple">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardCheck className="w-5 h-5 text-primary" />
          <Badge variant="default">{question.section}</Badge>
        </div>

        <h2 className="text-lg font-semibold mb-6">{question.question}</h2>

        <div className="space-y-3">
          {question.options.map((option) => {
            let style = "bg-white/3 border-white/8 hover:bg-white/5";
            if (showResult && selectedAnswer) {
              if (option.correct) style = "bg-emerald-500/10 border-emerald-500/30";
              else if (option.id === selectedAnswer) style = "bg-red-500/10 border-red-500/30";
            } else if (option.id === selectedAnswer) {
              style = "bg-primary/10 border-primary/30";
            }

            return (
              <button
                key={option.id}
                onClick={() => !showResult && handleSelect(option.id)}
                disabled={showResult}
                className={`w-full p-4 rounded-lg border text-left text-sm transition-all ${style}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold shrink-0">
                    {option.id.toUpperCase()}
                  </span>
                  <span>{option.text}</span>
                  {showResult && option.correct && <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto" />}
                  {showResult && option.id === selectedAnswer && !option.correct && <XCircle className="w-4 h-4 text-red-400 ml-auto" />}
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 p-4 rounded-lg border ${
                isCorrect ? "bg-emerald-500/10 border-emerald-500/20" : "bg-amber-500/10 border-amber-500/20"
              }`}
            >
              <p className="text-sm text-text-secondary">{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-6">
          <Button variant="ghost" size="sm" onClick={handlePrev} disabled={currentQ === 0} className="gap-2">
            <ChevronLeft className="w-4 h-4" /> Previous
          </Button>
          {showResult && (
            <Button size="sm" onClick={handleNext} className="gap-2">
              {currentQ < assessmentQuestions.length - 1 ? "Next" : "Finish"}
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
