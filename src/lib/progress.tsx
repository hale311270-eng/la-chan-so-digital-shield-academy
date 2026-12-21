import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from './firebase';
import { CHAPTERS } from '../data/curriculum';
import type { ActivityItem, QuizAttempt } from '../data/types';

export interface ProgressSnapshot {
  displayName: string;
  faculty: string;
  completedLessonIds: string[];
  completedLabIds: string[];
  earnedBadgeIds: string[];
  solvedCtfIds: string[];
  ctfPoints: number;
  quizAttempts: QuizAttempt[];
  activities: ActivityItem[];
}

const EMPTY_PROGRESS: ProgressSnapshot = {
  displayName: 'Sinh viên khách',
  faculty: '',
  completedLessonIds: [],
  completedLabIds: [],
  earnedBadgeIds: [],
  solvedCtfIds: [],
  ctfPoints: 0,
  quizAttempts: [],
  activities: [],
};

// Clearly labeled illustrative sample dataset (NEVER written to a real user's Firestore)
export const DEMO_SAMPLE_PROGRESS: ProgressSnapshot = {
  displayName: 'Nguyễn Minh Anh (Mẫu minh họa)',
  faculty: 'Khoa Kinh tế – Dữ liệu mẫu',
  completedLessonIds: [
    'l1-1', 'l1-2', 'l1-3', 'l1-4',
    'l2-1', 'l2-2', 'l2-3', 'l2-4',
    'l4-1', 'l4-2', 'l4-3',
  ],
  completedLabIds: ['phishing', 'password', 'scam'],
  earnedBadgeIds: [
    'first-lesson',
    'foundation-master',
    'phishing-hunter',
    'password-architect',
    'lab-explorer',
    'quiz-achiever',
  ],
  solvedCtfIds: ['ctf-1', 'ctf-2', 'ctf-5'],
  ctfPoints: 300,
  quizAttempts: [
    {
      id: 'demo-a1',
      quizId: 'quiz-ch1',
      quizTitle: 'Kiểm tra Chương 1: Tổng quan An toàn thông tin',
      category: 'chapter',
      score: 100,
      correctCount: 5,
      totalCount: 5,
      durationSec: 215,
      passed: true,
      createdAtIso: 'Dữ liệu mẫu',
    },
    {
      id: 'demo-a2',
      quizId: 'quiz-ch2',
      quizTitle: 'Kiểm tra Chương 2: Bảo mật tài khoản',
      category: 'chapter',
      score: 80,
      correctCount: 4,
      totalCount: 5,
      durationSec: 260,
      passed: true,
      createdAtIso: 'Dữ liệu mẫu',
    },
  ],
  activities: [
    {
      id: 'demo-act-1',
      type: 'lab',
      title: 'Hoàn thành Lab: Tình huống lừa đảo trực tuyến',
      detail: 'Dữ liệu mẫu minh họa giao diện hồ sơ',
      createdAtIso: 'Mẫu',
    },
    {
      id: 'demo-act-2',
      type: 'quiz',
      title: 'Kiểm tra Chương 2: Đạt 80%',
      detail: '4/5 câu đúng (Dữ liệu mẫu)',
      createdAtIso: 'Mẫu',
    },
    {
      id: 'demo-act-3',
      type: 'lesson',
      title: 'Hoàn thành bài: Phishing – Tấn công giả mạo trực tuyến',
      detail: 'Chương 4: An toàn trên Internet',
      createdAtIso: 'Mẫu',
    },
  ],
};

const STORAGE_KEY = 'lachanso_guest_progress_v1';

