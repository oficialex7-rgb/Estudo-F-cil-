import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import mermaid from 'mermaid';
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
  Loader2,
  X,
  Quote,
  Sun,
  Moon,
  MessageSquare,
  Send,
  Trash2,
  Sparkle,
  Copy,
  FileDown,
  ClipboardCheck,
  Palette,
  Calendar,
  Target,
  Clock,
  Plus,
  ArrowLeft,
  Microscope
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { jsPDF } from "jspdf";
import { SubjectData, ViewState, Subject, Question, ChatMessage, StudyGoal, StudyPlan, ActiveQuizSession, QuizSessionResult, RichQuestion } from './types';
import { SUBJECTS_DATA, STUDY_TIPS } from './constants';
import { SubjectHub } from './components/SubjectHub';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { EnhancedSubject, isEnhancedSubject, getModulesForSubject, getAllTopicsForSubject, getQuestionsForSubject } from './data';

/**
 * ⚠️ AVISO DE SEGURANÇA:
 * O ideal é usar o menu "Settings > Secrets" do AI Studio com o nome GEMINI_API_KEY.
 * Se os Secrets não funcionarem, você pode colar sua chave na constante abaixo.
 * Nunca compartilhe seu código com a chave exposta publicamente.
 */
const FALLBACK_API_KEY = "AIzaSyCQ046lJowEEDNmXBPhjuBHxQTCvrJflp8"; // Cole sua chave aqui se os Secrets falharem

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
  Languages,
  Palette,
  Microscope
};

const CORE_SUBJECTS = ['Matemática', 'Português', 'Ciências', 'História', 'Geografia', 'Biologia', 'Física', 'Química', 'Orientação de TCC'];

