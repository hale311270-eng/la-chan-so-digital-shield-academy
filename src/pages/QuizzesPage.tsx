import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZZES } from '../data/quizzes';
import type { Quiz, QuizCategory } from '../data/types';
import { useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';
import { useToast } from '../lib/toast';

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function QuizRunner({ quiz }: { quiz: Quiz }) {
  const { navigate } = useRouter();
  const { recordQuizAttempt } = useProgress();
  const { showToast } = useToast();

  const [started, setStarted] = useState(false);
  const [useTimer, setUseTimer] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(quiz.recommendedMin * 60);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setStarted(false);
    setSecondsLeft(quiz.recommendedMin * 60);
    setElapsedSec(0);
    setIdx(0);
    setAnswers({});
    setSubmitted(false);
  }, [quiz.id, quiz.recommendedMin]);

  const finishQuiz = async (finalAnswers: Record<string, number>, finalElapsed: number) => {
    if (submitted) return;
    setSubmitted(true);
    const correctCount = quiz.questions.filter((q) => finalAnswers[q.id] === q.correctIndex).length;
    const score = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = score >= quiz.passScore;
    try {
      await recordQuizAttempt({
        quizId: quiz.id,
        quizTitle: quiz.title,
        category: quiz.category,
        score,
        correctCount,
        totalCount: quiz.questions.length,
        durationSec: finalElapsed,
        passed,
      });
      showToast(
        passed ? `Chúc mừng! Bạn đạt ${score}% (${correctCount}/${quiz.questions.length}).` : `Bạn đạt ${score}%. Hãy xem lại giải thích và thử lại nhé!`,
        passed ? 'success' : 'info',
      );
    } catch {
      showToast('Đã chấm điểm nhưng không thể lưu lịch sử lúc này.', 'error');
    }
  };

  useEffect(() => {
    if (!started || submitted) return;
    const id = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      if (useTimer) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(id);
            void finishQuiz(answers, quiz.recommendedMin * 60);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, submitted, useTimer]);

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto rounded-xl bg-white border border-slate-200 p-6 sm:p-10 space-y-6">
        <button
          type="button"
          onClick={() => navigate('/quizzes')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại danh sách bài kiểm tra
        </button>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">{quiz.title}</h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{quiz.description}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500">Số câu hỏi</div>
            <div className="mt-1 text-xl font-bold font-mono text-slate-900 tabular-nums">{quiz.questions.length}</div>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500">Thời gian gợi ý</div>
            <div className="mt-1 text-xl font-bold font-mono text-slate-900 tabular-nums">{quiz.recommendedMin} phút</div>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500">Mức đạt</div>
            <div className="mt-1 text-xl font-bold font-mono text-slate-900 tabular-nums">{quiz.passScore}%</div>
          </div>
        </div>
        <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={useTimer}
            onChange={(e) => setUseTimer(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#0284C7]"
          />
          Bật đồng hồ đếm ngược ({quiz.recommendedMin} phút) — tự động nộp khi hết giờ
        </label>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="w-full rounded-lg bg-[#0B1F3A] py-3.5 text-sm font-semibold text-white hover:bg-[#102B50] transition-colors"
        >
          Bắt đầu làm bài
        </button>
      </div>
    );
  }

  if (submitted) {
    const correctCount = quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const score = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = score >= quiz.passScore;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 text-center space-y-4">
          <div
            className={`mx-auto h-14 w-14 rounded-xl flex items-center justify-center ${
              passed ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
            }`}
          >
            {passed ? <Award className="h-7 w-7" /> : <ClipboardCheck className="h-7 w-7" />}
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {passed ? 'Đạt yêu cầu bài kiểm tra' : 'Chưa đạt mức yêu cầu'}
          </h1>
          <div className="text-4xl font-bold font-mono text-[#0B1F3A] tabular-nums">{score}%</div>
          <p className="text-sm text-slate-600 tabular-nums">
            Trả lời đúng <strong>{correctCount}/{quiz.questions.length}</strong> câu · Thời gian:{' '}
            {formatClock(elapsedSec)} · Mức đạt: {quiz.passScore}%
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setStarted(false);
                setSubmitted(false);
                setAnswers({});
                setIdx(0);
                setElapsedSec(0);
                setSecondsLeft(quiz.recommendedMin * 60);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại bài này
            </button>
            <button
              type="button"
              onClick={() => navigate('/quizzes')}
              className="rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#102B50]"
            >
              Về danh sách kiểm tra
            </button>
            {quiz.id === 'quiz-final' && passed && (
              <button
                type="button"
                onClick={() => navigate('/profile?tab=certificate')}
                className="rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Xem chứng nhận hoàn thành
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Chi tiết đáp án &amp; giải thích</h2>
          {quiz.questions.map((q, i) => {
            const picked = answers[q.id];
            const ok = picked === q.correctIndex;
            return (
              <div key={q.id} className="rounded-xl bg-white border border-slate-200 p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  {ok ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Câu {i + 1}</div>
                    {q.context && <p className="mt-1 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-md">{q.context}</p>}
                    <div className="mt-1 text-sm font-semibold text-slate-900">{q.prompt}</div>
                  </div>
                </div>
                <div className="pl-7 space-y-1.5 text-xs sm:text-sm">
                  {!ok && (
                    <p className="text-red-700">
                      Bạn chọn: {picked !== undefined ? q.options[picked] : '(Chưa trả lời)'}
                    </p>
                  )}
                  <p className="text-emerald-800 font-medium">Đáp án đúng: {q.options[q.correctIndex]}</p>
                  <p className="text-slate-600 leading-relaxed pt-1">{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const question = quiz.questions[idx];
  const answeredTotal = Object.keys(answers).length;
  const progressPct = Math.round((answeredTotal / quiz.questions.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-semibold text-slate-900 truncate">{quiz.title}</div>
        <div className="flex items-center gap-4 text-xs font-mono font-semibold text-slate-700 tabular-nums">
          <span>Đã chọn {answeredTotal}/{quiz.questions.length}</span>
          {useTimer && (
            <span className={`inline-flex items-center gap-1 ${secondsLeft < 60 ? 'text-red-600' : 'text-[#0284C7]'}`}>
              <Clock className="h-3.5 w-3.5" />
              {formatClock(secondsLeft)}
            </span>
          )}
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full bg-[#0284C7] transition-all" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="text-xs font-semibold text-[#0284C7] tabular-nums">
          Câu hỏi {idx + 1} / {quiz.questions.length}
        </div>
        {question.context && (
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed">
            {question.context}
          </div>
        )}
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">{question.prompt}</h2>
        <div className="space-y-2.5">
          {question.options.map((opt, optIdx) => {
            const selected = answers[question.id] === optIdx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswers((p) => ({ ...p, [question.id]: optIdx }))}
                className={`w-full rounded-lg border px-4 py-3.5 text-left text-sm transition-colors flex items-start gap-3 ${
                  selected
                    ? 'border-[#0284C7] bg-sky-50 text-[#0B1F3A] font-medium'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                  {String.fromCharCode(65 + optIdx)}.
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setIdx((i) => i - 1)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Câu trước
        </button>

        <div className="flex flex-wrap gap-1.5">
          {quiz.questions.map((q, i) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Chuyển đến câu ${i + 1}`}
              className={`h-8 w-8 rounded-md text-xs font-mono font-semibold tabular-nums border transition-colors ${
                i === idx
                  ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white'
                  : answers[q.id] !== undefined
                    ? 'bg-sky-50 border-sky-300 text-[#0284C7]'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {idx < quiz.questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setIdx((i) => i + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
          >
            Câu tiếp
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void finishQuiz(answers, elapsedSec)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Nộp bài &amp; chấm điểm
          </button>
        )}
      </div>
    </div>
  );
}

type TabKey = 'all' | QuizCategory | 'results';

export function QuizzesPage({ quizId }: { quizId?: string }) {
  const { params, navigate } = useRouter();
  const { progress } = useProgress();
  const tabParam = (params.get('tab') as TabKey | null) || 'all';
  const [tab, setTab] = useState<TabKey>(tabParam);

  useEffect(() => {
    setTab(tabParam);
  }, [tabParam]);

  const activeQuiz = quizId ? QUIZZES.find((q) => q.id === quizId) : undefined;

  const filtered = useMemo(() => {
    if (tab === 'all' || tab === 'results') return QUIZZES;
    return QUIZZES.filter((q) => q.category === tab);
  }, [tab]);

  const bestScoreFor = (id: string) => {
    const scores = progress.quizAttempts.filter((a) => a.quizId === id).map((a) => a.score);
    return scores.length > 0 ? Math.max(...scores) : null;
  };

  if (activeQuiz) {
    return (
      <div className="bg-slate-50 min-h-[calc(100vh-4rem)] py-10 px-4 sm:px-6">
        <QuizRunner quiz={activeQuiz} />
      </div>
    );
  }

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'all', label: 'Tất cả' },
    { key: 'chapter', label: 'Theo chủ đề (7)' },
    { key: 'comprehensive', label: 'Tổng hợp' },
    { key: 'scenario', label: 'Tình huống thực tế' },
    { key: 'final', label: 'Thi cuối khóa' },
    { key: 'results', label: `Kết quả (${progress.quizAttempts.length})` },
  ];

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-16">
      <section className="bg-[#0B1F3A] text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-medium text-cyan-300">Kiểm tra – Đánh giá</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Đánh giá năng lực an toàn thông tin
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
            Chấm điểm tự động, đồng hồ tùy chọn, hiển thị đáp án kèm giải thích chi tiết từng câu và lưu lịch sử điểm số.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-5 mb-8">
        <div className="rounded-xl bg-white border border-slate-200 p-1.5 flex items-center gap-1 overflow-x-auto shadow-sm">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => navigate(t.key === 'all' ? '/quizzes' : `/quizzes?tab=${t.key}`)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                tab === t.key ? 'bg-[#0B1F3A] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {tab === 'results' ? (
          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
            {progress.quizAttempts.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-500">
                Bạn chưa hoàn thành bài kiểm tra nào. Hãy chọn một bài để bắt đầu!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Bài kiểm tra</th>
                      <th className="px-5 py-3 font-semibold">Điểm</th>
                      <th className="px-5 py-3 font-semibold">Số câu đúng</th>
                      <th className="px-5 py-3 font-semibold">Thời gian</th>
                      <th className="px-5 py-3 font-semibold">Kết quả</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {progress.quizAttempts.map((a) => (
                      <tr key={a.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 font-medium text-slate-900">{a.quizTitle}</td>
                        <td className="px-5 py-3.5 font-mono font-semibold text-[#0B1F3A] tabular-nums">{a.score}%</td>
                        <td className="px-5 py-3.5 font-mono text-slate-600 tabular-nums">{a.correctCount}/{a.totalCount}</td>
                        <td className="px-5 py-3.5 font-mono text-slate-600 tabular-nums">{formatClock(a.durationSec)}</td>
                        <td className="px-5 py-3.5 text-xs font-semibold">
                          <span className={a.passed ? 'text-emerald-700' : 'text-amber-700'}>
                            {a.passed ? 'Đạt' : 'Chưa đạt'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((q) => {
              const best = bestScoreFor(q.id);
              const isFinal = q.category === 'final';
              return (
                <article
                  key={q.id}
                  className={`rounded-xl border p-6 flex flex-col justify-between ${
                    isFinal ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]' : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className={`text-xs ${isFinal ? 'text-cyan-300' : 'text-slate-500'}`}>
                      {q.questions.length} câu hỏi · {q.recommendedMin} phút · Đạt từ {q.passScore}%
                    </div>
                    <h2 className={`mt-2 text-lg font-bold leading-snug ${isFinal ? 'text-white' : 'text-slate-900'}`}>
                      {q.title}
                    </h2>
                    <p className={`mt-2 text-sm leading-relaxed ${isFinal ? 'text-slate-300' : 'text-slate-600'}`}>
                      {q.description}
                    </p>
                  </div>
                  <div className={`mt-6 pt-4 border-t flex items-center justify-between ${isFinal ? 'border-white/10' : 'border-slate-100'}`}>
                    <span className={`text-xs font-mono tabular-nums ${isFinal ? 'text-sky-200' : 'text-slate-600'}`}>
                      {best !== null ? `Cao nhất: ${best}%` : 'Chưa làm'}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/quizzes/${q.id}`)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                        isFinal
                          ? 'bg-cyan-400 text-[#061224] hover:bg-cyan-300'
                          : 'bg-[#0B1F3A] text-white hover:bg-[#102B50]'
                      }`}
                    >
                      {best !== null ? 'Làm lại' : 'Làm bài'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