function readGuestProgress(): ProgressSnapshot {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressSnapshot>;
    return {
      displayName: typeof parsed.displayName === 'string' && parsed.displayName.trim() ? parsed.displayName.slice(0, 80) : 'Sinh viên khách',
      faculty: typeof parsed.faculty === 'string' ? parsed.faculty.slice(0, 100) : '',
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds.slice(0, 64) : [],
      completedLabIds: Array.isArray(parsed.completedLabIds) ? parsed.completedLabIds.slice(0, 32) : [],
      earnedBadgeIds: Array.isArray(parsed.earnedBadgeIds) ? parsed.earnedBadgeIds.slice(0, 32) : [],
      solvedCtfIds: Array.isArray(parsed.solvedCtfIds) ? parsed.solvedCtfIds.slice(0, 32) : [],
      ctfPoints: typeof parsed.ctfPoints === 'number' && parsed.ctfPoints >= 0 ? Math.min(10000, Math.round(parsed.ctfPoints)) : 0,
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts.slice(0, 30) : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities.slice(0, 30) : [],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function writeGuestProgress(data: ProgressSnapshot) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

function computeBadges(p: ProgressSnapshot): string[] {
  const earned = new Set<string>(p.earnedBadgeIds);
  if (p.completedLessonIds.length >= 1) earned.add('first-lesson');
  const ch1Ids = CHAPTERS[0]?.lessons.map((l) => l.id) ?? [];
  if (ch1Ids.length > 0 && ch1Ids.every((id) => p.completedLessonIds.includes(id))) {
    earned.add('foundation-master');
  }
  if (p.completedLessonIds.length >= 16) earned.add('halfway-scholar');
  if (p.completedLabIds.includes('phishing')) earned.add('phishing-hunter');
  if (p.completedLabIds.includes('password')) earned.add('password-architect');
  if (p.completedLabIds.length >= 3) earned.add('lab-explorer');
  if (p.quizAttempts.some((a) => a.score >= 70)) earned.add('quiz-achiever');
  if (p.quizAttempts.some((a) => a.quizId === 'quiz-final' && a.score >= 70)) {
    earned.add('digital-shield-grad');
  }
  return Array.from(earned).slice(0, 32);
}

function formatIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export interface ProgressContextValue {
  user: User | null;
  authReady: boolean;
  loadingCloud: boolean;
  isDemoPreview: boolean;
  setDemoPreview: (enabled: boolean) => void;
  progress: ProgressSnapshot;
  authModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  toggleLessonComplete: (lessonId: string, lessonTitle: string, chapterTitle: string) => Promise<boolean>;
  markLabComplete: (labId: string, labTitle: string) => Promise<void>;
  recordCtfSolve: (challengeId: string, challengeTitle: string, points: number) => Promise<void>;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'createdAtIso'>) => Promise<QuizAttempt>;
  updateProfileInfo: (displayName: string, faculty: string) => Promise<void>;
  resetGuestProgress: () => void;
  submitContactMessage: (payload: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  }) => Promise<{ savedToCloud: boolean; referenceId: string }>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [realProgress, setRealProgress] = useState<ProgressSnapshot>(() => readGuestProgress());
  const [isDemoPreview, setDemoPreview] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const loadCloudUser = useCallback(async (u: User) => {
    setLoadingCloud(true);
    const userRef = doc(db, 'users', u.uid);
    try {
      const snap = await getDoc(userRef);
      const guest = readGuestProgress();
      if (!snap.exists()) {
        const mergedLessons = Array.from(new Set(guest.completedLessonIds)).slice(0, 64);
        const mergedLabs = Array.from(new Set(guest.completedLabIds)).slice(0, 32);
        const mergedCtf = Array.from(new Set(guest.solvedCtfIds)).slice(0, 32);
        const base: ProgressSnapshot = {
          displayName: (u.displayName || 'Sinh viên Lá Chắn Số').slice(0, 80),
          faculty: guest.faculty.slice(0, 100),
          completedLessonIds: mergedLessons,
          completedLabIds: mergedLabs,
          earnedBadgeIds: [],
          solvedCtfIds: mergedCtf,
          ctfPoints: Math.min(10000, guest.ctfPoints),
          quizAttempts: [],
          activities: [],
        };
        base.earnedBadgeIds = computeBadges(base);
        const safePhoto = u.photoURL && u.photoURL.startsWith('https://') ? u.photoURL.slice(0, 500) : '';
        await setDoc(userRef, {
          uid: u.uid,
          displayName: base.displayName,
          email: (u.email || '').slice(0, 160),
          photoURL: safePhoto,
          faculty: base.faculty,
          completedLessonIds: base.completedLessonIds,
          completedLabIds: base.completedLabIds,
          earnedBadgeIds: base.earnedBadgeIds,
          solvedCtfIds: base.solvedCtfIds,
          ctfPoints: base.ctfPoints,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setRealProgress(base);
      } else {
        const data = snap.data();
        const attemptsQ = query(
          collection(db, 'users', u.uid, 'quizAttempts'),
          where('uid', '==', u.uid),
          limit(30),
        );
        const activitiesQ = query(
          collection(db, 'users', u.uid, 'activities'),
          where('uid', '==', u.uid),
          limit(30),
        );
        const [attemptsSnap, activitiesSnap] = await Promise.all([getDocs(attemptsQ), getDocs(activitiesQ)]);
        const quizAttempts: QuizAttempt[] = attemptsSnap.docs
          .map((d) => {
            const a = d.data();
            return {
              id: d.id,
              quizId: String(a.quizId ?? ''),
              quizTitle: String(a.quizTitle ?? ''),
              category: a.category,
              score: Number(a.score ?? 0),
              correctCount: Number(a.correctCount ?? 0),
              totalCount: Number(a.totalCount ?? 1),
              durationSec: Number(a.durationSec ?? 0),
              passed: Boolean(a.passed),
              createdAtIso: formatIso(a.createdAt),
            };
          })
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
        const activities: ActivityItem[] = activitiesSnap.docs
          .map((d) => {
            const act = d.data();
            return {
              id: d.id,
              type: act.type,
              title: String(act.title ?? ''),
              detail: String(act.detail ?? ''),
              createdAtIso: formatIso(act.createdAt),
            };
          })
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
        setRealProgress({
          displayName: String(data.displayName ?? u.displayName ?? 'Sinh viên').slice(0, 80),
          faculty: String(data.faculty ?? '').slice(0, 100),
          completedLessonIds: Array.isArray(data.completedLessonIds) ? data.completedLessonIds : [],
          completedLabIds: Array.isArray(data.completedLabIds) ? data.completedLabIds : [],
          earnedBadgeIds: Array.isArray(data.earnedBadgeIds) ? data.earnedBadgeIds : [],
          solvedCtfIds: Array.isArray(data.solvedCtfIds) ? data.solvedCtfIds : [],
          ctfPoints: Number(data.ctfPoints ?? 0),
          quizAttempts,
          activities,
        });
      }
      setDemoPreview(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${u.uid}`);
    } finally {
      setLoadingCloud(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        loadCloudUser(nextUser).catch((err) => {
          console.error('Failed to sync cloud progress:', err);
          setLoadingCloud(false);
        });
      } else {
        setRealProgress(readGuestProgress());
      }
    });
    return unsub;
  }, [loadCloudUser]);

  const persistProgressUpdate = useCallback(
    async (
      next: ProgressSnapshot,
      newActivity?: { type: ActivityItem['type']; title: string; detail: string },
    ) => {
      const withBadges: ProgressSnapshot = {
        ...next,
        earnedBadgeIds: computeBadges(next),
      };
      if (newActivity) {
        withBadges.activities = [
          {
            id: `local-${Date.now()}`,
            type: newActivity.type,
            title: newActivity.title.slice(0, 180),
            detail: newActivity.detail.slice(0, 240),
            createdAtIso: new Date().toISOString(),
          },
          ...withBadges.activities,
        ].slice(0, 30);
      }

      setRealProgress(withBadges);

      if (!user) {
        writeGuestProgress(withBadges);
        return;
      }

      const userPath = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          completedLessonIds: withBadges.completedLessonIds.slice(0, 64),
          completedLabIds: withBadges.completedLabIds.slice(0, 32),
          earnedBadgeIds: withBadges.earnedBadgeIds.slice(0, 32),
          solvedCtfIds: withBadges.solvedCtfIds.slice(0, 32),
          ctfPoints: Math.min(10000, Math.max(0, Math.round(withBadges.ctfPoints))),
          updatedAt: serverTimestamp(),
        });
        if (newActivity) {
          await addDoc(collection(db, 'users', user.uid, 'activities'), {
            uid: user.uid,
            type: newActivity.type,
            title: newActivity.title.slice(0, 180),
            detail: newActivity.detail.slice(0, 240),
            createdAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    },
    [user],
  );

  const toggleLessonComplete = useCallback(
    async (lessonId: string, lessonTitle: string, chapterTitle: string): Promise<boolean> => {
      if (isDemoPreview) setDemoPreview(false);
      const exists = realProgress.completedLessonIds.includes(lessonId);
      const updated = exists
        ? realProgress.completedLessonIds.filter((id) => id !== lessonId)
        : [...realProgress.completedLessonIds, lessonId].slice(0, 64);
      await persistProgressUpdate(
        { ...realProgress, completedLessonIds: updated },
        exists ? undefined : { type: 'lesson', title: `Hoàn thành bài: ${lessonTitle}`, detail: chapterTitle },
      );
      return !exists;
    },
    [isDemoPreview, persistProgressUpdate, realProgress],
  );

  const markLabComplete = useCallback(
    async (labId: string, labTitle: string) => {
      if (isDemoPreview) setDemoPreview(false);
      if (realProgress.completedLabIds.includes(labId)) return;
      const updated = [...realProgress.completedLabIds, labId].slice(0, 32);
      await persistProgressUpdate(
        { ...realProgress, completedLabIds: updated },
        { type: 'lab', title: `Hoàn thành Lab: ${labTitle}`, detail: 'Phòng thực hành an toàn số' },
      );
    },
    [isDemoPreview, persistProgressUpdate, realProgress],
  );

  const recordCtfSolve = useCallback(
    async (challengeId: string, challengeTitle: string, points: number) => {
      if (isDemoPreview) setDemoPreview(false);
      if (realProgress.solvedCtfIds.includes(challengeId)) return;
      const updatedCtf = [...realProgress.solvedCtfIds, challengeId].slice(0, 32);
      const nextPoints = Math.min(10000, realProgress.ctfPoints + Math.round(points));
      const updatedLabs =
        updatedCtf.length >= 2 && !realProgress.completedLabIds.includes('ctf')
          ? [...realProgress.completedLabIds, 'ctf'].slice(0, 32)
          : realProgress.completedLabIds;
      await persistProgressUpdate(
        {
          ...realProgress,
          solvedCtfIds: updatedCtf,
          ctfPoints: nextPoints,
          completedLabIds: updatedLabs,
        },
        { type: 'lab', title: `Giải thử thách CTF: ${challengeTitle}`, detail: `+${points} điểm` },
      );
    },
    [isDemoPreview, persistProgressUpdate, realProgress],
  );

  const recordQuizAttempt = useCallback(
    async (attempt: Omit<QuizAttempt, 'id' | 'createdAtIso'>): Promise<QuizAttempt> => {
      if (isDemoPreview) setDemoPreview(false);
      const entry: QuizAttempt = {
        ...attempt,
        id: `att-${Date.now()}`,
        createdAtIso: new Date().toISOString(),
      };
      const next: ProgressSnapshot = {
        ...realProgress,
        quizAttempts: [entry, ...realProgress.quizAttempts].slice(0, 30),
      };

      if (user) {
        const attemptsPath = `users/${user.uid}/quizAttempts`;
        try {
          const docRef = await addDoc(collection(db, 'users', user.uid, 'quizAttempts'), {
            uid: user.uid,
            quizId: attempt.quizId.slice(0, 64),
            quizTitle: attempt.quizTitle.slice(0, 160),
            category: attempt.category,
            score: Math.min(100, Math.max(0, Math.round(attempt.score))),
            correctCount: Math.max(0, Math.round(attempt.correctCount)),
            totalCount: Math.max(1, Math.round(attempt.totalCount)),
            durationSec: Math.min(14400, Math.max(0, Math.round(attempt.durationSec))),
            passed: Boolean(attempt.passed),
            createdAt: serverTimestamp(),
          });
          entry.id = docRef.id;
          next.quizAttempts[0] = entry;
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, attemptsPath);
        }
      }

      await persistProgressUpdate(next, {
        type: 'quiz',
        title: `${attempt.quizTitle}: ${attempt.score}%`,
        detail: `${attempt.correctCount}/${attempt.totalCount} câu đúng`,
      });
      return entry;
    },
    [isDemoPreview, persistProgressUpdate, realProgress, user],
  );

  const updateProfileInfo = useCallback(
    async (displayName: string, faculty: string) => {
      const cleanName = displayName.trim().slice(0, 80);
      const cleanFaculty = faculty.trim().slice(0, 100);
      if (!cleanName) return;
      const next = { ...realProgress, displayName: cleanName, faculty: cleanFaculty };
      setRealProgress(next);
      if (!user) {
        writeGuestProgress(next);
        return;
      }
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          displayName: cleanName,
          faculty: cleanFaculty,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [realProgress, user],
  );

  const resetGuestProgress = useCallback(() => {
    if (user) return;
    setRealProgress(EMPTY_PROGRESS);
    writeGuestProgress(EMPTY_PROGRESS);
    setDemoPreview(false);
  }, [user]);

  const submitContactMessage = useCallback(
    async (payload: { fullName: string; email: string; subject: string; message: string }) => {
      const clean = {
        fullName: payload.fullName.trim().slice(0, 100),
        email: payload.email.trim().slice(0, 160),
        subject: payload.subject.trim().slice(0, 140),
        message: payload.message.trim().slice(0, 2000),
      };
      if (user) {
        try {
          const ref = await addDoc(collection(db, 'contactMessages'), {
            uid: user.uid,
            ...clean,
            createdAt: serverTimestamp(),
          });
          return { savedToCloud: true, referenceId: ref.id.slice(0, 8).toUpperCase() };
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, 'contactMessages');
        }
      }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clean),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; message?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'Không thể gửi tin nhắn. Vui lòng kiểm tra lại thông tin.');
      }
      return { savedToCloud: false, referenceId: data.referenceId || 'LCS-PREVIEW' };
    },
    [user],
  );

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
    setAuthModalOpen(false);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      user,
      authReady,
      loadingCloud,
      isDemoPreview,
      setDemoPreview,
      progress: isDemoPreview ? DEMO_SAMPLE_PROGRESS : realProgress,
      authModalOpen,
      openAuthModal: () => setAuthModalOpen(true),
      closeAuthModal: () => setAuthModalOpen(false),
      signInWithGoogle,
      signOutUser,
      toggleLessonComplete,
      markLabComplete,
      recordCtfSolve,
      recordQuizAttempt,
      updateProfileInfo,
      resetGuestProgress,
      submitContactMessage,
    }),
    [
      authModalOpen,
      authReady,
      isDemoPreview,
      loadingCloud,
      markLabComplete,
      realProgress,
      recordCtfSolve,
      recordQuizAttempt,
      resetGuestProgress,
      signInWithGoogle,
      signOutUser,
      submitContactMessage,
      toggleLessonComplete,
      updateProfileInfo,
      user,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
