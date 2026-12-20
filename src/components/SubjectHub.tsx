import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Zap,
  BrainCircuit,
  Target,
  Sparkles,
  Sun,
  Activity,
  Eye,
  Cpu,
  BookOpen,
  FunctionSquare,
  ListChecks,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
  Play,
  Loader2,
  TrendingUp,
  Layers
} from 'lucide-react';
import {
  ActiveQuizSession,
  Difficulty,
  HubTab,
  LearningModule,
  LearningTopic,
  QuizSessionResult,
  RichQuestion,
  StudyMode
} from '../types';
import { EnhancedSubject, getModulesForSubject, getQuestionsForSubject } from '../data';
import { MathBlock, MathText } from './MathText';
import { InteractiveDiagram } from './InteractiveDiagrams';
import { RichQuizEngine } from './RichQuizEngine';
import { PerformanceHistoryView, SessionResultView } from './PerformancePanel';

interface SubjectHubProps {
  subject: EnhancedSubject;
  studiedTopics: string[];
  onToggleStudied: (topicId: string) => void;
  activeSession: ActiveQuizSession | null;
  onSaveSession: (session: ActiveQuizSession | null) => void;
  perfHistory: QuizSessionResult[];
  onRecordResult: (result: QuizSessionResult) => void;
  onClearSubjectHistory: (subject: EnhancedSubject) => void;
  extraQuestions: RichQuestion[];
  onGenerateAIQuestions?: () => void;
  isGeneratingAI?: boolean;
  aiGenError?: string | null;
  onBackToDashboard: () => void;
}

type HubSection = 'modules' | 'practice' | 'performance';

const MODULE_ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Calculator,
  Zap,
  BrainCircuit,
  Target,
  Sparkles,
  Sun,
  Activity,
  Eye,
  Cpu
};

