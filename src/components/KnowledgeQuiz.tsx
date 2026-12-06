import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/cosmologyData';

const STORAGE_KEY = 'kala_chakra_quiz_state_v1';

interface SavedQuizState {
  currentIndex: number;
  answers: Record<number, number>;
  completed: boolean;
  bestScore: number;
}

export function KnowledgeQuiz() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [completed, setCompleted] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number>(0);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Hydrate progress from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: SavedQuizState = JSON.parse(raw);
        if (typeof parsed.currentIndex === 'number') {
          setCurrentIndex(
            Math.min(Math.max(0, parsed.currentIndex), QUIZ_QUESTIONS.length - 1)
          );
        }
        if (parsed.answers && typeof parsed.answers === 'object') {
          setAnswers(parsed.answers);
        }
        if (typeof parsed.completed === 'boolean') {
          setCompleted(parsed.completed);
        }
        if (typeof parsed.bestScore === 'number') {
          setBestScore(parsed.bestScore);
        }
      }
    } catch {
      // Ignore storage read errors safely
    }
    setHydrated(true);
  }, []);

  // Persist progress to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedQuizState = {
        currentIndex,
        answers,
        completed,
        bestScore,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors safely
    }
  }, [currentIndex, answers, completed, bestScore, hydrated]);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex] ?? QUIZ_QUESTIONS[0];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = typeof selectedOption === 'number';

  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const answeredCount = Object.keys(answers).length;
  const progressPercent = (answeredCount / QUIZ_QUESTIONS.length) * 100;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    const updatedAnswers = { ...answers, [currentQuestion.id]: optionIndex };
    setAnswers(updatedAnswers);

    const updatedScore = QUIZ_QUESTIONS.reduce(
      (acc, q) => acc + (updatedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    if (updatedScore > bestScore) {
      setBestScore(updatedScore);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setAnswers({});
    setCompleted(false);
  };

  const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  return (
    <section id="quiz" className="relative z-10 py-20 lg:py-28 border-b border-amber-200/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
              06. Interactive Knowledge Check
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white" style={{ textWrap: 'balance' }}>
              Hindu Cosmology Knowledge Quiz
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono-num text-slate-300">
            <span>
              Score: <strong className="text-amber-300">{score}</strong> / {QUIZ_QUESTIONS.length}
            </span>
            {bestScore > 0 && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>
                  Personal Best: <strong className="text-white">{bestScore}</strong>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              {completed
                ? 'Assessment Complete'
                : `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`}
            </span>
            <span className="font-mono-num">{answeredCount} / {QUIZ_QUESTIONS.length} answered</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-300"
              style={{ width: `${completed ? 100 : progressPercent}%` }}
            />
          </div>
        </div>

        {!completed ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/95 p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-medium text-amber-300">
                {currentQuestion.topic} · {currentQuestion.sourceReference}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Multiple Choice Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isChosen = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let borderStyle = 'border-slate-800 bg-[#070B1D] hover:border-amber-300/40';
                let labelColor = 'text-slate-200';
                if (hasAnsweredCurrent) {
                  if (isCorrect) {
                    borderStyle = 'border-emerald-400/70 bg-emerald-500/10';
                    labelColor = 'text-emerald-200';
                  } else if (isChosen && !isCorrect) {
                    borderStyle = 'border-rose-400/70 bg-rose-500/10';
                    labelColor = 'text-rose-200';
                  } else {
                    borderStyle = 'border-slate-800/60 bg-[#070B1D]/60 opacity-65';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${borderStyle} ${
                      hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono-num text-xs font-semibold text-amber-300 mt-0.5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className={`text-sm sm:text-base ${labelColor}`}>{option}</span>
                    </div>

                    {hasAnsweredCurrent && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 shrink-0">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Correct</span>
                      </span>
                    )}
                    {hasAnsweredCurrent && isChosen && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300 shrink-0">
                        <XCircle className="h-4 w-4" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Explanation */}
            {hasAnsweredCurrent && (
              <div className="rounded-xl border border-amber-200/20 bg-[#070B1D] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    }`}
                  >
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Accurate Understanding'
                      : 'Cosmological Clarification'}
                  </span>
                  <span className="text-xs text-slate-400">
                    Ref: {currentQuestion.sourceReference}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {currentQuestion.explanation}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restart Quiz</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
                  >
                    <span>
                      {currentIndex < QUIZ_QUESTIONS.length - 1
                        ? 'Next Question'
                        : 'View Final Results'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Final Results Page */
          <div className="rounded-2xl border border-amber-300/35 bg-[#0B1026]/95 p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-slate-800 pb-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <Award className="h-4 w-4" />
                  <span>Cosmic Time Exploration Summary</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  You Scored {score} out of {QUIZ_QUESTIONS.length} ({percentage}%)
                </h3>
                <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                  {percentage >= 80
                    ? 'Remarkable mastery of Puranic Yuga proportions, Kalpa architecture, and the philosophical symbolism of the Trimurti.'
                    : percentage >= 50
                      ? 'Strong foundation in Hindu cosmological scales. Review the questions below to sharpen the finer astronomical ratios.'
                      : 'A promising beginning on your Kala Chakra journey. Revisit the Cosmic Explorer and try again.'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Retake Quiz</span>
              </button>
            </div>

            {/* Question Review List */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Answer Review
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {QUIZ_QUESTIONS.map((q) => {
                  const chosen = answers[q.id];
                  const correct = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 text-left ${
                        correct
                          ? 'border-emerald-400/35 bg-emerald-500/[0.05]'
                          : 'border-rose-400/35 bg-rose-500/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-semibold text-slate-300">
                          Q{q.id} · {q.topic}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            correct ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {correct ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Correct</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5" />
                              <span>Missed</span>
                            </>
                          )}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-white font-medium mb-1.5">
                        {q.question}
                      </p>
                      <p className="text-xs text-slate-300">
                        Correct answer: <strong className="text-amber-200">{q.options[q.correctIndex]}</strong>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
