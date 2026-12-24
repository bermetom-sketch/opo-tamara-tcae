export type BlockId = 'general' | 'normativa' | 'especifico';
export type TopicStatus = 'pending' | 'studying' | 'reviewing' | 'mastered';
export type ExamTurn = 'libre' | 'interna';
export type TestMode = 'simulacro' | 'rapido' | 'tema' | 'bloque' | 'refuerzo';
export type LangLevel = 'none' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface DriveVideo {
  id: string;
  title: string;
  professor: string;
  part: string;
  sizeMB: number;
  url: string;
}

export interface DrivePdf {
  id: string;
  title: string;
  kind?: string;
  url: string;
}

export interface VideoTip {
  timestamp: string;
  seconds: number;
  professor: string;
  driveId: string;
  highlight: string;
  category: 'trampa' | 'clave' | 'mnemotecnica';
}

export interface TopicVideoSummary {
  topicId: number;
  professor: string;
  driveId: string;
  durationMin: number;
  summary: string;
  tips: VideoTip[];
}

export interface TopicLawRef {
  code: string;
  date: string;
  published?: string;
  fullTitle: string;
  scope?: string;
  memoryHook?: string;
}

export interface TopicDefinition {
  id: number;
  officialCode: string;
  block: BlockId;
  title: string;
  shortTitle: string;
  officialDescription: string;
  priority: 'esencial' | 'alta' | 'media';
  updateAlert?: string;
  laws?: TopicLawRef[];
  keyPoints: string[];
  examTraps: string[];
}

export interface Question {
  id: string;
  topicId: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  source: string;
  explanation?: string;
  updatedOfficial?: boolean;
  imageUrl?: string;
  imageAlt?: string;
}

export interface Flashcard {
  id: string;
  topicId: number;
  front: string;
  back: string;
  mnemonic: string;
  tag: 'cifra' | 'concepto' | 'normativa' | 'escala' | 'tecnica' | 'video';
  isCustom?: boolean;
  imageUrl?: string;
  imageAlt?: string;
}

export interface StudyProfile {
  ownerId: string;
  displayName: string;
  streakDays: number;
  bestStreak: number;
  lastStudyDate: string;
  dailyGoalQuestions: number;
  targetScore: number;
  examTurn: ExamTurn;
  totalXP: number;
  baremoMonthsSNS: number;
  baremoMonthsOther: number;
  baremoCoursesPts: number;
  baremoValenciano: LangLevel;
  baremoIdiomas: LangLevel;
  updatedAt: number;
}

export interface TopicProgress {
  ownerId: string;
  topicId: number;
  status: TopicStatus;
  confidence: number;
  rounds: number;
  minutesStudied: number;
  notes: string;
  updatedAt: number;
}

export interface TestAttempt {
  id?: string;
  ownerId: string;
  mode: TestMode;
  label: string;
  topicId: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netScore150: number;
  passed: boolean;
  durationSeconds: number;
  wrongQuestionIds: string[];
  createdAt: number;
}

export interface MistakeCard {
  id?: string;
  ownerId: string;
  questionId: string;
  topicId: number;
  failCount: number;
  consecutiveCorrect: number;
  box: number;
  mastered: boolean;
  lastSelectedOption: number;
  nextReviewAt: number;
  updatedAt: number;
}

export interface FlashcardProgress {
  id?: string;
  ownerId: string;
  cardId: string;
  topicId: number;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  status: 'new' | 'learning' | 'mastered';
  nextReviewAt: number;
  updatedAt: number;
}

export interface CustomFlashcard {
  id?: string;
  ownerId: string;
  topicId: number;
  front: string;
  back: string;
  mnemonic: string;
  createdAt: number;
  updatedAt: number;
}