const DIFF_LABEL: Record<Difficulty | 'all', string> = {
  all: 'Todos os níveis',
  easy: 'Fácil',
  medium: 'Médio',
  hard: 'Difícil'
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const SubjectHub: React.FC<SubjectHubProps> = ({
  subject,
  studiedTopics,
  onToggleStudied,
  activeSession,
  onSaveSession,
  perfHistory,
  onRecordResult,
  onClearSubjectHistory,
  extraQuestions,
  onGenerateAIQuestions,
  isGeneratingAI = false,
  aiGenError = null,
  onBackToDashboard
}) => {
  const modules = useMemo(() => getModulesForSubject(subject), [subject]);
  const allQuestions = useMemo(
    () => [...getQuestionsForSubject(subject), ...extraQuestions],
    [subject, extraQuestions]
  );
  const allTopics = useMemo(() => modules.flatMap((m) => m.topics), [modules]);

  const [section, setSection] = useState<HubSection>('modules');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [topicTab, setTopicTab] = useState<HubTab>('learn');

  const [practiceScope, setPracticeScope] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [studyMode, setStudyMode] = useState<StudyMode>('10');

  const [quizSession, setQuizSession] = useState<ActiveQuizSession | null>(null);
  const [latestResult, setLatestResult] = useState<QuizSessionResult | null>(null);

  const selectedModule: LearningModule | undefined = modules.find((m) => m.id === selectedModuleId);
  const selectedTopic: LearningTopic | undefined = selectedModule?.topics.find((t) => t.id === selectedTopicId);

  const studiedCount = allTopics.filter((t) => studiedTopics.includes(t.id)).length;
  const overallProgress = allTopics.length > 0 ? Math.round((studiedCount / allTopics.length) * 100) : 0;

  const canResume = activeSession && activeSession.subject === subject && !quizSession && !latestResult;

  const quizQuestions = useMemo(() => {
    if (!quizSession) return [];
    const lookup = new Map(allQuestions.map((q) => [q.id, q]));
    return quizSession.questionIds.map((id) => lookup.get(id)).filter(Boolean) as RichQuestion[];
  }, [quizSession, allQuestions]);

  const launchQuiz = (opts: {
    scopeLabel: string;
    moduleId?: string;
    topicId?: string;
    difficulty: Difficulty | 'all';
    mode: StudyMode;
  }) => {
    let pool = allQuestions;
    if (opts.topicId) {
      pool = pool.filter((q) => q.topicId === opts.topicId);
    } else if (opts.moduleId) {
      pool = pool.filter((q) => q.moduleId === opts.moduleId);
    }
    if (opts.difficulty !== 'all') {
      const filtered = pool.filter((q) => q.difficulty === opts.difficulty);
      if (filtered.length > 0) pool = filtered;
    }

    const randomized = shuffle(pool);
    const limit = opts.mode === 'full' ? randomized.length : Math.min(parseInt(opts.mode, 10), randomized.length);
    const chosen = randomized.slice(0, limit);

    if (chosen.length === 0) return;

    const newSession: ActiveQuizSession = {
      subject,
      scopeLabel: opts.scopeLabel,
      moduleId: opts.moduleId,
      topicId: opts.topicId,
      difficultyFilter: opts.difficulty,
      mode: opts.mode,
      questionIds: chosen.map((q) => q.id),
      currentIndex: 0,
      selectedOption: null,
      confirmedAnswers: {},
      elapsedSeconds: 0,
      updatedAt: Date.now()
    };

    setLatestResult(null);
    setQuizSession(newSession);
    onSaveSession(newSession);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuizSession = (updated: ActiveQuizSession) => {
    setQuizSession(updated);
    onSaveSession(updated);
  };

  const handleCompleteQuiz = (result: QuizSessionResult) => {
    setQuizSession(null);
    onSaveSession(null);
    onRecordResult(result);
    setLatestResult(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeActive = () => {
    if (!activeSession || activeSession.subject !== subject) return;
    setLatestResult(null);
    setQuizSession(activeSession);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewTopic = (moduleId: string, topicId: string) => {
    setLatestResult(null);
    setQuizSession(null);
    setSection('modules');
    setSelectedModuleId(moduleId);
    setSelectedTopicId(topicId);
    setTopicTab('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Active quiz view
  if (quizSession) {
    return (
      <RichQuizEngine
        session={quizSession}
        questions={quizQuestions}
        onUpdateSession={handleUpdateQuizSession}
        onComplete={handleCompleteQuiz}
        onSaveAndExit={() => {
          setQuizSession(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  // Final result view
  if (latestResult) {
    return (
      <SessionResultView
        result={latestResult}
        onRetry={() =>
          launchQuiz({
            scopeLabel: latestResult.scopeLabel,
            moduleId: latestResult.moduleId,
            topicId: latestResult.topicId,
            difficulty: latestResult.difficultyFilter,
            mode: latestResult.mode
          })
        }
        onReviewTopic={handleReviewTopic}
        onBackToHub={() => {
          setLatestResult(null);
          setSection('modules');
        }}
      />
    );
  }

  // Topic reader (4 tabs)
  if (section === 'modules' && selectedModule && selectedTopic) {
    const isStudied = studiedTopics.includes(selectedTopic.id);
    const topicQuestions = allQuestions.filter((q) => q.topicId === selectedTopic.id);

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {subject} · {selectedModule.title}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {selectedTopic.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{selectedTopic.shortDesc}</p>
          </div>

          <button
            onClick={() => onToggleStudied(selectedTopic.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-bold transition-colors flex items-center gap-2 shrink-0 ${
              isStudied
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
            }`}
          >
            <CheckCircle2 size={18} />
            {isStudied ? 'Tema concluído' : 'Marcar como estudado'}
          </button>
        </div>

        {/* 4-option segmented switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          {[
            { id: 'learn' as HubTab, label: 'Aprender', icon: BookOpen },
            { id: 'formulas' as HubTab, label: 'Fórmulas', icon: FunctionSquare },
            { id: 'examples' as HubTab, label: 'Exemplos', icon: Layers },
            { id: 'questions' as HubTab, label: `Questões (${topicQuestions.length})`, icon: ListChecks }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = topicTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setTopicTab(tab.id)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <TabIcon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        {topicTab === 'learn' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                <MathText text={selectedTopic.learn.summary} />
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pontos essenciais</h4>
                <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  {selectedTopic.learn.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">•</span>
                      <MathText text={pt} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">No cotidiano</h4>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {selectedTopic.learn.dailyExamples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">→</span>
                      <MathText text={ex} />
                    </li>
                  ))}
                </ul>
              </div>

              {selectedTopic.learn.tip && (
                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 text-sm text-blue-900 dark:text-blue-200">
                  <strong className="font-bold">Dica de prova: </strong>
                  <MathText text={selectedTopic.learn.tip} />
                </div>
              )}
            </div>

            {selectedTopic.diagramType && <InteractiveDiagram type={selectedTopic.diagramType} />}
          </div>
        )}

        {topicTab === 'formulas' && (
          <div className="space-y-4">
            {selectedTopic.formulas.map((f, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4"
              >
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{f.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    <MathText text={f.description} />
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <MathBlock latex={f.latex} className="text-lg sm:text-xl" />
                </div>
                {f.variables.length > 0 && (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {f.variables.map((v, vi) => (
                      <div key={vi} className="py-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-blue-600 dark:text-blue-400 min-w-[44px]">
                            <MathText text={`$${v.symbol}$`} />
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">
                            <MathText text={v.meaning} />
                          </span>
                        </div>
                        {v.unit && (
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            Unidade: {v.unit}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {topicTab === 'examples' && (
          <div className="space-y-4">
            {selectedTopic.examples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{ex.title}</h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{DIFF_LABEL[ex.difficulty]}</span>
                </div>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  <MathText text={ex.problem} />
                </p>
                <ol className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {ex.steps.map((step, si) => (
                    <li key={si} className="space-y-1.5">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {si + 1}. {step.label}
                      </p>
                      {step.explanation && (
                        <p className="text-sm text-slate-600 dark:text-slate-300 pl-4">
                          <MathText text={step.explanation} />
                        </p>
                      )}
                      {step.math && (
                        <div className="pl-4 py-2 pr-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                          <MathBlock latex={step.math} />
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-sm font-bold text-emerald-800 dark:text-emerald-200">
                  Resposta final: <MathText text={ex.answer} />
                </div>
              </div>
            ))}
          </div>
        )}

        {topicTab === 'questions' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 text-center">
            <ListChecks size={36} className="mx-auto text-blue-600 dark:text-blue-400" />
            <div className="space-y-1">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                Praticar {selectedTopic.title}
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                {topicQuestions.length} questões disponíveis neste tema · correção imediata e passo a passo
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficultyFilter(diff)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    difficultyFilter === diff
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {DIFF_LABEL[diff]}
                </button>
              ))}
            </div>
            <button
              onClick={() =>
                launchQuiz({
                  scopeLabel: selectedTopic.title,
                  moduleId: selectedModule.id,
                  topicId: selectedTopic.id,
                  difficulty: difficultyFilter,
                  mode: 'full'
                })
              }
              disabled={topicQuestions.length === 0}
              className="min-h-[52px] px-8 py-3.5 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors inline-flex items-center gap-2"
            >
              <Play size={18} />
              Resolver questões do tema
            </button>
          </div>
        )}

        {/* Bottom back navigation */}
        <div className="pt-4 flex justify-center">
          <button
            onClick={() => {
              setSelectedTopicId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[44px] px-6 py-2.5 rounded-xl flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-bold transition-colors"
          >
            <ChevronLeft size={20} />
            Voltar para {selectedModule.title}
          </button>
        </div>
      </div>
    );
  }

  // Main hub shell
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header summary */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {subject}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
              {modules.length} módulos · {allTopics.length} temas · {allQuestions.length} questões
            </p>
          </div>
          <div className="text-right tabular-nums">
            <p className="text-xs text-slate-500 dark:text-slate-400">Progresso de leitura</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
              {studiedCount}/{allTopics.length} ({overallProgress}%)
            </p>
          </div>
        </div>
        <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${overallProgress}%` }} />
        </div>
      </div>

      {/* Resume banner */}
      {canResume && (
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-blue-900 dark:text-blue-200">Continuar de onde parou</p>
            <p className="text-xs text-blue-700/80 dark:text-blue-300 tabular-nums">
              {activeSession.scopeLabel} · questão {activeSession.currentIndex + 1} de {activeSession.questionIds.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSaveSession(null)}
              className="min-h-[40px] px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:underline"
            >
              Descartar
            </button>
            <button
              onClick={handleResumeActive}
              className="min-h-[40px] px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors flex items-center gap-1.5"
            >
              <Play size={14} />
              Retomar
            </button>
          </div>
        </div>
      )}

      {/* Segmented switcher */}
      <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        {[
          { id: 'modules' as HubSection, label: 'Módulos', icon: BookOpen },
          { id: 'practice' as HubSection, label: 'Simulado', icon: ListChecks },
          { id: 'performance' as HubSection, label: 'Desempenho', icon: TrendingUp }
        ].map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setSection(item.id);
                if (item.id !== 'modules') setSelectedTopicId(null);
              }}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Section: Modules grid or selected module topics */}
      {section === 'modules' && !selectedModule && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((mod) => {
            const Icon = MODULE_ICON_MAP[mod.icon] || BookOpen;
            const modDone = mod.topics.filter((t) => studiedTopics.includes(t.id)).length;
            const modQ = allQuestions.filter((q) => q.moduleId === mod.id).length;
            const pct = mod.topics.length > 0 ? Math.round((modDone / mod.topics.length) * 100) : 0;

            return (
              <button
                key={mod.id}
                onClick={() => {
                  setSelectedModuleId(mod.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-3xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col gap-4 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-12 h-12 ${mod.accentClass} rounded-xl text-white flex items-center justify-center shrink-0`}>
                    <Icon size={24} />
                  </div>
                  <ArrowRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{mod.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{mod.description}</p>
                </div>
                <div className="mt-auto space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>{mod.topics.length} temas · {modQ} questões</span>
                    <span>{modDone}/{mod.topics.length} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {section === 'modules' && selectedModule && !selectedTopic && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{selectedModule.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{selectedModule.description}</p>
            </div>
            <button
              onClick={() =>
                launchQuiz({
                  scopeLabel: selectedModule.title,
                  moduleId: selectedModule.id,
                  difficulty: 'all',
                  mode: '10'
                })
              }
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Play size={16} />
              Praticar módulo
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedModule.topics.map((topic, idx) => {
              const done = studiedTopics.includes(topic.id);
              const qCount = allQuestions.filter((q) => q.topicId === topic.id).length;

              return (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    setTopicTab('learn');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-2xl p-5 transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {topic.formulas.length} fórmulas · {qCount} questões
                      {done ? ' · Concluído' : ''}
                    </p>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {topic.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{topic.shortDesc}</p>
                  </div>
                  {done ? (
                    <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-1" />
                  ) : (
                    <ArrowRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <button
              onClick={() => {
                setSelectedModuleId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-xl flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-bold transition-colors"
            >
              <ChevronLeft size={20} />
              Voltar para módulos
            </button>
          </div>
        </div>
      )}

      {/* Section: Practice / Simulado builder */}
      {section === 'practice' && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Montar simulado de {subject}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Escolha o conteúdo, o nível de dificuldade e a quantidade de questões.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Abrangência</label>
            <select
              value={practiceScope}
              onChange={(e) => setPracticeScope(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none focus:border-blue-500"
            >
              <option value="all">Toda a matéria ({allQuestions.length} questões)</option>
              {modules.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title} ({allQuestions.filter((q) => q.moduleId === m.id).length} questões)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Nível de dificuldade</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficultyFilter(diff)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    difficultyFilter === diff
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {DIFF_LABEL[diff]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Modo de estudo</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: '10' as StudyMode, label: '10 questões' },
                { id: '20' as StudyMode, label: '20 questões' },
                { id: '30' as StudyMode, label: '30 questões' },
                { id: 'full' as StudyMode, label: 'Simulado completo' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setStudyMode(m.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    studyMode === m.id
                      ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              const scopeMod = modules.find((m) => m.id === practiceScope);
              launchQuiz({
                scopeLabel: scopeMod ? scopeMod.title : `Simulado de ${subject}`,
                moduleId: scopeMod?.id,
                difficulty: difficultyFilter,
                mode: studyMode
              });
            }}
            className="w-full min-h-[52px] py-3.5 px-6 rounded-2xl bg-blue-600 text-white font-bold text-base hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Play size={20} />
            Iniciar exercícios
          </button>

          {onGenerateAIQuestions && (
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center space-y-2">
              <button
                onClick={onGenerateAIQuestions}
                disabled={isGeneratingAI}
                className="min-h-[44px] px-4 py-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-2 disabled:opacity-50"
              >
                {isGeneratingAI ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                Gerar +5 questões inéditas com IA
              </button>
              {aiGenError && (
                <p className="text-xs text-red-600 dark:text-red-400 font-medium">{aiGenError}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Section: Performance history */}
      {section === 'performance' && (
        <PerformanceHistoryView
          subject={subject}
          history={perfHistory}
          onClearHistory={onClearSubjectHistory}
          onReviewTopic={handleReviewTopic}
        />
      )}

      {/* Bottom back to dashboard (shown at root of hub) */}
      {!(section === 'modules' && selectedModule) && (
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-center">
          <button
            onClick={onBackToDashboard}
            className="min-h-[44px] px-6 py-2.5 rounded-xl flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-bold transition-colors"
          >
            <ChevronLeft size={20} />
            Voltar para o Início
          </button>
        </div>
      )}
    </div>
  );
};
