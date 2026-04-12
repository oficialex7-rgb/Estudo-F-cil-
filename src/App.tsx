import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  BookOpen, 
  History, 
  Dna, 
  Zap, 
  Beaker, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  Trophy,
  ArrowRight,
  GraduationCap,
  LayoutDashboard,
  BookMarked,
  BrainCircuit,
  Globe,
  Lightbulb,
  Users,
  Languages,
  Sparkles,
  Loader2
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { SubjectData, ViewState, Subject, Question } from './types';
import { SUBJECTS_DATA } from './constants';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ICON_MAP: Record<string, any> = {
  Calculator,
  BookOpen,
  History,
  Dna,
  Zap,
  Beaker,
  Globe,
  Lightbulb,
  Users,
  Languages
};

export default function App() {
  const [view, setView] = useState<ViewState>('dashboard');
  const [selectedSubject, setSelectedSubject] = useState<SubjectData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [subjects, setSubjects] = useState<SubjectData[]>(SUBJECTS_DATA);

  useEffect(() => {
    const savedProgress = localStorage.getItem('estudo_facil_progress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
    
    const savedSubjects = localStorage.getItem('estudo_facil_subjects');
    if (savedSubjects) {
      setSubjects(JSON.parse(savedSubjects));
    }
  }, []);

  const saveProgress = (subjectId: string, newScore: number) => {
    const updatedProgress = { ...progress, [subjectId]: Math.max(progress[subjectId] || 0, newScore) };
    setProgress(updatedProgress);
    localStorage.setItem('estudo_facil_progress', JSON.stringify(updatedProgress));
  };

  const generateMoreQuestions = async () => {
    if (!selectedSubject || isGenerating) return;
    setIsGenerating(true);

    try {
      const prompt = `Gere 5 novas questões de múltipla escolha para a matéria de ${selectedSubject.id} do Ensino Médio. 
      As questões devem ser desafiadoras e educativas. 
      Retorne APENAS um array JSON de objetos com a estrutura: { id: string, text: string, options: string[], correctAnswer: number, explanation: string }.
      Não repita as questões que já existem: ${selectedSubject.questions.map(q => q.text).join(', ')}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                text: { type: Type.STRING },
                options: { 
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                correctAnswer: { type: Type.NUMBER },
                explanation: { type: Type.STRING }
              },
              required: ["id", "text", "options", "correctAnswer", "explanation"]
            }
          }
        }
      });

      const newQuestions: Question[] = JSON.parse(response.text || '[]');
      
      const updatedSubjects = subjects.map(s => {
        if (s.id === selectedSubject.id) {
          return { ...s, questions: [...s.questions, ...newQuestions] };
        }
        return s;
      });

      setSubjects(updatedSubjects);
      localStorage.setItem('estudo_facil_subjects', JSON.stringify(updatedSubjects));
      
      const updatedSelected = updatedSubjects.find(s => s.id === selectedSubject.id);
      if (updatedSelected) setSelectedSubject(updatedSelected);
      
    } catch (error) {
      console.error("Erro ao gerar questões:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubjectSelect = (subject: SubjectData) => {
    setSelectedSubject(subject);
    setView('summary');
  };

  const startQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setShowExplanation(false);
    setView('quiz');
  };

  const handleAnswer = (optionIndex: number) => {
    if (showExplanation) return;
    
    const isCorrect = optionIndex === selectedSubject?.questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) setScore(s => s + 1);
    
    setAnswers([...answers, optionIndex]);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (!selectedSubject) return;
    
    if (currentQuestionIndex < selectedSubject.questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setShowExplanation(false);
    } else {
      saveProgress(selectedSubject.id, score);
      setView('result');
    }
  };

  const resetToDashboard = () => {
    setView('dashboard');
    setSelectedSubject(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={resetToDashboard}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">EstudoFácil</h1>
          </div>
          
          {selectedSubject && (
            <button 
              onClick={resetToDashboard}
              className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ChevronLeft size={18} />
              Voltar ao Início
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Olá, Estudante! 👋</h2>
                <p className="text-slate-500 text-lg">O que vamos aprender hoje?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjects.map((subject) => {
                  const Icon = ICON_MAP[subject.icon];
                  const subjectProgress = progress[subject.id] || 0;
                  
                  return (
                    <motion.div
                      key={subject.id}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSubjectSelect(subject)}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer group relative overflow-hidden"
                    >
                      <div className={`w-12 h-12 ${subject.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-inner`}>
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{subject.id}</h3>
                      <p className="text-slate-500 text-sm mb-4">
                        {subject.summaries.length} resumos • {subject.questions.length} exercícios
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500" 
                              style={{ width: `${(subjectProgress / subject.questions.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-slate-400">
                            {subjectProgress}/{subject.questions.length}
                          </span>
                        </div>
                        <ArrowRight size={18} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === 'summary' && selectedSubject && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 ${selectedSubject.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                  {(() => {
                    const Icon = ICON_MAP[selectedSubject.icon];
                    return <Icon size={28} />;
                  })()}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">{selectedSubject.id}</h2>
                  <p className="text-slate-500">Resumos e conceitos fundamentais</p>
                </div>
              </div>

              <div className="space-y-6">
                {selectedSubject.summaries.map((summary, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <BookMarked className="text-blue-500" size={20} />
                      {summary.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {summary.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-4 pt-4">
                <button
                  onClick={startQuiz}
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-3"
                >
                  <BrainCircuit size={24} />
                  Praticar com Exercícios ({selectedSubject.questions.length})
                </button>
                
                <button
                  onClick={generateMoreQuestions}
                  disabled={isGenerating}
                  className="flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors disabled:opacity-50"
                >
                  {isGenerating ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Sparkles size={20} />
                  )}
                  Gerar +5 Questões com IA
                </button>
              </div>
            </motion.div>
          )}

          {view === 'quiz' && selectedSubject && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
                    Questão {currentQuestionIndex + 1} de {selectedSubject.questions.length}
                  </span>
                </div>
                <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${((currentQuestionIndex + 1) / selectedSubject.questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-snug">
                  {selectedSubject.questions[currentQuestionIndex].text}
                </h3>

                <div className="space-y-4">
                  {selectedSubject.questions[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = answers[currentQuestionIndex] === idx;
                    const isCorrect = idx === selectedSubject.questions[currentQuestionIndex].correctAnswer;
                    
                    let bgColor = "bg-slate-50 border-slate-200 hover:border-blue-300 hover:bg-blue-50";
                    if (showExplanation) {
                      if (isCorrect) bgColor = "bg-green-50 border-green-500 text-green-700";
                      else if (isSelected) bgColor = "bg-red-50 border-red-500 text-red-700";
                      else bgColor = "bg-slate-50 border-slate-100 opacity-50";
                    } else if (isSelected) {
                      bgColor = "bg-blue-50 border-blue-500 text-blue-700";
                    }

                    return (
                      <button
                        key={idx}
                        disabled={showExplanation}
                        onClick={() => handleAnswer(idx)}
                        className={`w-full p-5 rounded-2xl border-2 text-left font-medium transition-all flex items-center justify-between group ${bgColor}`}
                      >
                        <span className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${isSelected ? 'bg-blue-500 text-white' : 'bg-white border border-slate-200 text-slate-400'}`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {option}
                        </span>
                        {showExplanation && isCorrect && <CheckCircle2 className="text-green-500" size={24} />}
                        {showExplanation && isSelected && !isCorrect && <XCircle className="text-red-500" size={24} />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden"
                    >
                      <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                        <LayoutDashboard size={18} className="text-blue-500" />
                        Explicação
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        {selectedSubject.questions[currentQuestionIndex].explanation}
                      </p>
                      <button
                        onClick={nextQuestion}
                        className="mt-6 w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                      >
                        {currentQuestionIndex === selectedSubject.questions.length - 1 ? 'Ver Resultado' : 'Próxima Questão'}
                        <ArrowRight size={20} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === 'result' && selectedSubject && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="max-w-md mx-auto text-center space-y-8 py-12"
            >
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-4">
                  <Trophy size={64} />
                </div>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="absolute -top-2 -right-2 bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center border-4 border-[#F8FAFC] font-bold"
                >
                  {Math.round((score / selectedSubject.questions.length) * 100)}%
                </motion.div>
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900">Parabéns!</h2>
                <p className="text-slate-500 text-lg">
                  Você acertou <span className="font-bold text-slate-900">{score}</span> de <span className="font-bold text-slate-900">{selectedSubject.questions.length}</span> questões em {selectedSubject.id}.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Desempenho</span>
                  <span className="text-sm font-bold text-blue-600">Excelente!</span>
                </div>
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(score / selectedSubject.questions.length) * 100}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-blue-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  onClick={resetToDashboard}
                  className="bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all"
                >
                  Escolher outra Matéria
                </button>
                <button
                  onClick={startQuiz}
                  className="bg-white text-slate-900 border-2 border-slate-200 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
                >
                  Tentar Novamente
                </button>
                
                <button
                  onClick={generateMoreQuestions}
                  disabled={isGenerating}
                  className="flex items-center justify-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors disabled:opacity-50 mt-4"
                >
                  {isGenerating ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Sparkles size={20} />
                  )}
                  Gerar mais 5 questões com IA
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-slate-200 mt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-slate-400 text-sm font-medium">
          <div className="flex items-center gap-2">
            <GraduationCap size={20} />
            <span>© 2026 EstudoFácil - Seu parceiro nos estudos</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-slate-900 transition-colors">Resumos</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Simulados</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Dicas</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
