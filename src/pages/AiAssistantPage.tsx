import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ShieldCheck } from 'lucide-react';
import { AI_MODES } from '../lib/aiClient';
import type { AiMode } from '../lib/aiClient';
import { AiChatPanel } from '../components/AiChatPanel';
import { ALL_LESSONS, CHAPTERS, getLessonById } from '../data/curriculum';
import { useRouter } from '../lib/router';

export function AiAssistantPage() {
  const { params } = useRouter();
  const modeParam = params.get('mode') as AiMode | null;
  const lessonParam = params.get('lesson') ?? '';
  const queryParam = params.get('q') ?? '';

  const validMode = AI_MODES.some((m) => m.id === modeParam) ? (modeParam as AiMode) : 'qa';
  const [mode, setMode] = useState<AiMode>(validMode);
  const [selectedLessonId, setSelectedLessonId] = useState(lessonParam);

  useEffect(() => {
    setMode(validMode);
  }, [validMode]);

  useEffect(() => {
    if (lessonParam) setSelectedLessonId(lessonParam);
  }, [lessonParam]);

  const lessonContext = useMemo(() => {
    if (!selectedLessonId) return undefined;
    const match = getLessonById(selectedLessonId);
    if (!match) return undefined;
    const { chapter, lesson } = match;
    return [
      `Chương ${chapter.number}: ${chapter.title}`,
      `Bài ${chapter.number}.${lesson.order}: ${lesson.title}`,
      `Tóm tắt: ${lesson.summary}`,
      ...lesson.sections.map((s) => `${s.heading}: ${s.body}`),
      `Ghi nhớ: ${lesson.keyTakeaways.join(' | ')}`,
    ]
      .join('\n')
      .slice(0, 3800);
  }, [selectedLessonId]);

  const autoPrompt = useMemo(() => {
    if (queryParam) return queryParam;
    if (lessonParam) {
      const match = getLessonById(lessonParam);
      if (match) return `Hãy tóm tắt ngắn gọn và đặt 2 câu hỏi ôn tập cho bài "${match.lesson.title}".`;
    }
    return undefined;
  }, [lessonParam, queryParam]);

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-xl bg-white border border-slate-200 p-5">
            <h1 className="text-xl font-bold text-[#0B1F3A]">Trợ lý học tập Lá Chắn AI</h1>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Chọn chế độ học phù hợp. AI sẽ trả lời bằng tiếng Việt trong phạm vi giáo dục an toàn thông tin.
            </p>
            <div className="mt-4 space-y-1.5">
              {AI_MODES.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`w-full rounded-lg px-3.5 py-2.5 text-left transition-colors border ${
                      active
                        ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{m.label}</div>
                    <div className={`text-xs mt-0.5 leading-snug ${active ? 'text-sky-200/90' : 'text-slate-500'}`}>
                      {m.shortDesc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5">
            <label htmlFor="lesson-context" className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0284C7]" />
              Gắn ngữ cảnh bài học (tùy chọn)
            </label>
            <select
              id="lesson-context"
              value={selectedLessonId}
              onChange={(e) => setSelectedLessonId(e.target.value)}
              className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-800 focus:bg-white focus:border-[#0284C7] focus:outline-none"
            >
              <option value="">Không gắn bài học cụ thể</option>
              {CHAPTERS.map((ch) => (
                <optgroup key={ch.id} label={`Chương ${ch.number}: ${ch.title}`}>
                  {ALL_LESSONS.filter((l) => l.chapterId === ch.id).map((l) => (
                    <option key={l.id} value={l.id}>
                      {ch.number}.{l.order} {l.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-500">
              Khi chọn một bài học, Lá Chắn AI sẽ dựa trực tiếp vào nội dung bài đó để giải thích, tóm tắt hoặc tạo câu hỏi ôn tập.
            </p>
          </div>

          <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4 flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
            <span>
              <strong>Phạm vi &amp; riêng tư:</strong> Yêu cầu được xử lý qua máy chủ bảo vệ khóa API và không hỗ trợ hướng dẫn tấn công mạng. Không gửi mật khẩu thật hay dữ liệu cá nhân nhạy cảm.
            </span>
          </div>
        </aside>

        <section className="lg:col-span-8">
          <AiChatPanel
            mode={mode}
            onModeChange={setMode}
            lessonContext={lessonContext}
            initialPrompt={autoPrompt}
            autoSend={Boolean(queryParam)}
          />
        </section>
      </div>
    </div>
  );
}
