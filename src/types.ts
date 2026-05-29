export interface QuizAttempt {
  id: string;
  date: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
}

export interface StudentProgress {
  progressPercentage: number;
  unlockedBadges: string[];
  attemptsHistory: QuizAttempt[];
  studentName?: string;
  studentClass?: string;
  visitedSections: string[]; // e.g. "beranda", "materi", "contoh", "kuis", "sertifikat"
}

export interface Question {
  id: number;
  textContext?: string; // Optional context like Ihsan's or Daniel's reading
  question: string;
  options: string[];
  answer: string | string[]; // Can be single string or array of strings for multi-answer
  isMultipleChoice: boolean; // Is it multi-select (choose more than one)
}
