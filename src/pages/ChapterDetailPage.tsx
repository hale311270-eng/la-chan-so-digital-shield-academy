import { ArrowLeft, ArrowRight, CheckCircle2, Circle, ClipboardCheck, Clock, Target } from 'lucide-react';
import { getChapterById } from '../data/curriculum';
import { CoverVisual } from '../components/CoverVisual';
import { Link, useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';

export function ChapterDetailPage({ chapterId }: { chapterId: string }) {
  const { navigate } = useRouter();
  const { progress } = useProgress();
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Không tìm thấy chương học</h1>
        <Link to="/courses" className="mt-4 inline-block text-sm font-semibold text-[#0284C7] hover:underline">
          Quay lại kho học liệu
        </Link>
      </div>
    );
  }

  const doneCount = chapter.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
  const pct = Math.round((doneCount / chapter.lessons.length) * 100);
  const resumeLesson =
    chapter.lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ?? chapter.lessons[0];

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-16">
      <section className="bg-[#0B1F3A] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Link to="/courses" className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-200 hover:text-white mb-6">
            <ArrowLeft className="h-3.5 w-3.5" />
            Kho học liệu
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs text-cyan-300 font-medium">
                Chương {chapter.number} · {chapter.level} · {chapter.lessons.length} bài học · {chapter.estimatedHours}
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">{chapter.title}</h1>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">{chapter.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate(`/courses/${chapter.id}/${resumeLesson.id}`)}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#061224] hover:bg-cyan-300 transition-colors"
                >
                  {doneCount > 0 && doneCount < chapter.lessons.length ? 'Tiếp tục học' : 'Bắt đầu bài 1'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/quizzes/${chapter.quizId}`)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <ClipboardCheck className="h-4 w-4 text-cyan-300" />
                  Làm bài kiểm tra chương
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <CoverVisual visual={chapter.cover} className="aspect-[4/3] rounded-xl border border-white/10" />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-5">
        <div className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm font-semibold text-slate-900">
            Tiến độ của bạn: <span className="text-[#0284C7] tabular-nums">{doneCount}/{chapter.lessons.length} bài ({pct}%)</span>
          </div>
          <div className="w-full sm:w-72 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-[#0284C7] transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Danh sách bài học</h2>
          <div className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            {chapter.lessons.map((lesson) => {
              const isDone = progress.completedLessonIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => navigate(`/courses/${chapter.id}/${lesson.id}`)}
                  className="w-full p-5 text-left flex items-start gap-4 hover:bg-slate-50 transition-colors"
                >
                  {isDone ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-500">
                      Bài {chapter.number}.{lesson.order} · {isDone ? 'Đã hoàn thành' : 'Chưa học'}
                    </div>
                    <div className="mt-1 text-base font-semibold text-slate-900">{lesson.title}</div>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">{lesson.summary}</p>
                  </div>
                  <div className="text-xs text-slate-500 inline-flex items-center gap-1 shrink-0 mt-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" />
                    {lesson.durationMin} phút
                  </div>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigate(`/quizzes/${chapter.quizId}`)}
              className="w-full p-5 text-left flex items-center gap-4 bg-sky-50/50 hover:bg-sky-50 transition-colors"
            >
              <ClipboardCheck className="h-5 w-5 text-[#0284C7] shrink-0" />
              <div className="flex-1">
                <div className="text-xs font-semibold text-[#0284C7]">Đánh giá cuối chương</div>
                <div className="text-base font-semibold text-slate-900">
                  Bài kiểm tra Chương {chapter.number} (5 câu trắc nghiệm)
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#0284C7]" />
            </button>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-xl bg-white border border-slate-200 p-6">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Target className="h-4 w-4 text-[#0284C7]" />
              Mục tiêu học tập
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              {chapter.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
