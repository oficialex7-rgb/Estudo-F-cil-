import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Trophy,
  Clock,
  TrendingUp,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  RotateCcw,
  Trash2,
  BookOpen
} from 'lucide-react';
import { QuizSessionResult } from '../types';
import { EnhancedSubject } from '../data';
import { MathText } from './MathText';
import { formatDuration } from './RichQuizEngine';

interface SessionResultViewProps {
  result: QuizSessionResult;
  onRetry: () => void;
  onReviewTopic: (moduleId: string, topicId: string) => void;
  onBackToHub: () => void;
}

export const SessionResultView: React.FC<SessionResultViewProps> = ({
  result,
  onRetry,
  onReviewTopic,
  onBackToHub
}) => {
  const [expandedWrong, setExpandedWrong] = useState<string | null>(null);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-sm">
        <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <Trophy size={40} />
        </div>
        <div className="space-y-1">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Exercícios concluídos
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {result.subject} · {result.scopeLabel}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
              {result.accuracy}%
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Aproveitamento</p>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30">
            <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
              {result.correctCount}
            </p>
            <p className="text-xs text-emerald-700/80 dark:text-emerald-400 mt-1">Acertos</p>
          </div>
          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/30">
            <p className="text-2xl font-extrabold text-red-700 dark:text-red-300 tabular-nums">
              {result.wrongCount}
            </p>
            <p className="text-xs text-red-700/80 dark:text-red-400 mt-1">Erros</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
              {formatDuration(result.elapsedSeconds)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tempo total</p>
          </div>
        </div>

        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-500"
            style={{ width: `${result.accuracy}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {result.totalQuestions} questões respondidas · {result.correctCount} corretas · {result.wrongCount} incorretas
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
          <button
            onClick={onRetry}
            className="min-h-[48px] px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} />
            Praticar novamente
          </button>
          <button
            onClick={onBackToHub}
            className="min-h-[48px] px-6 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Ver módulos
          </button>
        </div>
      </div>

      {/* Weak topics */}
      {result.weakTopics.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-500" />
            Temas para reforçar
          </h4>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {result.weakTopics.map((wt) => (
              <div key={wt.topicId} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{wt.topicTitle}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {wt.correct}/{wt.total} acertos · {wt.accuracy}%
                  </p>
                </div>
                <button
                  onClick={() => onReviewTopic(wt.moduleId, wt.topicId)}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors flex items-center gap-1.5"
                >
                  <BookOpen size={14} />
                  Revisar tema
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Expandable wrong items review */}
      {result.wrongItems.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            Revisão das questões erradas ({result.wrongItems.length})
          </h4>
          <div className="space-y-3">
            {result.wrongItems.map((item) => {
              const open = expandedWrong === item.questionId;
              return (
                <div
                  key={item.questionId}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedWrong(open ? null : item.questionId)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.topicTitle}</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        <MathText text={item.text} />
                      </p>
                    </div>
                    {open ? (
                      <ChevronUp size={18} className="text-slate-400 shrink-0 mt-1" />
                    ) : (
                      <ChevronDown size={18} className="text-slate-400 shrink-0 mt-1" />
                    )}
                  </button>
                  {open && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 space-y-3 text-sm">
                      <p className="flex items-start gap-2 text-red-700 dark:text-red-300">
                        <XCircle size={16} className="shrink-0 mt-0.5" />
                        <span>
                          Sua resposta: <MathText text={item.selectedOption} />
                        </span>
                      </p>
                      <p className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                        <span>
                          Correta: <MathText text={item.correctOption} />
                        </span>
                      </p>
                      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        <MathText text={item.explanation} />
                      </p>
                      {item.calculationSteps && item.calculationSteps.length > 0 && (
                        <ol className="space-y-1 text-slate-700 dark:text-slate-200 pt-2 border-t border-slate-200 dark:border-slate-700">
                          {item.calculationSteps.map((s, idx) => (
                            <li key={idx} className="flex items-baseline gap-2">
                              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tabular-nums">{idx + 1}.</span>
                              <MathText text={s} />
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="flex justify-center pt-2">
        <button
          onClick={onBackToHub}
          className="min-h-[44px] px-6 py-2.5 rounded-xl flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-bold transition-colors"
        >
          <ChevronLeft size={20} />
          Voltar para {result.subject}
        </button>
      </div>
    </div>
  );
};

interface PerformanceHistoryViewProps {
  subject: EnhancedSubject;
  history: QuizSessionResult[];
  onClearHistory: (subject: EnhancedSubject) => void;
  onReviewTopic: (moduleId: string, topicId: string) => void;
}

export const PerformanceHistoryView: React.FC<PerformanceHistoryViewProps> = ({
  subject,
  history,
  onClearHistory,
  onReviewTopic
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  const subjectHistory = useMemo(
    () => history.filter((h) => h.subject === subject),
    [history, subject]
  );

  const stats = useMemo(() => {
    const totalQ = subjectHistory.reduce((acc, r) => acc + r.totalQuestions, 0);
    const totalC = subjectHistory.reduce((acc, r) => acc + r.correctCount, 0);
    const totalSec = subjectHistory.reduce((acc, r) => acc + r.elapsedSeconds, 0);
    const avg = totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 0;
    return { totalQ, totalC, totalSec, avg, sessions: subjectHistory.length };
  }, [subjectHistory]);

  const hardestTopics = useMemo(() => {
    const map = new Map<string, { topicId: string; topicTitle: string; moduleId: string; correct: number; total: number }>();
    subjectHistory.forEach((sess) => {
      sess.weakTopics.forEach((wt) => {
        const prev = map.get(wt.topicId) || {
          topicId: wt.topicId,
          topicTitle: wt.topicTitle,
          moduleId: wt.moduleId,
          correct: 0,
          total: 0
        };
        prev.correct += wt.correct;
        prev.total += wt.total;
        map.set(wt.topicId, prev);
      });
    });
    return [...map.values()]
      .map((item) => ({
        ...item,
        accuracy: item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0
      }))
      .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
      .slice(0, 6);
  }, [subjectHistory]);

  if (subjectHistory.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
        <TrendingUp size={36} className="mx-auto text-slate-300 dark:text-slate-700" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Nenhum histórico em {subject} ainda
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Conclua exercícios ou um simulado para acompanhar sua evolução, acertos e temas que precisam de reforço.
        </p>
      </div>
    );
  }

  const chartSeries = [...subjectHistory].slice(0, 12).reverse();
  const cw = 460;
  const ch = 150;
  const cpad = 24;
  const polyline = chartSeries
    .map((pt, i) => {
      const x = chartSeries.length === 1 ? cw / 2 : cpad + (i / (chartSeries.length - 1)) * (cw - cpad * 2);
      const y = ch - cpad - (pt.accuracy / 100) * (ch - cpad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Aproveitamento geral</p>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums mt-1">{stats.avg}%</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Questões resolvidas</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">{stats.totalQ}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Sessões concluídas</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">{stats.sessions}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tempo estudado</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
            {formatDuration(stats.totalSec)}
          </p>
        </div>
      </div>

      {/* Evolution chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp size={18} className="text-blue-600 dark:text-blue-400" />
            Evolução de aproveitamento
          </h4>
          <span className="text-xs text-slate-500 dark:text-slate-400">Últimas {chartSeries.length} sessões</span>
        </div>
        <svg viewBox={`0 0 ${cw} ${ch}`} className="w-full h-auto">
          {[0, 50, 100].map((v) => {
            const y = ch - cpad - (v / 100) * (ch - cpad * 2);
            return (
              <g key={v}>
                <line x1={cpad} y1={y} x2={cw - cpad} y2={y} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                <text x={2} y={y + 3} className="fill-slate-400 text-[9px] font-mono">{v}%</text>
              </g>
            );
          })}
          {chartSeries.length > 1 && (
            <polyline points={polyline} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          )}
          {chartSeries.map((pt, i) => {
            const x = chartSeries.length === 1 ? cw / 2 : cpad + (i / (chartSeries.length - 1)) * (cw - cpad * 2);
            const y = ch - cpad - (pt.accuracy / 100) * (ch - cpad * 2);
            return <circle key={pt.id} cx={x} cy={y} r="4" fill="#2563eb" />;
          })}
        </svg>
      </div>

      {/* Hardest topics */}
      {hardestTopics.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-500" />
            Temas com maior dificuldade
          </h4>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {hardestTopics.map((item) => (
              <div key={item.topicId} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.topicTitle}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {item.correct}/{item.total} acertos · {item.accuracy}%
                  </p>
                </div>
                <button
                  onClick={() => onReviewTopic(item.moduleId, item.topicId)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors"
                >
                  Revisar tema
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent sessions */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-bold text-slate-900 dark:text-white">Sessões recentes</h4>
          {!confirmClear ? (
            <button
              onClick={() => setConfirmClear(true)}
              className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
            >
              <Trash2 size={14} />
              Limpar histórico
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Confirmar?</span>
              <button
                onClick={() => {
                  onClearHistory(subject);
                  setConfirmClear(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold"
              >
                Apagar
              </button>
              <button
                onClick={() => setConfirmClear(false)}
                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {subjectHistory.slice(0, 15).map((r) => (
            <div key={r.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="min-w-0">
                <p className="font-semibold text-slate-900 dark:text-white truncate">{r.scopeLabel}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {new Date(r.timestamp).toLocaleDateString('pt-BR')} · <Clock size={11} className="inline mr-0.5 -mt-0.5" />
                  {formatDuration(r.elapsedSeconds)}
                </p>
              </div>
              <div className="text-right tabular-nums">
                <p className="font-extrabold text-slate-900 dark:text-white">{r.accuracy}%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {r.correctCount}/{r.totalQuestions} acertos
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
