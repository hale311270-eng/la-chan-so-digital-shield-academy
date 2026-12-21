export type DiagramKey =
  | 'cia-triad'
  | 'threat-landscape'
  | 'password-layers'
  | 'mfa-flow'
  | 'data-lifecycle'
  | 'wifi-risk'
  | 'phishing-anatomy'
  | 'social-privacy'
  | 'backup-321'
  | 'ai-guardrails';

export interface LessonSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface RealWorldExample {
  title: string;
  scenario: string;
  lessonLearned: string;
}

export interface QuickCheck {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Lesson {
  id: string;
  chapterId: string;
  order: number;
  title: string;
  durationMin: number;
  summary: string;
  diagram: DiagramKey;
  sections: LessonSection[];
  realWorldExample: RealWorldExample;
  keyTakeaways: string[];
  quickCheck: QuickCheck;
}

export type ChapterCover =
  | { kind: 'image'; src: string; alt: string; focus?: 'top' | 'center' }
  | { kind: 'svg'; variant: 'privacy' | 'social' | 'device'; alt: string };

export interface Chapter {
  id: string;
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  level: 'Nhập môn' | 'Cơ bản' | 'Trung cấp';
  estimatedHours: string;
  description: string;
  objectives: string[];
  cover: ChapterCover;
  quizId: string;
  lessons: Lesson[];
}

export type QuizCategory = 'chapter' | 'comprehensive' | 'scenario' | 'final';

export interface QuizQuestion {
  id: string;
  prompt: string;
  context?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  chapterRef?: string;
}

export interface Quiz {
  id: string;
  title: string;
  category: QuizCategory;
  chapterId?: string;
  description: string;
  recommendedMin: number;
  passScore: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  category: QuizCategory;
  score: number;
  correctCount: number;
  totalCount: number;
  durationSec: number;
  passed: boolean;
  createdAtIso: string;
}

export interface ActivityItem {
  id: string;
  type: 'lesson' | 'lab' | 'quiz' | 'badge';
  title: string;
  detail: string;
  createdAtIso: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  requirement: string;
  tone: 'navy' | 'cyan' | 'emerald' | 'amber';
}

export type HandbookCategory =
  | 'Cảnh báo lừa đảo'
  | 'Kiến thức bảo mật'
  | 'Internet an toàn'
  | 'Tin tức an ninh mạng'
  | 'Cẩm nang sinh viên'
  | 'Infographic';

export interface HandbookArticle {
  id: string;
  title: string;
  category: HandbookCategory;
  readMin: number;
  summary: string;
  visual: ChapterCover | { kind: 'svg'; variant: 'infographic-phishing' | 'infographic-mfa' | 'privacy' | 'social' | 'device'; alt: string };
  sections: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
  checklist?: string[];
  infographicType?: 'phishing-5-signs' | 'mfa-comparison';
}
