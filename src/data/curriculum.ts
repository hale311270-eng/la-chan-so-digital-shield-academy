import { CHAPTERS_1_TO_4 } from './chapters1to4';
import { CHAPTERS_5_TO_7 } from './chapters5to7';
import type { Chapter, Lesson } from './types';

export const CHAPTERS: Chapter[] = [...CHAPTERS_1_TO_4, ...CHAPTERS_5_TO_7];

export const ALL_LESSONS: Lesson[] = CHAPTERS.flatMap((c) => c.lessons);

export const TOTAL_CHAPTERS = CHAPTERS.length;
export const TOTAL_LESSONS = ALL_LESSONS.length;

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function getLessonById(id: string): { chapter: Chapter; lesson: Lesson } | undefined {
  for (const chapter of CHAPTERS) {
    const lesson = chapter.lessons.find((l) => l.id === id);
    if (lesson) return { chapter, lesson };
  }
  return undefined;
}

export function getAdjacentLessons(lessonId: string): { prev: Lesson | null; next: Lesson | null } {
  const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_LESSONS[idx - 1] : null,
    next: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null,
  };
}
