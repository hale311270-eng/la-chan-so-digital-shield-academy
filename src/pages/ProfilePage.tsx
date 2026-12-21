import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Compass,
  Eye,
  FlaskConical,
  HardDrive,
  KeyRound,
  LogIn,
  LogOut,
  MailWarning,
  Pencil,
  Printer,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { BADGES } from '../data/badges';
import { CHAPTERS, TOTAL_LESSONS } from '../data/curriculum';
import { TOTAL_LAB_MODULES } from '../data/labsData';
import type { ActivityItem, BadgeDef } from '../data/types';
import { useProgress } from '../lib/progress';
import { Link, useRouter } from '../lib/router';
import { useToast } from '../lib/toast';

type ProfileTab = 'progress' | 'roadmap' | 'badges' | 'certificate';

const TABS: Array<{ id: ProfileTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'progress', label: 'Tiến độ học tập', icon: TrendingUp },
  { id: 'roadmap', label: 'Lộ trình cá nhân', icon: Compass },
  { id: 'badges', label: 'Thành tích & huy hiệu', icon: Award },
  { id: 'certificate', label: 'Chứng nhận hoàn thành', icon: ShieldCheck },
];

const ROADMAP_STAGES = [
  {
    step: 1,
    title: 'Giai đoạn 1: Xây nền tảng tư duy an toàn số',
    summary: 'Hiểu khái niệm cốt lõi, mô hình CIA và bức tranh rủi ro trực tuyến đối với sinh viên.',
    chapterIds: ['ch1'],
    labLink: null,
    labLabel: null,
  },
  {
    step: 2,
    title: 'Giai đoạn 2: Khóa chặt tài khoản & dữ liệu cá nhân',
    summary: 'Thiết lập cụm mật khẩu mạnh, bật xác thực đa yếu tố và kiểm soát dấu vết dữ liệu.',
    chapterIds: ['ch2', 'ch3'],
    labLink: '/labs/password',
    labLabel: 'Thực hành Lab Kiểm tra mật khẩu',
  },
  {
    step: 3,
    title: 'Giai đoạn 3: Phòng vệ trên Internet & mạng xã hội',
    summary: 'Nhận diện email/tin nhắn giả mạo, lướt web an toàn và bảo vệ danh tính mạng xã hội.',
    chapterIds: ['ch4', 'ch5'],
    labLink: '/labs/phishing',
    labLabel: 'Thực hành Lab Email lừa đảo',
  },
  {
    step: 4,
    title: 'Giai đoạn 4: Bảo mật thiết bị & làm chủ kỷ nguyên AI',
    summary: 'Cập nhật hệ thống, sao lưu dữ liệu 3-2-1 và sử dụng AI tạo sinh an toàn, có trách nhiệm.',
    chapterIds: ['ch6', 'ch7'],
    labLink: '/labs/incident',
    labLabel: 'Thực hành Lab Xử lý sự cố',
  },
] as const;

function getBadgeIcon(id: string) {
  switch (id) {
    case 'first-lesson':
      return BookOpen;
    case 'foundation-master':
      return ShieldCheck;
    case 'halfway-scholar':
      return Compass;
    case 'phishing-hunter':
      return MailWarning;
    case 'password-architect':
      return KeyRound;
    case 'lab-explorer':
      return FlaskConical;
    case 'quiz-achiever':
      return ClipboardCheck;
    case 'digital-shield-grad':
      return Award;
    default:
      return Award;
  }
}

function getBadgeToneClasses(tone: BadgeDef['tone'], unlocked: boolean) {
  if (!unlocked) return 'bg-slate-100 text-slate-400 border-slate-200';
  switch (tone) {
    case 'cyan':
      return 'bg-sky-50 text-[#0284C7] border-sky-200';
    case 'emerald':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'amber':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    default:
      return 'bg-[#0B1F3A] text-cyan-300 border-[#0B1F3A]';
  }
}

