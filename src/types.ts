export type Subject = 'Matemática' | 'Português' | 'História' | 'Geografia' | 'Biologia' | 'Física' | 'Química' | 'Filosofia' | 'Sociologia' | 'Inglês';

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

export type ViewState = 'dashboard' | 'summary' | 'quiz' | 'result';