const Mermaid = ({ content }: { content: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');

  useEffect(() => {
    const renderDiagram = async () => {
      if (ref.current && content) {
        try {
          const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
          const { svg } = await mermaid.render(id, content);
          setSvg(svg);
        } catch (error) {
          console.error('Mermaid render error:', error);
        }
      }
    };
    renderDiagram();
  }, [content]);

  return (
    <div 
      ref={ref} 
      className="mermaid-container flex justify-center p-4 bg-white dark:bg-slate-800 rounded-2xl my-6 border border-slate-100 dark:border-slate-800 shadow-sm overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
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
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<SubjectData[]>(SUBJECTS_DATA);
  const [dailyTip, setDailyTip] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAskingAI, setIsAskingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isCopied, setIsCopied] = useState(false);
  const [studyGoals, setStudyGoals] = useState<StudyGoal[]>([]);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [studiedTopics, setStudiedTopics] = useState<string[]>([]);
  const [activeRichSession, setActiveRichSession] = useState<ActiveQuizSession | null>(null);
  const [perfHistory, setPerfHistory] = useState<QuizSessionResult[]>([]);
  const [extraRichQuestions, setExtraRichQuestions] = useState<Record<EnhancedSubject, RichQuestion[]>>({
    'Matemática': [],
    'Física': []
  });
  const [isGeneratingRich, setIsGeneratingRich] = useState(false);
  const [richGenError, setRichGenError] = useState<string | null>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: theme === 'dark' ? 'dark' : 'default',
      securityLevel: 'loose',
      fontFamily: 'Inter, sans-serif',
    });
  }, [theme]);

  useEffect(() => {
    const savedProgress = localStorage.getItem('estudo_facil_progress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
    
    const savedSubjects = localStorage.getItem('estudo_facil_subjects');
    if (savedSubjects) {
      const parsed = JSON.parse(savedSubjects);
      // Merge: keep saved data for existing subjects, add new ones from SUBJECTS_DATA
      const merged = [...parsed];
      SUBJECTS_DATA.forEach(s => {
        if (!merged.find(m => m.id === s.id)) {
          merged.push(s);
        }
      });
      setSubjects(merged);
    } else {
      setSubjects(SUBJECTS_DATA);
    }

    const savedTheme = localStorage.getItem('estudo_facil_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
    }

    const savedHistory = localStorage.getItem('estudo_facil_history');
    if (savedHistory) {
      setChatHistory(JSON.parse(savedHistory));
    }

    const savedGoals = localStorage.getItem('estudo_facil_goals');
    if (savedGoals) {
      setStudyGoals(JSON.parse(savedGoals));
    }

    const savedPlan = localStorage.getItem('estudo_facil_plan');
    if (savedPlan) {
      setStudyPlan(JSON.parse(savedPlan));
    }

    try {
      const savedStudied = localStorage.getItem('estudo_facil_studied_topics_v1');
      if (savedStudied) {
        const parsed = JSON.parse(savedStudied);
        if (Array.isArray(parsed)) setStudiedTopics(parsed);
      }

      const savedSession = localStorage.getItem('estudo_facil_active_session_v1');
      if (savedSession) {
        setActiveRichSession(JSON.parse(savedSession));
      }

      const savedPerf = localStorage.getItem('estudo_facil_perf_history_v1');
      if (savedPerf) {
        const parsed = JSON.parse(savedPerf);
        if (Array.isArray(parsed)) setPerfHistory(parsed);
      }

      const savedExtra = localStorage.getItem('estudo_facil_extra_rich_questions_v1');
      if (savedExtra) {
        const parsed = JSON.parse(savedExtra);
        setExtraRichQuestions({
          'Matemática': Array.isArray(parsed?.['Matemática']) ? parsed['Matemática'] : [],
          'Física': Array.isArray(parsed?.['Física']) ? parsed['Física'] : []
        });
      }
    } catch (err) {
      console.error('Erro ao carregar progresso salvo:', err);
    }

    // Seleciona uma dica baseada no dia do ano
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    setDailyTip(STUDY_TIPS[dayOfYear % STUDY_TIPS.length]);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('estudo_facil_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const askAI = async () => {
    if (!aiQuestion.trim() || isAskingAI) return;
    const q = aiQuestion.trim();
    setIsAskingAI(true);
    setAiError(null);
    setAiResponse(null);

    try {
      const apiKey = (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" && process.env.GEMINI_API_KEY !== "undefined") 
        ? process.env.GEMINI_API_KEY 
        : FALLBACK_API_KEY;
      
      const isInvalid = !apiKey || apiKey === "" || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("YOUR_API_KEY");
      if (isInvalid) throw new Error("API_KEY_MISSING");

      const genAI = new GoogleGenAI({ apiKey });
      
      const aiPrompt = `Você é o tutor do EstudoFácil, um especialista em educação do Ensino Médio. 
      Responda à seguinte pergunta de forma estritamente FOCADA no assunto solicitado: 
      "${q}"
      
      IMPORTANTE: Não mencione outras matérias escolares que não tenham relação direta com a pergunta. Por exemplo, se a pergunta for sobre História ou Sociologia, não inclua conceitos de Matemática ou Física. Seja preciso e didático.
      
      FORMATAÇÃO MATEMÁTICA:
      Para fórmulas e símbolos matemáticos, use SEMPRE a sintaxe LaTeX entre símbolos de cifrão.
      Exemplo: $x^2$ para inline ou $$E = mc^2$$ para blocos.
      
      PODER DE DEMONSTRAÇÃO:
      Sempre que for útil para o aprendizado (especialmente em temas que envolvam processos, estruturas ou relações), inclua DIAGRAMAS usando a sintaxe Mermaid dentro de blocos de código com o identificador "mermaid".
      Exemplo:
      ${'```'}mermaid
      graph LR
        A --> B
      ${'```'}
      
      Se a pergunta não for relacionada a estudos, peça gentilmente para focar nos estudos escolares.
      Responda em português brasileiro. Use negrito para termos importantes.`;

      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: aiPrompt,
      });

      if (!response.text) throw new Error("EMPTY_RESPONSE");
      
      const newAnswer = response.text;
      setAiResponse(newAnswer);
      setView('ai-response');

      // Adicionar ao histórico
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        question: q,
        answer: newAnswer,
        timestamp: Date.now()
      };
      
      const updatedHistory = [newMessage, ...chatHistory].slice(0, 50);
      setChatHistory(updatedHistory);
      localStorage.setItem('estudo_facil_history', JSON.stringify(updatedHistory));

    } catch (error: any) {
      console.error("Erro no Chat AI:", error);
      setAiError("Não consegui processar sua pergunta agora. Verifique sua conexão ou a chave API.");
    } finally {
      setIsAskingAI(false);
    }
  };

  const clearAI = () => {
    setAiQuestion('');
    setAiResponse(null);
    setAiError(null);
  };

  const copyToClipboard = () => {
    if (!aiResponse) return;
    navigator.clipboard.writeText(aiResponse);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const downloadAsPDF = () => {
    if (!aiResponse) return;
    const doc = new jsPDF();
    
    // Configurações básicas do PDF
    doc.setFontSize(16);
    doc.text("Resposta do Tutor EstudoFácil", 10, 20);
    
    doc.setFontSize(12);
    // Limpar markdown simples para o PDF (uma versão básica)
    const cleanText = aiResponse.replace(/[#*`]/g, '');
    
    const splitText = doc.splitTextToSize(cleanText, 180);
    doc.text(splitText, 10, 30);
    
    doc.save(`estudo-facil-resposta-${Date.now()}.pdf`);
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedHistory = chatHistory.filter(item => item.id !== id);
    setChatHistory(updatedHistory);
    localStorage.setItem('estudo_facil_history', JSON.stringify(updatedHistory));
  };

  const saveProgress = (subjectId: string, newScore: number) => {
    const updatedProgress = { ...progress, [subjectId]: Math.max(progress[subjectId] || 0, newScore) };
    setProgress(updatedProgress);
    localStorage.setItem('estudo_facil_progress', JSON.stringify(updatedProgress));
  };

  const generateMoreQuestions = async () => {
    if (!selectedSubject || isGenerating) return;
    setIsGenerating(true);
    setGenerationError(null);

    try {
      // Tenta pegar dos Secrets primeiro, depois do fallback no código
      const apiKey = (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" && process.env.GEMINI_API_KEY !== "undefined") 
        ? process.env.GEMINI_API_KEY 
        : FALLBACK_API_KEY;
      
      // Verifica se a chave existe e não é um placeholder
      const isInvalid = !apiKey || 
                        apiKey === "" || 
                        apiKey === "MY_GEMINI_API_KEY" ||
                        apiKey.includes("YOUR_API_KEY");

      if (isInvalid) {
        console.error("API Key não detectada nos Secrets nem no Código.");
        throw new Error("API_KEY_MISSING");
      }

      const genAI = new GoogleGenAI({ apiKey });

      const aiPrompt = `Gere 5 novas questões de múltipla escolha para a matéria de ${selectedSubject.id} do Ensino Médio. 
      As questões devem ser desafiadoras e educativas. 
      Retorne APENAS um array JSON de objetos com a estrutura: { id: string, text: string, options: string[], correctAnswer: number, explanation: string }.
      Não repita as questões que já existem: ${selectedSubject.questions.slice(-10).map(q => q.text).join(', ')}`;

      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: aiPrompt,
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

      if (!response.text) throw new Error("EMPTY_RESPONSE");

      const newQuestions: Question[] = JSON.parse(response.text);
      
      if (!Array.isArray(newQuestions) || newQuestions.length === 0) {
        throw new Error("INVALID_FORMAT");
      }

      const updatedSubjects = subjects.map(s => {
        if (s.id === selectedSubject.id) {
          // Garantir IDs únicos para as novas questões
          const timestamp = Date.now();
          const uniqueNewQuestions = newQuestions.map((q, i) => ({
            ...q,
            id: `${selectedSubject.id.toLowerCase().substring(0, 1)}${timestamp}${i}`
          }));
          return { ...s, questions: [...s.questions, ...uniqueNewQuestions] };
        }
        return s;
      });

      setSubjects(updatedSubjects);
      localStorage.setItem('estudo_facil_subjects', JSON.stringify(updatedSubjects));
      
      const updatedSelected = updatedSubjects.find(s => s.id === selectedSubject.id);
      if (updatedSelected) setSelectedSubject(updatedSelected);
      
    } catch (error: any) {
      console.error("Erro ao gerar questões:", error);
      if (error.message === "API_KEY_MISSING") {
        setGenerationError("A chave API não foi encontrada. Certifique-se de adicioná-la nos 'Secrets' como GEMINI_API_KEY e reiniciar o servidor.");
      } else if (error.message.includes("online") || !navigator.onLine) {
        setGenerationError("Você parece estar offline. Verifique sua conexão com a internet.");
      } else {
        setGenerationError("Ocorreu um erro ao gerar as questões. Tente novamente em instantes.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const generateStudyPlan = async () => {
    if (studyGoals.length === 0 || isGeneratingPlan) return;
    setIsGeneratingPlan(true);

    try {
      const apiKey = (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" && process.env.GEMINI_API_KEY !== "undefined") 
        ? process.env.GEMINI_API_KEY 
        : FALLBACK_API_KEY;
      
      const genAI = new GoogleGenAI({ apiKey });
      
      const goalsString = studyGoals.map(g => `${g.subject} (${g.hoursPerWeek}h, prioridade ${g.priority})`).join(", ");
      
      // Get all summary titles to provide as context
      const availableSummariesContext = subjects
        .filter(s => s.summaries.length > 0)
        .map(s => `${s.id}: [${s.summaries.map(sum => sum.title).join(", ")}]`)
        .join(" | ");

      const aiPrompt = `Você é um Coordenador Pedagógico especialista no Ensino Médio brasileiro (BNCC).
      Sua tarefa é gerar um Plano de Estudo Semanal personalizado e ALTAMENTE ESPECÍFICO.

      METAS DO ALUNO: ${goalsString}.
      CONTEXTO DE RESUMOS DISPONÍVEIS: ${availableSummariesContext}.

      DIRETRIZES:
      1. TÓPICOS ESPECÍFICOS: Não use termos genéricos como "Estudar História". Use tópicos reais do currículo (ex: "Crise de 1929 e o New Deal", "Estequiometria: Cálculos de Massa", "Modernismo Brasileiro: 1ª Geração").
      2. INTEGRAÇÃO: Se houver um resumo disponível no CONTEXTO para a matéria, priorize o tópico do resumo na grade.
      3. EQUILÍBRIO: Distribua as horas semanais de forma lógica entre os dias. Se a prioridade for "Alta", sugira sessões mais frequentes ou intensas.
      4. ATIVIDADES DIVERSIFICADAS: Varie entre "Leitura de Resumo", "Resolução de Quiz", "Mapas Mentais", "Videoaula" e "Redação".
      5. FORMATO: O cronograma deve cobrir de Segunda a Domingo (ou os dias necessários para bater as horas).

      Retorne APENAS um objeto JSON com a estrutura:
      {
        "id": "${Date.now()}",
        "weeklyGoal": "Frase motivacional curta e meta principal",
        "schedule": [
          {
            "day": "Segunda-feira",
            "sessions": [
              { 
                "time": "HH:MM - HH:MM", 
                "subject": "Matéria exata da lista: ${CORE_SUBJECTS.join(", ")}", 
                "topic": "Tópico Específico do Currículo", 
                "activity": "Atividade detalhada (ex: Resolver 10 exercícios de fixação)" 
              }
            ]
          }
        ],
        "tips": ["3 dicas pedagógicas estratégicas para esta semana"]
      }

      Responda em Português Brasileiro.`;

      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: aiPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              weeklyGoal: { type: Type.STRING },
              schedule: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.STRING },
                    sessions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          time: { type: Type.STRING },
                          subject: { type: Type.STRING },
                          topic: { type: Type.STRING },
                          activity: { type: Type.STRING }
                        }
                      }
                    }
                  }
                }
              },
              tips: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            }
          }
        }
      });

      if (!response.text) throw new Error("EMPTY_RESPONSE");
      const plan: StudyPlan = JSON.parse(response.text);
      setStudyPlan(plan);
      localStorage.setItem('estudo_facil_plan', JSON.stringify(plan));
    } catch (error) {
      console.error("Erro ao gerar roteiro:", error);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const addStudyGoal = (subject: Subject) => {
    if (studyGoals.find(g => g.subject === subject)) return;
    const newGoals: StudyGoal[] = [...studyGoals, { subject, hoursPerWeek: 2, priority: 'medium' }];
    setStudyGoals(newGoals);
    localStorage.setItem('estudo_facil_goals', JSON.stringify(newGoals));
  };

  const updateStudyGoal = (subject: Subject, updates: Partial<StudyGoal>) => {
    const newGoals = studyGoals.map(g => g.subject === subject ? { ...g, ...updates } : g);
    setStudyGoals(newGoals);
    localStorage.setItem('estudo_facil_goals', JSON.stringify(newGoals));
  };

  const removeStudyGoal = (subject: Subject) => {
    const newGoals = studyGoals.filter(g => g.subject !== subject);
    setStudyGoals(newGoals);
    localStorage.setItem('estudo_facil_goals', JSON.stringify(newGoals));
  };

  const handleToggleStudied = (topicId: string) => {
    setStudiedTopics(prev => {
      const updated = prev.includes(topicId)
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId];
      localStorage.setItem('estudo_facil_studied_topics_v1', JSON.stringify(updated));
      return updated;
    });
  };

  const handleSaveActiveSession = (session: ActiveQuizSession | null) => {
    setActiveRichSession(session);
    if (session) {
      localStorage.setItem('estudo_facil_active_session_v1', JSON.stringify(session));
    } else {
      localStorage.removeItem('estudo_facil_active_session_v1');
    }
  };

  const handleRecordResult = (result: QuizSessionResult) => {
    setPerfHistory(prev => {
      const updated = [result, ...prev].slice(0, 100);
      localStorage.setItem('estudo_facil_perf_history_v1', JSON.stringify(updated));
      return updated;
    });
    saveProgress(result.subject, result.correctCount);
  };

  const handleClearSubjectHistory = (subj: EnhancedSubject) => {
    setPerfHistory(prev => {
      const updated = prev.filter(r => r.subject !== subj);
      localStorage.setItem('estudo_facil_perf_history_v1', JSON.stringify(updated));
      return updated;
    });
  };

  const generateMoreRichQuestions = async (subj: EnhancedSubject) => {
    if (isGeneratingRich) return;
    setIsGeneratingRich(true);
    setRichGenError(null);

    try {
      const apiKey = (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" && process.env.GEMINI_API_KEY !== "undefined")
        ? process.env.GEMINI_API_KEY
        : FALLBACK_API_KEY;

      const isInvalid = !apiKey || apiKey === "" || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("YOUR_API_KEY");
      if (isInvalid) {
        throw new Error("API_KEY_MISSING");
      }

      const genAI = new GoogleGenAI({ apiKey });
      const topics = getAllTopicsForSubject(subj);
      const topicsList = topics.map(t => `${t.id}: ${t.title}`).join(' | ');
      const existingRecent = [...getQuestionsForSubject(subj), ...(extraRichQuestions[subj] || [])]
        .slice(-12)
        .map(q => q.text)
        .join(' || ');

      const aiPrompt = `Gere 5 questões INÉDITAS de múltipla escolha de ${subj} no padrão ENEM/Vestibular/Concurso para Ensino Médio.
Use fórmulas em LaTeX entre $...$ (ex: $v = \\frac{\\Delta s}{\\Delta t}$) e verifique TODOS os cálculos matematicamente antes de responder.
Escolha o topicId exatamente desta lista: ${topicsList}.
Não repita os enunciados recentes: ${existingRecent}.
Cada questão deve ter 5 alternativas, correctAnswer (índice 0 a 4), difficulty ('easy', 'medium' ou 'hard'), examStyle ('ENEM', 'Vestibular', 'Concurso' ou 'Escolar'), explanation clara e calculationSteps (array de passos em strings com LaTeX quando houver cálculo).`;

      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: aiPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                topicId: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                examStyle: { type: Type.STRING },
                text: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswer: { type: Type.NUMBER },
                explanation: { type: Type.STRING },
                calculationSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["topicId", "difficulty", "examStyle", "text", "options", "correctAnswer", "explanation", "calculationSteps"]
            }
          }
        }
      });

      if (!response.text) throw new Error("EMPTY_RESPONSE");
      const parsed = JSON.parse(response.text);
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("INVALID_FORMAT");

      const modules = getModulesForSubject(subj);
      const topicLookup = new Map<string, { moduleId: string; topicTitle: string }>();
      modules.forEach(m => {
        m.topics.forEach(t => {
          topicLookup.set(t.id, { moduleId: m.id, topicTitle: t.title });
        });
      });

      const validDifficulties = new Set(['easy', 'medium', 'hard']);
      const validStyles = new Set(['ENEM', 'Vestibular', 'Concurso', 'Escolar']);
      const fallbackTopic = modules[0].topics[0];
      const timestamp = Date.now();

      const sanitized: RichQuestion[] = parsed
        .filter((item: any) => item && typeof item.text === 'string' && Array.isArray(item.options) && item.options.length >= 4)
        .map((item: any, idx: number) => {
          const matched = topicLookup.get(item.topicId);
          const resolvedTopicId = matched ? item.topicId : fallbackTopic.id;
          const resolvedModuleId = matched ? matched.moduleId : modules[0].id;
          const resolvedTopicTitle = matched ? matched.topicTitle : fallbackTopic.title;
          const maxIdx = item.options.length - 1;
          const safeAnswer = Math.min(Math.max(0, Math.round(Number(item.correctAnswer) || 0)), maxIdx);

          return {
            id: `ai-${subj === 'Matemática' ? 'mat' : 'fis'}-${timestamp}-${idx}`,
            subject: subj,
            moduleId: resolvedModuleId,
            topicId: resolvedTopicId,
            topicTitle: resolvedTopicTitle,
            difficulty: validDifficulties.has(item.difficulty) ? item.difficulty : 'medium',
            examStyle: validStyles.has(item.examStyle) ? item.examStyle : 'ENEM',
            text: item.text,
            options: item.options,
            correctAnswer: safeAnswer,
            explanation: item.explanation || '',
            calculationSteps: Array.isArray(item.calculationSteps) ? item.calculationSteps : []
          } as RichQuestion;
        });

      if (sanitized.length === 0) throw new Error("INVALID_FORMAT");

      setExtraRichQuestions(prev => {
        const updated = {
          ...prev,
          [subj]: [...(prev[subj] || []), ...sanitized]
        };
        localStorage.setItem('estudo_facil_extra_rich_questions_v1', JSON.stringify(updated));
        return updated;
      });
    } catch (error: any) {
      console.error("Erro ao gerar questões avançadas:", error);
      if (error.message === "API_KEY_MISSING") {
        setRichGenError("A chave API não foi encontrada. Configure GEMINI_API_KEY nos Secrets e reinicie.");
      } else if (error.message?.includes("online") || !navigator.onLine) {
        setRichGenError("Você parece estar offline. Verifique sua conexão.");
      } else {
        setRichGenError("Não foi possível gerar novas questões agora. Tente novamente em instantes.");
      }
    } finally {
      setIsGeneratingRich(false);
    }
  };

  const handleSubjectSelect = (subject: SubjectData) => {
    setSelectedSubject(subject);
    setRichGenError(null);
    if (isEnhancedSubject(subject.id)) {
      setView('subject-hub');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('summary');
    }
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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-[#1E293B] dark:text-slate-200 font-sans selection:bg-blue-100 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={resetToDashboard}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-none group-hover:scale-105 transition-transform">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">EstudoFácil</h1>
          </div>
          
            <div className="flex items-center gap-2 sm:gap-3">
            <PWAInstallButton variant="header" />

            <button
              onClick={() => setView('roadmap')}
              className={`p-2 rounded-xl transition-all ${view === 'roadmap' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              title="Meu Roteiro"
            >
              <Calendar size={22} />
            </button>

            <button
              onClick={() => setView('history')}
              className={`p-2 rounded-xl transition-all ${view === 'history' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              title="Histórico"
            >
              <History size={22} />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
            </button>
          </div>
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
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Olá, Estudante! 👋</h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg">O que vamos aprender hoje?</p>
              </div>

              {/* Tip of the Day */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-xl shadow-blue-200 dark:shadow-none relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <Quote size={80} />
                </div>
                <div className="relative z-10 flex items-start gap-4">
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                    <Lightbulb size={24} className="text-yellow-300" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-blue-100">Dica do Dia</h4>
                    <p className="text-lg font-medium leading-relaxed italic">
                      "{dailyTip}"
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* AI Question Section (Replaces Search Bar) */}
              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MessageSquare size={20} className="text-blue-500" />
                  </div>
                  <input
                    type="text"
                    placeholder="Pergunte a IA..."
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && askAI()}
                    className="w-full pl-11 pr-24 py-5 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                  <div className="absolute inset-y-0 right-2 flex items-center gap-2">
                    {(aiQuestion || aiResponse) && (
                      <button
                        onClick={clearAI}
                        className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                        title="Limpar"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                    <button
                      onClick={askAI}
                      disabled={isAskingAI || !aiQuestion.trim()}
                      className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-200 dark:shadow-none"
                    >
                      {isAskingAI ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : (
                        <Send size={20} />
                      )}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {aiError && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900 rounded-2xl text-red-600 dark:text-red-400 text-sm font-medium flex items-center gap-2"
                    >
                      <XCircle size={18} />
                      {aiError}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-12">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {subjects.filter(s => CORE_SUBJECTS.includes(s.id)).map((subject) => {
                    const Icon = ICON_MAP[subject.icon];
                    const enhancedId = isEnhancedSubject(subject.id) ? subject.id : null;
                    const enhancedModules = enhancedId ? getModulesForSubject(enhancedId) : [];
                    const enhancedTopics = enhancedId ? getAllTopicsForSubject(enhancedId) : [];
                    const enhancedTotalQ = enhancedId
                      ? getQuestionsForSubject(enhancedId).length + (extraRichQuestions[enhancedId]?.length || 0)
                      : 0;
                    const completedTopicsCount = enhancedId
                      ? enhancedTopics.filter(t => studiedTopics.includes(t.id)).length
                      : 0;
                    const hasActive = enhancedId !== null && activeRichSession?.subject === enhancedId;
                    const subjectProgress = progress[subject.id] || 0;
                    const progressPercent = enhancedId
                      ? (enhancedTopics.length > 0 ? (completedTopicsCount / enhancedTopics.length) * 100 : 0)
                      : (subject.questions.length > 0 ? (subjectProgress / subject.questions.length) * 100 : 0);
                    
                    return (
                      <motion.div
                        key={subject.id}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSubjectSelect(subject)}
                        className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer group relative overflow-hidden flex flex-col"
                      >
                        <div className={`w-12 h-12 ${subject.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-inner`}>
                          <Icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{subject.id}</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                          {enhancedId
                            ? `${enhancedModules.length} módulos · ${enhancedTopics.length} temas · ${enhancedTotalQ} questões`
                            : `${subject.summaries.length} resumos • ${subject.questions.length} exercícios`}
                        </p>
                        {hasActive && (
                          <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-3">
                            Sessão em andamento · continuar
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-500 transition-all" 
                                style={{ width: `${Math.min(100, progressPercent)}%` }}
                              />
                            </div>
                            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                              {enhancedId
                                ? `${completedTopicsCount}/${enhancedTopics.length}`
                                : `${subjectProgress}/${subject.questions.length}`}
                            </span>
                          </div>
                          <ArrowRight size={18} className="text-slate-300 dark:text-slate-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 px-2">
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                    <h3 className="text-lg font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Sparkle size={18} />
                      Outras Matérias
                    </h3>
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {subjects.filter(s => !CORE_SUBJECTS.includes(s.id)).map((subject) => {
                      const Icon = ICON_MAP[subject.icon];
                      const subjectProgress = progress[subject.id] || 0;
                      
                      return (
                        <motion.div
                          key={subject.id}
                          whileHover={{ y: -4 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSubjectSelect(subject)}
                          className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer group relative overflow-hidden"
                        >
                          <div className={`w-12 h-12 ${subject.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-inner`}>
                            <Icon size={24} />
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{subject.id}</h3>
                          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                            {subject.summaries.length} resumos • {subject.questions.length} exercícios
                          </p>
                          
                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-2">
                              <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-blue-500" 
                                  style={{ width: `${(subjectProgress / subject.questions.length) * 100}%` }}
                                />
                              </div>
                              <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                                {subjectProgress}/{subject.questions.length}
                              </span>
                            </div>
                            <ArrowRight size={18} className="text-slate-300 dark:text-slate-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <PWAInstallButton variant="banner" />
              </div>
            </motion.div>
          )}

          {view === 'subject-hub' && selectedSubject && isEnhancedSubject(selectedSubject.id) && (
            <motion.div
              key={`subject-hub-${selectedSubject.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <SubjectHub
                subject={selectedSubject.id}
                studiedTopics={studiedTopics}
                onToggleStudied={handleToggleStudied}
                activeSession={activeRichSession}
                onSaveSession={handleSaveActiveSession}
                perfHistory={perfHistory}
                onRecordResult={handleRecordResult}
                onClearSubjectHistory={handleClearSubjectHistory}
                extraQuestions={extraRichQuestions[selectedSubject.id] || []}
                onGenerateAIQuestions={() => generateMoreRichQuestions(selectedSubject.id as EnhancedSubject)}
                isGeneratingAI={isGeneratingRich}
                aiGenError={richGenError}
                onBackToDashboard={resetToDashboard}
              />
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
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{selectedSubject.id}</h2>
                  <p className="text-slate-500 dark:text-slate-400">Resumos e conceitos fundamentais</p>
                </div>
              </div>

              <div className="space-y-6">
                {selectedSubject.summaries.map((summary, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <BookMarked className="text-blue-500" size={20} />
                      {summary.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                      {summary.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-4 pt-4">
                <button
                  onClick={startQuiz}
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 dark:shadow-none hover:bg-blue-700 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-3"
                >
                  <BrainCircuit size={24} />
                  Praticar com Exercícios ({selectedSubject.questions.length})
                </button>
                
                <button
                  onClick={generateMoreQuestions}
                  disabled={isGenerating}
                  className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:text-blue-700 dark:hover:text-blue-300 transition-colors disabled:opacity-50"
                >
                  {isGenerating ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Sparkles size={20} />
                  )}
                  Gerar +5 Questões com IA
                </button>

                {generationError && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 dark:text-red-400 text-sm font-medium text-center bg-red-50 dark:bg-red-950/20 p-3 rounded-xl border border-red-100 dark:border-red-900"
                  >
                    {generationError}
                  </motion.p>
                )}

                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 w-full flex flex-col items-center">
                  <button
                    onClick={resetToDashboard}
                    className="flex items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 font-bold transition-all px-6 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                  >
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Voltar para o Início
                  </button>
                </div>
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
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    Questão {currentQuestionIndex + 1} de {selectedSubject.questions.length}
                  </span>
                </div>
                <div className="w-32 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${((currentQuestionIndex + 1) / selectedSubject.questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl mb-6 transition-colors">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 leading-snug">
                  {selectedSubject.questions[currentQuestionIndex].text}
                </h3>

                <div className="space-y-4">
                  {selectedSubject.questions[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = answers[currentQuestionIndex] === idx;
                    const isCorrect = idx === selectedSubject.questions[currentQuestionIndex].correctAnswer;
                    
                    let bgColor = "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20";
                    if (showExplanation) {
                      if (isCorrect) bgColor = "bg-green-50 dark:bg-green-900/20 border-green-500 text-green-700 dark:text-green-400";
                      else if (isSelected) bgColor = "bg-red-50 dark:bg-red-900/20 border-red-500 text-red-700 dark:text-red-400";
                      else bgColor = "bg-slate-50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800 opacity-50";
                    } else if (isSelected) {
                      bgColor = "bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-700 dark:text-blue-400";
                    }

                    return (
                      <button
                        key={idx}
                        disabled={showExplanation}
                        onClick={() => handleAnswer(idx)}
                        className={`w-full p-5 rounded-2xl border-2 text-left font-medium transition-all flex items-center justify-between group ${bgColor}`}
                      >
                        <span className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${isSelected ? 'bg-blue-500 text-white' : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-300'}`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="dark:text-slate-200">{option}</span>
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
                      className="mt-8 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                      <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <LayoutDashboard size={18} className="text-blue-500" />
                        Explicação
                      </h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedSubject.questions[currentQuestionIndex].explanation}
                      </p>
                      <button
                        onClick={nextQuestion}
                        className="mt-6 w-full bg-slate-900 dark:bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                      >
                        {currentQuestionIndex === selectedSubject.questions.length - 1 ? 'Ver Resultado' : 'Próxima Questão'}
                        <ArrowRight size={20} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex justify-center pt-8">
                <button
                  onClick={() => setView('summary')}
                  className="flex items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 font-bold transition-all px-6 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                >
                  <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  Voltar para o Resumo
                </button>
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
                <div className="w-32 h-32 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-4">
                  <Trophy size={64} />
                </div>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="absolute -top-2 -right-2 bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center border-4 border-[#F8FAFC] dark:border-slate-950 font-bold"
                >
                  {Math.round((score / selectedSubject.questions.length) * 100)}%
                </motion.div>
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900 dark:text-white">Parabéns!</h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                  Você acertou <span className="font-bold text-slate-900 dark:text-white">{score}</span> de <span className="font-bold text-slate-900 dark:text-white">{selectedSubject.questions.length}</span> questões em {selectedSubject.id}.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Desempenho</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Excelente!</span>
                </div>
                <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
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
                  className="bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-all"
                >
                  Escolher outra Matéria
                </button>
                <button
                  onClick={startQuiz}
                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                >
                  Tentar Novamente
                </button>
                
                <button
                  onClick={generateMoreQuestions}
                  disabled={isGenerating}
                  className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:text-blue-700 dark:hover:text-blue-300 transition-colors disabled:opacity-50 mt-4"
                >
                  {isGenerating ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Sparkles size={20} />
                  )}
                  Gerar mais 5 questões com IA
                </button>

                {generationError && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 dark:text-red-400 text-sm font-medium text-center bg-red-50 dark:bg-red-950/20 p-3 rounded-xl border border-red-100 dark:border-red-900 mt-2"
                  >
                    {generationError}
                  </motion.p>
                )}

                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 mt-4 flex justify-center">
                  <button
                    onClick={() => setView('summary')}
                    className="flex items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 font-bold transition-all px-6 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                  >
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Voltar para o Resumo
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'ai-response' && aiResponse && (
            <motion.div
              key="ai-response"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200 dark:shadow-none">
                    <Sparkle size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Leitura Completa</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Resposta do seu Tutor IA</p>
                  </div>
                </div>
                <button
                  onClick={() => setView('dashboard')}
                  className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:rotate-90"
                  aria-label="Fechar"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                <div className="p-8 md:p-12">
                  <div className="text-slate-700 dark:text-slate-300 leading-relaxed prose dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-100 dark:prose-pre:bg-slate-800/50 prose-pre:p-4 prose-pre:rounded-xl overflow-x-auto break-words lg:prose-lg whitespace-pre-wrap">
                    <Markdown 
                      remarkPlugins={[remarkGfm, remarkMath]} 
                      rehypePlugins={[rehypeKatex]}
                      components={{
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          const value = String(children).replace(/\n$/, '');
                          
                          if (!inline && match && match[1] === 'mermaid') {
                            return <Mermaid content={value} />;
                          }
                          
                          return (
                            <code className={`${className} bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-blue-600 dark:text-blue-400 font-mono text-sm`} {...props}>
                              {children}
                            </code>
                          );
                        },
                        pre({ children }: any) {
                          return <div className="not-prose my-6">{children}</div>;
                        }
                      }}
                    >
                      {aiResponse}
                    </Markdown>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 p-6 md:p-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 min-w-[160px] flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 py-3.5 px-6 rounded-2xl font-bold text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-blue-500 transition-all shadow-sm active:scale-95"
                  >
                    {isCopied ? (
                      <>
                        <ClipboardCheck size={20} className="text-green-500" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy size={20} />
                        Copiar Texto
                      </>
                    )}
                  </button>
                  <button
                    onClick={downloadAsPDF}
                    className="flex-1 min-w-[160px] flex items-center justify-center gap-2 bg-blue-600 py-3.5 px-6 rounded-2xl font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none active:scale-95"
                  >
                    <FileDown size={20} />
                    Baixar em PDF
                  </button>
                </div>
              </div>
              
              <div className="text-center pt-8 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setView('dashboard')}
                  className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 py-4 px-12 rounded-2xl font-bold text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center gap-2 mx-auto group shadow-sm active:scale-95"
                >
                  <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform text-blue-500" />
                  Voltar para o Início
                </button>
              </div>
            </motion.div>
          )}

          {view === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
                    <Calendar size={32} className="text-blue-600" />
                    Roteiro de Estudo
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400">Planeje sua semana e conquiste suas metas</p>
                </div>
                {!studyPlan && studyGoals.length > 0 && (
                  <button
                    onClick={generateStudyPlan}
                    disabled={isGeneratingPlan}
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-100 flex items-center gap-2"
                  >
                    {isGeneratingPlan ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    Gerar Plano Personalizado
                  </button>
                )}
                {studyPlan && (
                  <button
                    onClick={() => {
                      if(confirm("Deseja criar um novo plano? O atual será substituído.")) {
                        generateStudyPlan();
                      }
                    }}
                    disabled={isGeneratingPlan}
                    className="text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-2"
                  >
                    <Sparkles size={18} />
                    Atualizar Plano
                  </button>
                )}
              </div>

              {!studyPlan && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                        <Target size={20} className="text-blue-500" />
                        Minhas Metas Semanais
                      </h3>
                      
                      {studyGoals.length === 0 ? (
                        <div className="text-center py-10 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                          <p className="text-slate-400 dark:text-slate-600 italic">Nenhuma meta definida. Adicione matérias para começar.</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {studyGoals.map((goal) => (
                            <div key={goal.subject} className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm">
                                  {(() => {
                                    const subjectInfo = subjects.find(s => s.id === goal.subject);
                                    const IconComponent = subjectInfo ? ICON_MAP[subjectInfo.icon] : BookOpen;
                                    return <IconComponent className="text-blue-600" size={20} />;
                                  })()}
                                </div>
                                <span className="font-bold text-slate-700 dark:text-slate-200">{goal.subject}</span>
                              </div>
                              
                              <div className="flex items-center gap-4">
                                <div className="flex flex-col">
                                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Horas/Semana</label>
                                  <input 
                                    type="number" 
                                    min="1" 
                                    max="40"
                                    value={goal.hoursPerWeek}
                                    onChange={(e) => updateStudyGoal(goal.subject, { hoursPerWeek: parseInt(e.target.value) || 1 })}
                                    className="w-16 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-center font-bold text-blue-600"
                                  />
                                </div>
                                
                                <div className="flex flex-col">
                                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Prioridade</label>
                                  <select 
                                    value={goal.priority}
                                    onChange={(e) => updateStudyGoal(goal.subject, { priority: e.target.value as any })}
                                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm font-bold text-slate-700 dark:text-slate-200"
                                  >
                                    <option value="low">Baixa</option>
                                    <option value="medium">Média</option>
                                    <option value="high">Alta</option>
                                  </select>
                                </div>

                                <button 
                                  onClick={() => removeStudyGoal(goal.subject)}
                                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                        <h4 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Adicionar Matéria</h4>
                        <div className="flex flex-wrap gap-2">
                          {CORE_SUBJECTS.map((sub) => (
                            <button
                              key={sub}
                              onClick={() => addStudyGoal(sub as Subject)}
                              disabled={!!studyGoals.find(g => g.subject === sub)}
                              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border-2 ${
                                studyGoals.find(g => g.subject === sub)
                                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-700 border-transparent cursor-not-allowed'
                                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-100 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm'
                              }`}
                            >
                              <Plus size={14} className="inline mr-1" />
                              {sub}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 p-6 rounded-3xl border border-blue-100 dark:border-blue-900/30">
                      <h4 className="text-blue-700 dark:text-blue-400 font-bold mb-3 flex items-center gap-2">
                        <Lightbulb size={18} />
                        Como funciona?
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-2">
                        1. Defina quanto tempo pretende dedicar a cada matéria por semana.<br/>
                        2. Ajuste a prioridade de acordo com seu domínio no assunto.<br/>
                        3. A IA criará um cronograma equilibrado sugerindo horários e temas.
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-center">
                      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <Clock size={32} />
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Tempo Total</h4>
                      <p className="text-3xl font-extrabold text-blue-600 mt-1">
                        {studyGoals.reduce((acc, curr) => acc + curr.hoursPerWeek, 0)}h
                      </p>
                      <p className="text-xs text-slate-500 uppercase tracking-widest mt-1 font-bold">Por Semana</p>
                    </div>
                  </div>
                </div>
              )}

              {studyPlan && (
                <div className="space-y-8 pb-12">
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-xl">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="bg-blue-600 text-white p-3 rounded-2xl">
                        <Target size={24} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Seu Plano Semanal</h3>
                        <p className="text-blue-600 dark:text-blue-400 font-bold">{studyPlan.weeklyGoal}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {studyPlan.schedule.map((dayPlan, idx) => (
                        <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col h-full">
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center justify-between">
                            {dayPlan.day}
                            <Calendar size={16} className="text-slate-400" />
                          </h4>
                          <div className="space-y-4 flex-grow">
                            {dayPlan.sessions.map((session, sIdx) => (
                              <div key={sIdx} className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 group hover:border-blue-400 transition-colors">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full uppercase">
                                    {session.time}
                                  </span>
                                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{session.subject}</span>
                                </div>
                                <h5 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">{session.topic}</h5>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic">{session.activity}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-12 bg-blue-600 p-8 rounded-3xl text-white relative overflow-hidden">
                      <div className="relative z-10">
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                          <Sparkles size={24} />
                          Dicas do Tutor para esta semana
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {studyPlan.tips.map((tip, idx) => (
                            <li key={idx} className="flex items-start gap-2 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                              <span className="text-sm font-medium">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <BrainCircuit size={160} />
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <button 
                      onClick={() => setStudyPlan(null)}
                      className="text-slate-400 dark:text-slate-600 font-bold hover:text-red-500 transition-colors flex items-center gap-2 mx-auto"
                    >
                      <Trash2 size={18} />
                      Resetar Roteiro e Metas
                    </button>
                    <button
                      onClick={resetToDashboard}
                      className="mt-6 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 py-4 px-12 rounded-2xl font-bold text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center gap-2 mx-auto group shadow-sm active:scale-95"
                    >
                      <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform text-blue-500" />
                      Voltar para o Início
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {view === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
                    <History size={32} className="text-blue-600" />
                    Histórico do Tutor
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400">Suas perguntas e respostas salvas</p>
                </div>
                {chatHistory.length > 0 && (
                  <button
                    onClick={() => {
                      if(confirm("Deseja apagar todo o histórico?")) {
                        setChatHistory([]);
                        localStorage.removeItem('estudo_facil_history');
                      }
                    }}
                    className="text-sm text-red-500 hover:text-red-600 font-bold flex items-center gap-1"
                  >
                    <Trash2 size={16} />
                    Limpar Tudo
                  </button>
                )}
              </div>

              {chatHistory.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-center">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 dark:text-slate-700">
                    <MessageSquare size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Nenhum histórico ainda</h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                    Faça sua primeira pergunta ao Tutor IA na página inicial para começar a guardar seu histórico.
                  </p>
                  <div className="flex flex-col items-center gap-4">
                    <button 
                      onClick={resetToDashboard}
                      className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none"
                    >
                      Perguntar Agora
                    </button>
                    <button
                      onClick={resetToDashboard}
                      className="flex items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 font-bold transition-all"
                    >
                      <ChevronLeft size={20} />
                      Voltar para o Início
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                    {chatHistory.map((item) => (
                      <motion.div 
                        key={item.id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div 
                          className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                          onClick={() => {
                            setAiQuestion(item.question);
                            setAiResponse(item.answer);
                            setView('ai-response');
                          }}
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 shrink-0">
                              <MessageSquare size={20} />
                            </div>
                            <div className="truncate">
                              <p className="text-slate-900 dark:text-white font-bold truncate pr-4">{item.question}</p>
                              <p className="text-xs text-slate-400 dark:text-slate-500">
                                {new Date(item.timestamp).toLocaleString('pt-BR')}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => deleteHistoryItem(item.id, e)}
                              className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                            >
                              <X size={18} />
                            </button>
                            <ArrowRight size={18} className="text-slate-300" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="text-center pt-8 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={resetToDashboard}
                      className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 py-4 px-12 rounded-2xl font-bold text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center gap-2 mx-auto group shadow-sm active:scale-95"
                    >
                      <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform text-blue-500" />
                      Voltar para o Início
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-slate-200 dark:border-slate-800 mt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-slate-400 dark:text-slate-500 text-sm font-medium">
          <div className="flex items-center gap-2">
            <GraduationCap size={20} />
            <span>© 2026 EstudoFácil - Seu parceiro nos estudos</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Resumos</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Simulados</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Dicas</a>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