function formatDateLabel(raw: string): string {
  if (!raw || raw.length < 10 || !raw.includes('-')) return raw;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function getInitials(name: string): string {
  const parts = name.replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getActivityIcon(type: ActivityItem['type']) {
  switch (type) {
    case 'lesson':
      return BookOpen;
    case 'lab':
      return FlaskConical;
    case 'quiz':
      return ClipboardCheck;
    default:
      return Award;
  }
}

export function ProfilePage() {
  const { params, navigate } = useRouter();
  const { showToast } = useToast();
  const {
    user,
    loadingCloud,
    isDemoPreview,
    setDemoPreview,
    progress,
    openAuthModal,
    signOutUser,
    updateProfileInfo,
    resetGuestProgress,
  } = useProgress();

  const rawTab = params.get('tab');
  const activeTab: ProfileTab =
    rawTab === 'roadmap' || rawTab === 'badges' || rawTab === 'certificate' ? rawTab : 'progress';

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(progress.displayName);
  const [facultyInput, setFacultyInput] = useState(progress.faculty);
  const [savingProfile, setSavingProfile] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setNameInput(progress.displayName);
    setFacultyInput(progress.faculty);
    if (isDemoPreview) setEditing(false);
  }, [progress.displayName, progress.faculty, isDemoPreview]);

  const setTab = (tab: ProfileTab) => {
    navigate(`/profile?tab=${tab}`, { replace: true });
  };

  const completedLessonsCount = progress.completedLessonIds.length;
  const completedLabsCount = progress.completedLabIds.length;
  const lessonPercent = TOTAL_LESSONS > 0 ? Math.round((completedLessonsCount / TOTAL_LESSONS) * 100) : 0;

  const requiredLessonsForCert = Math.ceil(TOTAL_LESSONS * 0.7);
  const bestFinalAttempt = useMemo(() => {
    const finals = progress.quizAttempts.filter((a) => a.quizId === 'quiz-final');
    if (finals.length === 0) return null;
    return finals.reduce((best, cur) => (cur.score > best.score ? cur : best), finals[0]);
  }, [progress.quizAttempts]);

  const meetsLessonReq = completedLessonsCount >= requiredLessonsForCert;
  const meetsFinalReq = Boolean(bestFinalAttempt && bestFinalAttempt.score >= 70);
  const isEligibleReal = !isDemoPreview && meetsLessonReq && meetsFinalReq;

  const ringRadius = 48;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - lessonPercent / 100);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    if (cleanName.length < 2) {
      showToast('Vui lòng nhập họ tên tối thiểu 2 ký tự.', 'error');
      return;
    }
    setSavingProfile(true);
    try {
      await updateProfileInfo(cleanName, facultyInput.trim());
      setEditing(false);
      showToast('Đã cập nhật thông tin hồ sơ học tập.', 'success');
    } catch {
      showToast('Không thể lưu thông tin hồ sơ lúc này.', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleResetGuest = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetGuestProgress();
    setConfirmReset(false);
    showToast('Đã đặt lại toàn bộ tiến độ khách trên trình duyệt.', 'info');
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      showToast('Đã đăng xuất khỏi tài khoản.', 'info');
    } catch {
      showToast('Không thể đăng xuất lúc này.', 'error');
    }
  };

  const todayLabel = new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const safeAvatarUrl =
    !isDemoPreview && user?.photoURL && user.photoURL.startsWith('https://') ? user.photoURL : null;

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-16">
      {/* Top status bar & header */}
      <section className="no-print bg-[#0B1F3A] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {isDemoPreview ? (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-amber-400/50 bg-amber-500/15 px-4 py-3 text-sm text-amber-100">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Đang xem dữ liệu mẫu minh họa (không phải dữ liệu thật của bạn). Các số liệu này không được lưu vào tài khoản.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDemoPreview(false)}
                className="shrink-0 self-start sm:self-center rounded-md bg-amber-300 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-200 transition-colors"
              >
                Quay lại dữ liệu của tôi
              </button>
            </div>
          ) : user ? (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-sky-400/30 bg-white/5 px-4 py-3 text-sm text-sky-100">
              <div className="flex items-center gap-2.5 min-w-0">
                <Cloud className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {loadingCloud
                    ? 'Đang đồng bộ tiến độ từ đám mây...'
                    : `Đã đồng bộ tài khoản đám mây · ${user.email ?? 'Google Account'}`}
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Đăng xuất
              </button>
            </div>
          ) : (
            <div className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <HardDrive className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Chế độ khách: tiến độ học tập đang lưu cục bộ trên trình duyệt này. Đăng nhập Google để đồng bộ nhiều thiết bị.
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0284C7] px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 transition-colors"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Đăng nhập đồng bộ
                </button>
                <button
                  type="button"
                  onClick={() => setDemoPreview(true)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Xem dữ liệu mẫu minh họa
                </button>
              </div>
            </div>
          )}

          {/* Learner identity */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              {safeAvatarUrl ? (
                <img
                  src={safeAvatarUrl}
                  alt={progress.displayName}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-full object-cover border-2 border-cyan-400/50 shrink-0"
                />
              ) : (
                <div className="h-16 w-16 rounded-full bg-[#102B50] border-2 border-cyan-400/40 flex items-center justify-center text-lg font-bold text-cyan-300 shrink-0">
                  {getInitials(progress.displayName)}
                </div>
              )}
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-300">
                  Hành trình học tập
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {progress.displayName}
                </h1>
                <p className="mt-1 text-sm text-sky-100/80">
                  {progress.faculty || 'Chưa cập nhật khoa / ngành học'}
                  <span className="mx-2 text-sky-300/50">·</span>
                  <span className="tabular-nums">
                    {completedLessonsCount}/{TOTAL_LESSONS} bài học
                  </span>
                  <span className="mx-2 text-sky-300/50">·</span>
                  <span className="tabular-nums">
                    {progress.earnedBadgeIds.length}/{BADGES.length} huy hiệu
                  </span>
                </p>
              </div>
            </div>

            {!isDemoPreview && !editing && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Pencil className="h-4 w-4" />
                  Chỉnh sửa hồ sơ
                </button>
                {!user && (
                  <button
                    type="button"
                    onClick={handleResetGuest}
                    onBlur={() => setConfirmReset(false)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                      confirmReset
                        ? 'border-red-400 bg-red-600 text-white hover:bg-red-700'
                        : 'border-white/20 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <RotateCcw className="h-4 w-4" />
                    {confirmReset ? 'Nhấn lại để xác nhận xóa' : 'Đặt lại tiến độ khách'}
                  </button>
                )}
              </div>
            )}
          </div>

          {editing && !isDemoPreview && (
            <form
              onSubmit={handleSaveProfile}
              className="mt-6 rounded-xl border border-white/15 bg-[#102B50]/80 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
            >
              <div>
                <label htmlFor="profile-name" className="block text-xs font-medium text-sky-100 mb-1.5">
                  Họ và tên hiển thị
                </label>
                <input
                  id="profile-name"
                  type="text"
                  maxLength={80}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full rounded-lg border border-white/20 bg-[#0B1F3A] px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  placeholder="Ví dụ: Nguyễn Văn An"
                  required
                />
              </div>
              <div>
                <label htmlFor="profile-faculty" className="block text-xs font-medium text-sky-100 mb-1.5">
                  Khoa / Ngành học (tùy chọn)
                </label>
                <input
                  id="profile-faculty"
                  type="text"
                  maxLength={100}
                  value={facultyInput}
                  onChange={(e) => setFacultyInput(e.target.value)}
                  className="w-full rounded-lg border border-white/20 bg-[#0B1F3A] px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  placeholder="Ví dụ: Khoa Quản trị Kinh doanh"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-60 transition-colors"
                >
                  <Check className="h-4 w-4" />
                  {savingProfile ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setNameInput(progress.displayName);
                    setFacultyInput(progress.faculty);
                  }}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/20 px-3 py-2 text-sm text-slate-200 hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                  Hủy
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Tabs navigation */}
      <div className="no-print bg-white border-b border-slate-200 sticky top-14 lg:top-16 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Các mục hồ sơ học tập" className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTab(tab.id)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#0284C7] text-[#0B1F3A]'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-[#0284C7]' : 'text-slate-400'}`} aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'progress' && (
          <div className="space-y-8 animate-fade-up">
            {/* Overview ring + KPIs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex items-center gap-6">
                <div className="relative h-28 w-28 shrink-0">
                  <svg viewBox="0 0 120 120" className="h-28 w-28 -rotate-90" aria-hidden="true">
                    <circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="10"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-[stroke-dashoffset] duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-[#0B1F3A] tabular-nums">{lessonPercent}%</span>
                    <span className="text-[11px] text-slate-500">chương trình</span>
                  </div>
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0B1F3A]">Tổng quan hoàn thành</h2>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    Bạn đã hoàn thành{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">{completedLessonsCount}</span> /{' '}
                    <span className="tabular-nums">{TOTAL_LESSONS}</span> bài học trong 7 chương nền tảng.
                  </p>
                  <Link
                    to="/courses"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0284C7] hover:text-[#0B1F3A] transition-colors"
                  >
                    Tiếp tục học
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                  <BookOpen className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
                  <div className="mt-4">
                    <p className="text-2xl font-bold text-[#0B1F3A] tabular-nums">
                      {completedLessonsCount}/{TOTAL_LESSONS}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">Bài đã hoàn thành</p>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                  <FlaskConical className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
                  <div className="mt-4">
                    <p className="text-2xl font-bold text-[#0B1F3A] tabular-nums">
                      {completedLabsCount}/{TOTAL_LAB_MODULES}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">Mô-đun thực hành</p>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                  <ShieldCheck className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
                  <div className="mt-4">
                    <p className="text-2xl font-bold text-[#0B1F3A] tabular-nums">{progress.ctfPoints}</p>
                    <p className="mt-1 text-xs text-slate-600">Điểm thử thách CTF</p>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                  <ClipboardCheck className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
                  <div className="mt-4">
                    <p className="text-2xl font-bold text-[#0B1F3A] tabular-nums">{progress.quizAttempts.length}</p>
                    <p className="mt-1 text-xs text-slate-600">Lượt làm kiểm tra</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chapter-by-chapter progress */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0B1F3A]">Tiến độ theo từng chương</h2>
                <span className="text-xs text-slate-500 tabular-nums">{CHAPTERS.length} chương</span>
              </div>
              <div className="divide-y divide-slate-200">
                {CHAPTERS.map((chapter) => {
                  const total = chapter.lessons.length;
                  const done = chapter.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const nextLesson = chapter.lessons.find((l) => !progress.completedLessonIds.includes(l.id));
                  const resumeTo = nextLesson ? `/courses/${chapter.id}/${nextLesson.id}` : `/courses/${chapter.id}`;
                  return (
                    <div
                      key={chapter.id}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <Link
                            to={`/courses/${chapter.id}`}
                            className="text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors truncate"
                          >
                            Chương {chapter.number}: {chapter.title}
                          </Link>
                          <span className="text-xs font-medium text-slate-600 tabular-nums shrink-0">
                            {done}/{total} bài · {pct}%
                          </span>
                        </div>
                        <svg
                          viewBox="0 0 100 8"
                          preserveAspectRatio="none"
                          role="progressbar"
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`Tiến độ Chương ${chapter.number}: ${pct}%`}
                          className="mt-2 h-2 w-full rounded-full overflow-hidden block"
                        >
                          <rect x="0" y="0" width="100" height="8" fill="#F1F5F9" />
                          <rect
                            x="0"
                            y="0"
                            width={pct}
                            height="8"
                            fill={pct === 100 ? '#059669' : '#0284C7'}
                            className="transition-[width] duration-300"
                          />
                        </svg>
                      </div>
                      <Link
                        to={resumeTo}
                        className="shrink-0 self-start sm:self-center inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
                      >
                        {pct === 100 ? 'Xem lại' : done > 0 ? 'Học tiếp' : 'Bắt đầu'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quiz history + Recent activity */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#0B1F3A]">Lịch sử điểm kiểm tra</h2>
                  <Link to="/quizzes" className="text-xs font-semibold text-[#0284C7] hover:underline">
                    Làm bài mới
                  </Link>
                </div>
                {progress.quizAttempts.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-sm text-slate-600">Bạn chưa hoàn thành bài kiểm tra nào.</p>
                    <Link
                      to="/quizzes"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50] transition-colors"
                    >
                      Mở danh sách bài kiểm tra
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                        <tr>
                          <th className="px-5 py-3">Bài kiểm tra</th>
                          <th className="px-4 py-3 text-right">Điểm</th>
                          <th className="px-4 py-3 text-right">Thời gian</th>
                          <th className="px-5 py-3 text-right">Ngày làm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {progress.quizAttempts.map((att) => (
                          <tr key={att.id} className="hover:bg-slate-50/70">
                            <td className="px-5 py-3">
                              <Link
                                to={`/quizzes/${att.quizId}`}
                                className="font-medium text-slate-900 hover:text-[#0284C7] transition-colors line-clamp-1"
                              >
                                {att.quizTitle}
                              </Link>
                              <p className="text-xs text-slate-500 tabular-nums">
                                {att.correctCount}/{att.totalCount} câu đúng · {att.passed ? 'Đạt' : 'Cần ôn thêm'}
                              </p>
                            </td>
                            <td
                              className={`px-4 py-3 text-right font-bold tabular-nums ${
                                att.passed ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {att.score}%
                            </td>
                            <td className="px-4 py-3 text-right text-xs text-slate-600 tabular-nums">
                              {formatDuration(att.durationSec)}
                            </td>
                            <td className="px-5 py-3 text-right text-xs text-slate-500 whitespace-nowrap tabular-nums">
                              {formatDateLabel(att.createdAtIso)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="text-base font-bold text-[#0B1F3A]">Hoạt động gần đây</h2>
                </div>
                {progress.activities.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-sm text-slate-600">
                      Các bài học, phòng thực hành và bài kiểm tra bạn hoàn thành sẽ hiển thị tại đây.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200 max-h-96 overflow-y-auto">
                    {progress.activities.slice(0, 15).map((act) => {
                      const Icon = getActivityIcon(act.type);
                      return (
                        <li key={act.id} className="px-5 py-3.5 flex items-start gap-3">
                          <div className="h-8 w-8 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-slate-900 leading-snug">{act.title}</p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {act.detail} · <span className="tabular-nums">{formatDateLabel(act.createdAtIso)}</span>
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'roadmap' && (
          <div className="space-y-6 animate-fade-up">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold text-[#0B1F3A]">Lộ trình 4 giai đoạn cho người mới bắt đầu</h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Lộ trình được sắp xếp theo thứ tự từ kiến thức khái niệm đến thực hành phòng vệ hằng ngày. Bạn có thể học tuần tự hoặc chọn ngay chương đang quan tâm.
              </p>
            </div>

            <div className="space-y-4">
              {ROADMAP_STAGES.map((stage) => {
                const chapters = CHAPTERS.filter((c) => (stage.chapterIds as readonly string[]).includes(c.id));
                const stageLessons = chapters.flatMap((c) => c.lessons);
                const doneCount = stageLessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
                const totalCount = stageLessons.length;
                const isDone = totalCount > 0 && doneCount === totalCount;
                const isStarted = doneCount > 0 && !isDone;
                const firstUnfinished = stageLessons.find((l) => !progress.completedLessonIds.includes(l.id));

                return (
                  <div key={stage.step} className="bg-white border border-slate-200 rounded-xl p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`h-10 w-10 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 tabular-nums ${
                            isDone
                              ? 'bg-emerald-600 text-white'
                              : isStarted
                                ? 'bg-[#0284C7] text-white'
                                : 'bg-slate-100 text-[#0B1F3A]'
                          }`}
                        >
                          {isDone ? <Check className="h-5 w-5" /> : `0${stage.step}`}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500">
                            <span className={isDone ? 'text-emerald-700 font-semibold' : isStarted ? 'text-[#0284C7] font-semibold' : ''}>
                              {isDone ? 'Hoàn thành' : isStarted ? 'Đang học' : 'Chưa bắt đầu'}
                            </span>
                            <span>·</span>
                            <span className="tabular-nums">
                              {doneCount}/{totalCount} bài học
                            </span>
                          </div>
                          <h3 className="mt-1 text-lg font-bold text-[#0B1F3A]">{stage.title}</h3>
                          <p className="mt-1 text-sm text-slate-600 leading-relaxed">{stage.summary}</p>
                        </div>
                      </div>
                      <Link
                        to={firstUnfinished ? `/courses/${firstUnfinished.chapterId}/${firstUnfinished.id}` : `/courses/${chapters[0]?.id ?? 'ch1'}`}
                        className="shrink-0 self-start inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50] transition-colors"
                      >
                        {isDone ? 'Ôn lại giai đoạn' : isStarted ? 'Tiếp tục giai đoạn' : 'Bắt đầu'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {chapters.map((ch) => {
                        const chDone = ch.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
                        return (
                          <Link
                            key={ch.id}
                            to={`/courses/${ch.id}`}
                            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm hover:border-[#0284C7] transition-colors"
                          >
                            <span className="font-medium text-slate-800 truncate">
                              Chương {ch.number}: {ch.shortTitle}
                            </span>
                            <span className="text-xs text-slate-500 tabular-nums shrink-0">
                              {chDone}/{ch.lessons.length}
                            </span>
                          </Link>
                        );
                      })}
                      {stage.labLink && stage.labLabel && (
                        <Link
                          to={stage.labLink}
                          className="flex items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50/60 px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] hover:border-[#0284C7] transition-colors"
                        >
                          <span className="truncate">{stage.labLabel}</span>
                          <FlaskConical className="h-4 w-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Final milestone */}
              <div className="bg-[#0B1F3A] text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-cyan-300">Cột mốc tổng kết</p>
                  <h3 className="mt-1 text-lg font-bold">Hoàn thành Bài thi cuối khóa & nhận chứng nhận</h3>
                  <p className="mt-1 text-sm text-sky-100/80">
                    Đạt tối thiểu 70% (11/15 câu) và hoàn thành ít nhất {requiredLessonsForCert}/{TOTAL_LESSONS} bài học để mở khóa bản chứng nhận in được.
                  </p>
                </div>
                <Link
                  to="/quizzes/quiz-final"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 transition-colors"
                >
                  Vào bài thi cuối khóa
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'badges' && (
          <div className="space-y-6 animate-fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#0B1F3A]">Bộ huy hiệu học tập</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Mỗi huy hiệu tự động mở khóa khi bạn hoàn thành cột mốc tương ứng trong chương trình.
                </p>
              </div>
              <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                Đã đạt {progress.earnedBadgeIds.length}/{BADGES.length} huy hiệu
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BADGES.map((badge) => {
                const unlocked = progress.earnedBadgeIds.includes(badge.id);
                const Icon = getBadgeIcon(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                      unlocked
                        ? 'bg-white border-slate-200'
                        : 'bg-slate-100/70 border-slate-200/80 opacity-80'
                    }`}
                  >
                    <div>
                      <div
                        className={`h-12 w-12 rounded-xl border flex items-center justify-center ${getBadgeToneClasses(
                          badge.tone,
                          unlocked,
                        )}`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <p
                        className={`mt-4 text-xs font-semibold ${
                          unlocked ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {unlocked ? 'Đã đạt' : 'Chưa mở khóa'}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-[#0B1F3A]">{badge.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{badge.description}</p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-slate-200/80 text-xs text-slate-500">
                      Điều kiện: {badge.requirement}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'certificate' && (
          <div className="space-y-6 animate-fade-up">
            {/* Eligibility checklist */}
            <div className="no-print bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#0B1F3A]">Điều kiện cấp chứng nhận hoàn thành</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Chứng nhận ghi nhận nỗ lực tự học hoàn tất chương trình nền tảng An toàn thông tin trên Lá Chắn Số.
                  </p>
                </div>
                {isEligibleReal && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#102B50] transition-colors"
                  >
                    <Printer className="h-4 w-4" />
                    In chứng nhận
                  </button>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        !isDemoPreview && meetsLessonReq ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Hoàn thành tối thiểu 70% kho bài học
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                        Hiện tại: {completedLessonsCount}/{requiredLessonsForCert} bài yêu cầu (tổng {TOTAL_LESSONS} bài)
                      </p>
                    </div>
                  </div>
                  {!meetsLessonReq && (
                    <Link to="/courses" className="text-xs font-semibold text-[#0284C7] hover:underline shrink-0">
                      Học tiếp
                    </Link>
                  )}
                </div>

                <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        !isDemoPreview && meetsFinalReq ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Đạt từ 70% trở lên ở Bài thi cuối khóa
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                        {bestFinalAttempt
                          ? `Điểm cao nhất: ${bestFinalAttempt.score}% (${bestFinalAttempt.correctCount}/${bestFinalAttempt.totalCount})`
                          : 'Chưa có lượt làm bài thi cuối khóa'}
                      </p>
                    </div>
                  </div>
                  {!meetsFinalReq && (
                    <Link
                      to="/quizzes/quiz-final"
                      className="text-xs font-semibold text-[#0284C7] hover:underline shrink-0"
                    >
                      Làm bài thi
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Printable certificate */}
            <div className="bg-white border-4 border-[#0B1F3A] rounded-xl p-3 sm:p-5 shadow-sm">
              <div className="relative border-2 border-[#0284C7]/60 rounded-lg px-6 py-10 sm:px-14 sm:py-14 text-center">
                {!isEligibleReal && (
                  <div className="mb-8 inline-flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold tracking-wide text-amber-900">
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                    {isDemoPreview
                      ? 'Bản xem trước mẫu — Đang hiển thị dữ liệu minh họa'
                      : 'Bản xem trước mẫu — Chưa đủ điều kiện cấp'}
                  </div>
                )}

                <div className="flex justify-center">
                  <BrandLogo size="lg" showEnglish />
                </div>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#0284C7]">
                  Chứng nhận hoàn thành chương trình
                </p>
                <p className="mt-3 text-sm text-slate-600">Trân trọng chứng nhận học viên</p>

                <h3 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                  {isEligibleReal ? progress.displayName : 'Họ và tên học viên (Mẫu)'}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {isEligibleReal
                    ? progress.faculty || 'Học viên nền tảng Lá Chắn Số'
                    : 'Khoa / Ngành học sẽ hiển thị theo hồ sơ của bạn'}
                </p>

                <div className="mx-auto my-6 h-px w-24 bg-[#0284C7]" />

                <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-700 leading-relaxed">
                  Đã hoàn thành chương trình học tập và vượt qua bài đánh giá tổng kết chuyên đề
                </p>
                <p className="mt-2 text-lg sm:text-xl font-bold uppercase tracking-wide text-[#0B1F3A]">
                  Kiến thức nền tảng về An toàn thông tin
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Foundational Information Security for University Students · {TOTAL_LESSONS} bài học
                </p>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end pt-6 border-t border-slate-200 text-xs text-slate-600">
                  <div className="sm:text-left">
                    <p className="font-semibold text-slate-900">Ngày ghi nhận</p>
                    <p className="mt-1 tabular-nums">{isEligibleReal ? todayLabel : 'Chưa phát hành'}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-12 rounded-full border-2 border-[#0B1F3A] bg-sky-50 flex items-center justify-center text-[#0B1F3A]">
                      <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-semibold text-[#0B1F3A]">Lá Chắn Số</p>
                    <p className="mt-1">Digital Shield Academy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
