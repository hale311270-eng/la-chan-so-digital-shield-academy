import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Lightbulb,
  List,
  X,
} from 'lucide-react';
import { getAdjacentLessons, getLessonById } from '../data/curriculum';
import { LessonDiagram } from '../components/LessonDiagram';
import { Link, useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';
import { useToast } from '../lib/toast';

export function LessonPage({ chapterId, lessonId }: { chapterId: string; lessonId: string }) {
  const { navigate } = useRouter();
  const { progress, toggleLessonComplete } = useProgress();
  const { showToast } = useToast();
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const match = getLessonById(lessonId);
  const { prev, next } = getAdjacentLessons(lessonId);

  useEffect(() => {
    setSelectedOpt(null);
    setSidebarOpen(false);
  }, [lessonId]);

  if (!match || match.chapter.id !== chapterId) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Không tìm thấy bài học</h1>
        <Link to="/courses" className="mt-4 inline-block text-sm font-semibold text-[#0284C7] hover:underline">
          Quay lại kho học liệu
        </Link>
      </div>
    );
  }

  const { chapter, lesson } = match;
  const isCompleted = progress.completedLessonIds.includes(lesson.id);

  const handleToggle = async () => {
    try {
      const nowDone = await toggleLessonComplete(lesson.id, lesson.title, `Chương ${chapter.number}: ${chapter.title}`);
      showToast(nowDone ? 'Đã đánh dấu hoàn thành bài học!' : 'Đã bỏ đánh dấu hoàn thành.', nowDone ? 'success' : 'info');
    } catch {
      showToast('Không thể cập nhật tiến độ lúc này.', 'error');
    }
  };

  const syllabusList = (
    <nav aria-label="Mục lục chương" className="space-y-1">
      <Link
        to={`/courses/${chapter.id}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline mb-3"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Chương {chapter.number}: {chapter.shortTitle}
      </Link>
      {chapter.lessons.map((item) => {
        const active = item.id === lesson.id;
        const done = progress.completedLessonIds.includes(item.id);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(`/courses/${chapter.id}/${item.id}`)}
            className={`w-full flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
              active
                ? 'bg-[#0B1F3A] text-white font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {done ? (
              <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${active ? 'text-cyan-300' : 'text-emerald-600'}`} />
            ) : (
              <Circle className={`h-4 w-4 shrink-0 mt-0.5 ${active ? 'text-slate-400' : 'text-slate-300'}`} />
            )}
            <span className="leading-snug">
              {chapter.number}.{item.order} {item.title}
            </span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => navigate(`/quizzes/${chapter.quizId}`)}
        className="w-full mt-2 flex items-center gap-2.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-left text-xs font-semibold text-[#0B1F3A] hover:bg-sky-100 transition-colors"
      >
        <ClipboardCheck className="h-4 w-4 text-[#0284C7] shrink-0" />
        Kiểm tra Chương {chapter.number}
      </button>
    </nav>
  );

  return (
    <div className="bg-white min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            {syllabusList}
          </div>
        </aside>

        <article className="lg:col-span-9 max-w-3xl">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
              <Link to="/courses" className="hover:text-slate-900">Học liệu</Link>
              <span>/</span>
              <Link to={`/courses/${chapter.id}`} className="hover:text-slate-900">Chương {chapter.number}</Link>
              <span>/</span>
              <span className="text-slate-800 font-medium">Bài {chapter.number}.{lesson.order}</span>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              <List className="h-3.5 w-3.5" />
              Mục lục
            </button>
          </div>

          <header className="pb-6 border-b border-slate-200">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
              {lesson.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">{lesson.summary}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 inline-flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Khoảng {lesson.durationMin} phút đọc
                </span>
                <span>·</span>
                <span className={isCompleted ? 'text-emerald-700 font-semibold' : ''}>
                  {isCompleted ? 'Đã hoàn thành' : 'Đang học'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/ai?mode=summary&lesson=${lesson.id}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-sky-100 transition-colors"
              >
                <Bot className="h-3.5 w-3.5 text-[#0284C7]" />
                Hỏi Lá Chắn AI về bài này
              </button>
            </div>
          </header>

          <div className="mt-8 space-y-8">
            <LessonDiagram type={lesson.diagram} />

            {lesson.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-[15.5px] text-slate-700 leading-[1.75]">{sec.body}</p>
                {sec.bullets && (
                  <ul className="space-y-2 pt-1 text-[15px] text-slate-700 leading-relaxed list-disc pl-5">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Real World Example */}
            <section className="rounded-xl border border-sky-200 bg-sky-50/50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                <Lightbulb className="h-4 w-4 text-[#0284C7]" />
                Ví dụ thực tế: {lesson.realWorldExample.title}
              </div>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                {lesson.realWorldExample.scenario}
              </p>
              <p className="mt-3 pt-3 border-t border-sky-200/70 text-sm text-slate-800 leading-relaxed">
                <strong className="text-[#0B1F3A]">Bài học rút ra:</strong> {lesson.realWorldExample.lessonLearned}
              </p>
            </section>

            {/* Key Takeaways */}
            <section className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-base font-bold text-slate-900">Phần ghi nhớ trọng tâm</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {lesson.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Quick Check */}
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="text-xs font-semibold text-[#0284C7]">Câu hỏi củng cố</div>
              <h2 className="mt-1 text-lg font-bold text-slate-900">{lesson.quickCheck.question}</h2>
              <div className="mt-4 space-y-2.5">
                {lesson.quickCheck.options.map((opt, idx) => {
                  const chosen = selectedOpt === idx;
                  const isCorrect = idx === lesson.quickCheck.correctIndex;
                  const revealed = selectedOpt !== null;
                  let cls = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                  if (revealed && isCorrect) {
                    cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                  } else if (revealed && chosen && !isCorrect) {
                    cls = 'border-red-400 bg-red-50 text-red-900';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOpt(idx)}
                      className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors flex items-start gap-3 ${cls}`}
                    >
                      <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {selectedOpt !== null && (
                <div
                  className={`mt-4 rounded-lg p-4 text-sm leading-relaxed border ${
                    selectedOpt === lesson.quickCheck.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <strong>
                    {selectedOpt === lesson.quickCheck.correctIndex ? 'Chính xác! ' : 'Chưa chính xác. '}
                  </strong>
                  {lesson.quickCheck.explanation}
                </div>
              )}
            </section>

            {/* Completion & Navigation */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleToggle}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                  isCompleted
                    ? 'bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-[#0B1F3A] text-white hover:bg-[#102B50]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu đã hoàn thành'}
              </button>

              <div className="flex items-center gap-2.5">
                {prev && (
                  <button
                    type="button"
                    onClick={() => navigate(`/courses/${prev.chapterId}/${prev.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Bài trước
                  </button>
                )}
                {next ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/courses/${next.chapterId}/${next.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
                  >
                    Bài tiếp theo
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/quizzes/quiz-final')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
                  >
                    Làm bài thi cuối khóa
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-950/40" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-5 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-slate-900">Mục lục chương</span>
              <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Đóng mục lục">
                <X className="h-5 w-5 text-slate-600" />
              </button>
            </div>
            {syllabusList}
          </div>
        </div>
      )}
    </div>
  );
}
