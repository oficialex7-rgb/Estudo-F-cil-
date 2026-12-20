export type Subject = 'Matemática' | 'Português' | 'Ciências' | 'História' | 'Geografia' | 'Biologia' | 'Física' | 'Química' | 'Filosofia' | 'Sociologia' | 'Inglês' | 'Espanhol' | 'Artes' | 'Orientação de TCC';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Summary {
  title: string;
  content: string;
}

export interface SubjectData {
  id: Subject;
  icon: string;
  color: string;
  summaries: Summary[];
  questions: Question[];
}

export type ViewState = 'dashboard' | 'summary' | 'quiz' | 'result' | 'history' | 'ai-response' | 'roadmap' | 'subject-hub';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type ExamStyle = 'ENEM' | 'Vestibular' | 'Concurso' | 'Escolar';
export type StudyMode = '10' | '20' | '30' | 'full';
export type HubTab = 'learn' | 'formulas' | 'examples' | 'questions';

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface TopicFormula {
  name: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
}

export interface WorkedExample {
  title: string;
  difficulty: Difficulty;
  problem: string;
  steps: {
    label: string;
    explanation?: string;
    math?: string;
  }[];
  answer: string;
}

export type DiagramType =
  | 'quadratic-function'
  | 'pythagoras-trig'
  | 'circle-geometry'
  | 'spatial-volumes'
  | 'kinematics-graphs'
  | 'newton-forces'
  | 'wave-properties'
  | 'snell-refraction'
  | 'ohm-circuit';

export interface LearningTopic {
  id: string;
  moduleId: string;
  title: string;
  shortDesc: string;
  learn: {
    summary: string;
    keyPoints: string[];
    dailyExamples: string[];
    tip?: string;
  };
  formulas: TopicFormula[];
  examples: WorkedExample[];
  diagramType?: DiagramType;
}

export interface LearningModule {
  id: string;
  subject: 'Matemática' | 'Física';
  title: string;
  description: string;
  icon: string;
  accentClass: string;
  topics: LearningTopic[];
}

export interface RichQuestion {
  id: string;
  subject: 'Matemática' | 'Física';
  moduleId: string;
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  examStyle: ExamStyle;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  calculationSteps?: string[];
}

export interface QuizSessionResult {
  id: string;
  subject: 'Matemática' | 'Física';
  scopeLabel: string;
  moduleId?: string;
  topicId?: string;
  difficultyFilter: Difficulty | 'all';
  mode: StudyMode;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number;
  elapsedSeconds: number;
  timestamp: number;
  weakTopics: {
    topicId: string;
    topicTitle: string;
    moduleId: string;
    correct: number;
    total: number;
    accuracy: number;
  }[];
  wrongItems: {
    questionId: string;
    topicTitle: string;
    text: string;
    selectedOption: string;
    correctOption: string;
    explanation: string;
    calculationSteps?: string[];
  }[];
}

export interface ActiveQuizSession {
  subject: 'Matemática' | 'Física';
  scopeLabel: string;
  moduleId?: string;
  topicId?: string;
  difficultyFilter: Difficulty | 'all';
  mode: StudyMode;
  questionIds: string[];
  currentIndex: number;
  selectedOption: number | null;
  confirmedAnswers: Record<number, number>;
  elapsedSeconds: number;
  updatedAt: number;
}

export interface StudyGoal {
  subject: Subject;
  hoursPerWeek: number;
  priority: 'low' | 'medium' | 'high';
}

export interface StudyPlan {
  id: string;
  weeklyGoal: string;
  schedule: {
    day: string;
    sessions: {
      time: string;
      subject: Subject;
      topic: string;
      activity: string;
    }[];
  }[];
  tips: string[];
}

export interface ChatMessage {
  id: string;
  question: string;
  answer: string;
  timestamp: number;
}
