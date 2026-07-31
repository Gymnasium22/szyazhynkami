"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageContext";
import { quizForLang, QUIZ_TOTAL } from "@/data/quiz";

interface QuizProps {
  onCompleted?: (score: number) => void;
  onOpenDiploma?: () => void;
  canOpenDiploma?: boolean;
}

export function Quiz({
  onCompleted,
  onOpenDiploma,
  canOpenDiploma,
}: QuizProps) {
  const { t, lang } = useLang();
  const questions = useMemo(() => quizForLang(lang), [lang]);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(0);

  const score = useMemo(() => {
    return questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [answers, questions]);

  const safeStep = Math.min(step, Math.max(0, questions.length - 1));
  const current = questions[safeStep];
  const allAnswered = questions.every((q) => answers[q.id] != null);

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
    setStep(0);
  };

  const title =
    score === questions.length
      ? t.quiz.perfect
      : score >= 3
        ? t.quiz.good
        : t.quiz.tryAgain;

  const submit = () => {
    const finalScore = questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setSubmitted(true);
    onCompleted?.(finalScore);
    try {
      localStorage.setItem("tayamnisy-quiz-score", String(finalScore));
    } catch {
      /* ignore */
    }
  };

  return (
    <section
      id="quiz"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-forest-200 bg-white shadow-xl"
    >
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-100/60 blur-2xl" />
      <div className="relative p-6 sm:p-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700">
              <HelpCircle className="h-3.5 w-3.5" />
              {t.quiz.badge}
            </div>
            <h2 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
              {t.quiz.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-forest-600 sm:text-base">
              {t.quiz.subtitle}
            </p>
          </div>
          {!submitted && (
            <div className="text-sm font-medium text-forest-500">
              {t.quiz.questionOf} {step + 1} / {questions.length}
            </div>
          )}
        </div>

        {!submitted ? (
          <div>
            <div className="mb-4 flex gap-1.5">
              {questions.map((q, i) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setStep(i)}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition",
                    i === safeStep
                      ? "bg-forest-700"
                      : answers[q.id] != null
                        ? "bg-emerald-400"
                        : "bg-forest-100"
                  )}
                  aria-label={`${t.quiz.questionOf} ${i + 1}`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current?.id ?? "q"}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-4"
              >
                <p className="text-lg font-semibold text-forest-900">
                  {current?.question}
                </p>
                <div className="grid gap-2">
                  {current?.options.map((opt, idx) => {
                    const selected = answers[current.id] === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((a) => ({ ...a, [current.id]: idx }))
                        }
                        className={cn(
                          "rounded-xl border px-4 py-3 text-left text-sm transition sm:text-base",
                          selected
                            ? "border-forest-700 bg-forest-50 font-medium text-forest-900 ring-2 ring-forest-500/20"
                            : "border-forest-200 bg-white text-forest-800 hover:border-forest-300 hover:bg-forest-50/50"
                        )}
                      >
                        <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-forest-100 text-xs font-bold text-forest-700">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="rounded-xl border border-forest-200 px-4 py-2 text-sm font-medium text-forest-700 disabled:opacity-40"
              >
                {t.quiz.back}
              </button>
              <div className="flex gap-2">
                {step < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setStep((s) => Math.min(questions.length - 1, s + 1))
                    }
                    className="rounded-xl bg-forest-700 px-5 py-2 text-sm font-semibold text-white"
                  >
                    {t.quiz.next}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={submit}
                    className="rounded-xl bg-gradient-to-r from-emerald-600 to-forest-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
                  >
                    {t.quiz.result}
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="rounded-2xl bg-gradient-to-br from-forest-800 to-emerald-900 p-6 text-white sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <Trophy className="h-7 w-7 text-amber-300" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-emerald-200">
                    {t.quiz.yourResult}
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold">
                    {score} / {QUIZ_TOTAL}
                  </p>
                  <p className="mt-2 text-emerald-50/90">{title}</p>
                </div>
              </div>
            </div>

            <ul className="space-y-3">
              {questions.map((q) => {
                const ok = answers[q.id] === q.correctIndex;
                return (
                  <li
                    key={q.id}
                    className={cn(
                      "rounded-xl border p-4",
                      ok
                        ? "border-emerald-200 bg-emerald-50/50"
                        : "border-red-100 bg-red-50/40"
                    )}
                  >
                    <div className="flex gap-2">
                      {ok ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                      )}
                      <div>
                        <p className="font-medium text-forest-900">
                          {q.question}
                        </p>
                        <p className="mt-1 text-sm text-forest-600">
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm font-semibold text-forest-800 hover:bg-forest-50"
              >
                <RotateCcw className="h-4 w-4" />
                {t.quiz.again}
              </button>
              {canOpenDiploma && onOpenDiploma && (
                <button
                  type="button"
                  onClick={onOpenDiploma}
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-700 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Award className="h-4 w-4" />
                  {t.diploma.open}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
