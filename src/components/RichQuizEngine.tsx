import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronLeft,
  Clock,
  Pause,
  Play,
  ListChecks
} from 'lucide-react';
import { ActiveQuizSession, Difficulty, QuizSessionResult, RichQuestion } from '../types';
import { MathText } from './MathText';

interface RichQuizEngineProps {
  session: ActiveQuizSession;
  questions: RichQuestion[];
  onUpdateSession: (session: ActiveQuizSession) => void;
  onComplete: (result: QuizSessionResult) => void;
  onSaveAndExit: () => void;
}

const DIFF_TEXT: Record<Difficulty, string> = {
  easy: 'Fácil',
  medium: 'Médio',
  hard: 'Difícil'
};

export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const RichQuizEngine: React.FC<RichQuizEngineProps> = ({
  session,
  questions,
  onUpdateSession,
  onComplete,
  onSaveAndExit
}) => {
  const [paused, setPaused] = useState(false);

  const currentQuestion = questions[session.currentIndex];
  const confirmedChoice = session.confirmedAnswers[session.currentIndex];
  const isConfirmed = confirmedChoice !== undefined;
  const isLast = session.currentIndex >= questions.length - 1;
  const isCorrectChoice = isConfirmed && currentQuestion && confirmedChoice === currentQuestion.correctAnswer;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      onUpdateSession({
        ...session,
        elapsedSeconds: session.elapsedSeconds + 1,
        updatedAt: Date.now()
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, session, onUpdateSession]);

  if (!currentQuestion) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-4">
        <p className="text-slate-600 dark:text-slate-300">Nenhuma questão encontrada para esta sessão.</p>
        <button
          onClick={onSaveAndExit}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors"
        >
          Voltar
        </button>
      </div>
    );
  }

  const handleSelectOption = (idx: number) => {
    if (isConfirmed) return;
    onUpdateSession({
      ...session,
      selectedOption: idx,
      updatedAt: Date.now()
    });
  };

  const handleConfirm = () => {
    if (isConfirmed || session.selectedOption === null) return;
    onUpdateSession({
      ...session,
      confirmedAnswers: {
        ...session.confirmedAnswers,
        [session.currentIndex]: session.selectedOption
      },
      updatedAt: Date.now()
    });
  };

  const handleNext = () => {
    if (!isConfirmed) return;
    if (!isLast) {
      onUpdateSession({
        ...session,
        currentIndex: session.currentIndex + 1,
        selectedOption: null,
        updatedAt: Date.now()
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Build final result
    let correctCount = 0;
    const topicStats = new Map<string, { topicId: string; topicTitle: string; moduleId: string; correct: number; total: number }>();
    const wrongItems: QuizSessionResult['wrongItems'] = [];

    questions.forEach((q, idx) => {
      const chosen = session.confirmedAnswers[idx];
      const ok = chosen === q.correctAnswer;
      if (ok) correctCount++;

      const prev = topicStats.get(q.topicId) || {
        topicId: q.topicId,
        topicTitle: q.topicTitle,
        moduleId: q.moduleId,
        correct: 0,
        total: 0
      };
      prev.total += 1;
      if (ok) prev.correct += 1;
      topicStats.set(q.topicId, prev);

      if (!ok) {
        wrongItems.push({
          questionId: q.id,
          topicTitle: q.topicTitle,
          text: q.text,
          selectedOption: chosen !== undefined ? q.options[chosen] : 'Não respondida',
          correctOption: q.options[q.correctAnswer],
          explanation: q.explanation,
          calculationSteps: q.calculationSteps
        });
      }
    });

    const total = questions.length;
    const wrongCount = total - correctCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const weakTopics = [...topicStats.values()]
      .map((st) => ({
        ...st,
        accuracy: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0
      }))
      .filter((st) => st.accuracy < 100)
      .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);

    onComplete({
      id: `res-${Date.now()}`,
      subject: session.subject,
      scopeLabel: session.scopeLabel,
      moduleId: session.moduleId,
      topicId: session.topicId,
      difficultyFilter: session.difficultyFilter,
      mode: session.mode,
      totalQuestions: total,
      correctCount,
      wrongCount,
      accuracy,
      elapsedSeconds: session.elapsedSeconds,
      timestamp: Date.now(),
      weakTopics,
      wrongItems
    });
  };

  const progressPct = ((session.currentIndex + (isConfirmed ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top progress & timer strip */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-semibold">
            <span className="tabular-nums text-slate-900 dark:text-white">
              Questão {session.currentIndex + 1} de {questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[200px] sm:max-w-xs">{session.scopeLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 font-mono tabular-nums text-slate-700 dark:text-slate-200 font-semibold">
              <Clock size={16} className="text-blue-600 dark:text-blue-400" />
              {formatDuration(session.elapsedSeconds)}
            </span>
            <button
              onClick={() => setPaused((p) => !p)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={paused ? 'Retomar cronômetro' : 'Pausar cronômetro'}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${Math.min(100, progressPct)}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{currentQuestion.topicTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{DIFF_TEXT[currentQuestion.difficulty]}</span>
          <span aria-hidden="true">·</span>
          <span>Padrão {currentQuestion.examStyle}</span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
          <MathText text={currentQuestion.text} />
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = isConfirmed ? confirmedChoice === idx : session.selectedOption === idx;
            const isRight = idx === currentQuestion.correctAnswer;

            let cls =
              'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/60 dark:hover:bg-blue-950/30';

            if (isConfirmed) {
              if (isRight) {
                cls = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200';
              } else if (isSelected && !isRight) {
                cls = 'bg-red-50 dark:bg-red-950/30 border-red-500 text-red-900 dark:text-red-200';
              } else {
                cls = 'bg-slate-50 dark:bg-slate-800/20 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-500 opacity-65';
              }
            } else if (isSelected) {
              cls = 'bg-blue-50 dark:bg-blue-950/40 border-blue-600 text-blue-900 dark:text-blue-100';
            }

            return (
              <button
                key={idx}
                disabled={isConfirmed}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[52px] p-4 rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-3 ${cls}`}
              >
                <span className="flex items-center gap-3.5">
                  <span
                    className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-sm font-bold ${
                      isConfirmed && isRight
                        ? 'bg-emerald-600 text-white'
                        : isConfirmed && isSelected && !isRight
                          ? 'bg-red-600 text-white'
                          : isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">
                    <MathText text={option} />
                  </span>
                </span>
                {isConfirmed && isRight && <CheckCircle2 size={22} className="text-emerald-600 dark:text-emerald-400 shrink-0" />}
                {isConfirmed && isSelected && !isRight && <XCircle size={22} className="text-red-600 dark:text-red-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Confirm button before grading */}
        {!isConfirmed && (
          <button
            onClick={handleConfirm}
            disabled={session.selectedOption === null}
            className="w-full min-h-[52px] py-3.5 px-6 rounded-2xl bg-blue-600 text-white font-bold tracking-wide hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <ListChecks size={20} />
            CONFIRMAR RESPOSTA
          </button>
        )}

        {/* Immediate feedback & calculation steps */}
        {isConfirmed && (
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 space-y-4">
            <div className="flex items-center gap-2 font-bold text-base">
              {isCorrectChoice ? (
                <>
                  <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-300">Resposta correta!</span>
                </>
              ) : (
                <>
                  <XCircle size={20} className="text-red-600 dark:text-red-400" />
                  <span className="text-red-700 dark:text-red-300">
                    Resposta incorreta · Gabarito: {String.fromCharCode(65 + currentQuestion.correctAnswer)}
                  </span>
                </>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Explicação</p>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <MathText text={currentQuestion.explanation} />
              </p>
            </div>

            {currentQuestion.calculationSteps && currentQuestion.calculationSteps.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Passo a passo dos cálculos</p>
                <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {currentQuestion.calculationSteps.map((step, i) => (
                    <li key={i} className="flex items-baseline gap-2.5">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tabular-nums">{i + 1}.</span>
                      <MathText text={step} />
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <button
              onClick={handleNext}
              className="w-full min-h-[52px] py-3.5 px-6 rounded-2xl bg-slate-900 dark:bg-blue-600 text-white font-bold tracking-wide hover:bg-slate-800 dark:hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              {isLast ? 'VER DESEMPENHO FINAL' : 'PRÓXIMA QUESTÃO'}
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Bottom back control */}
      <div className="pt-4 flex justify-center">
        <button
          onClick={onSaveAndExit}
          className="min-h-[44px] px-6 py-2.5 rounded-xl flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-bold transition-colors"
        >
          <ChevronLeft size={20} />
          Salvar e voltar
        </button>
      </div>
    </div>
  );
};
