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

export type ViewState = 'dashboard' | 'summary' | 'quiz' | 'result' | 'history' | 'ai-response' | 'roadmap';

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
