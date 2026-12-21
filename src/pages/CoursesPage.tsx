import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Search } from 'lucide-react';
import { CHAPTERS, TOTAL_LESSONS } from '../data/curriculum';
import { CoverVisual } from '../components/CoverVisual';
import { useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';

const LEVELS = ['Tất cả', 'Nhập môn', 'Cơ bản', 'Trung cấp'] as const;

export function CoursesPage() {
  const { navigate } = useRouter();
  const { progress } = useProgress();
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('Tất cả');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      if (level !== 'Tất cả' && ch.level !== level) return false;
      if (!term) return true;
      return (
        ch.title.toLowerCase().includes(term) ||
        ch.description.toLowerCase().includes(term) ||
        ch.lessons.some((l) => l.title.toLowerCase().includes(term))
      );
    });
  }, [level, q]);

  const totalDone = progress.completedLessonIds.length;
  const overallPct = Math.round((totalDone / TOTAL_LESSONS) * 100);

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">Kho học liệu · Digital Shield Academy</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              Chương trình An toàn thông tin nền tảng
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {CHAPTERS.length} chương · {TOTAL_LESSONS} bài học được biên soạn dành riêng cho sinh viên đại học, đi kèm ví dụ đời sống, sơ đồ minh họa và bài kiểm tra củng cố.
            </p>
          </div>
          <div className="rounded-xl bg-[#102B50] border border-white/10 p-5 min-w-[260px]">
            <div className="flex items-center justify-between text-xs text-sky-200">
              <span>Tiến độ tổng thể</span>
              <span className="font-mono font-semibold tabular-nums">{overallPct}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-cyan-400 transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-slate-300 tabular-nums">
              Đã hoàn thành {totalDone}/{TOTAL_LESSONS} bài học
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg overflow-x-auto">
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  level === lv
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Lọc theo tên chương hoặc bài học..."
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
            Không tìm thấy chương học liệu phù hợp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((ch) => {
              const done = ch.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
              const pct = Math.round((done / ch.lessons.length) * 100);
              const nextLesson =
                ch.lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ?? ch.lessons[0];
              return (
                <article
                  key={ch.id}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-4 cursor-pointer" onClick={() => navigate(`/courses/${ch.id}`)}>
                    <CoverVisual visual={ch.cover} className="aspect-[4/3] lg:aspect-auto lg:h-full w-full" />
                  </div>
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-[#0284C7]">Chương {ch.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ch.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ch.lessons.length} bài học</span>
                        <span aria-hidden="true">·</span>
                        <span>{ch.estimatedHours}</span>
                      </div>
                      <h2
                        onClick={() => navigate(`/courses/${ch.id}`)}
                        className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 hover:text-[#0284C7] cursor-pointer transition-colors"
                      >
                        {ch.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{ch.description}</p>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-700">
                        {ch.lessons.map((l) => {
                          const isDone = progress.completedLessonIds.includes(l.id);
                          return (
                            <li key={l.id} className="flex items-center gap-2">
                              {isDone ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              ) : (
                                <BookOpen className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              )}
                              <span className="truncate">{l.order}. {l.title}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1 max-w-xs">
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                          <span>Tiến độ chương</span>
                          <span className="font-mono tabular-nums">{done}/{ch.lessons.length} ({pct}%)</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-[#0284C7]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => navigate(`/courses/${ch.id}`)}
                          className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          Xem chi tiết
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/courses/${ch.id}/${nextLesson.id}`)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50] transition-colors"
                        >
                          {done > 0 && done < ch.lessons.length ? 'Học tiếp' : 'Bắt đầu học'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
