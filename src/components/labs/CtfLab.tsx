import { useState } from 'react';
import { CheckCircle2, Flag, HelpCircle, LockOpen, Terminal } from 'lucide-react';
import { CTF_CHALLENGES } from '../../data/labsData';
import { useProgress } from '../../lib/progress';
import { useToast } from '../../lib/toast';

export function CtfLab() {
  const { progress, recordCtfSolve } = useProgress();
  const { showToast } = useToast();
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [wrongMsg, setWrongMsg] = useState<Record<string, string>>({});
  const [b64Input, setB64Input] = useState('');
  const [b64Output, setB64Output] = useState('');

  const totalPoints = CTF_CHALLENGES.reduce((sum, c) => sum + c.points, 0);

  const handleSubmit = async (id: string) => {
    const ch = CTF_CHALLENGES.find((c) => c.id === id);
    if (!ch) return;
    const guess = (inputs[id] ?? '').trim();
    if (!guess) return;

    const matched = ch.acceptedFlags.some((f) => f.toLowerCase() === guess.toLowerCase());
    if (matched) {
      setWrongMsg((p) => ({ ...p, [id]: '' }));
      await recordCtfSolve(ch.id, ch.title, ch.points);
      showToast(`Chính xác! +${ch.points} điểm từ thử thách "${ch.title}".`, 'success');
    } else {
      setWrongMsg((p) => ({
        ...p,
        [id]: 'Cờ chưa đúng. Hãy kiểm tra định dạng LCS{...} hoặc xem gợi ý bên dưới.',
      }));
    }
  };

  const decodeBase64 = () => {
    try {
      setB64Output(window.atob(b64Input.trim()));
    } catch {
      setB64Output('Chuỗi không đúng định dạng Base64 hợp lệ.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F3A]">E. Thử thách kiến thức CTF cơ bản</h2>
          <p className="mt-1 text-sm text-slate-600">
            6 thử thách giáo dục an toàn (mã hóa biểu diễn, phân tích URL, HTTP header, EXIF). Giải ít nhất 2 thử thách để hoàn thành mô-đun.
          </p>
        </div>
        <div className="rounded-lg bg-[#0B1F3A] text-white px-4 py-2.5 text-xs font-mono shrink-0 tabular-nums">
          Điểm CTF: <strong className="text-cyan-300">{progress.ctfPoints}</strong>/{totalPoints} · Đã giải{' '}
          <strong>{progress.solvedCtfIds.length}</strong>/{CTF_CHALLENGES.length}
        </div>
      </div>

      {/* Handy safe local Base64 decoder tool */}
      <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 space-y-2.5">
        <div className="text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-[#0284C7]" />
          Công cụ hỗ trợ học tập: Giải mã Base64 cục bộ
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={b64Input}
            onChange={(e) => setB64Input(e.target.value)}
            placeholder="Dán chuỗi Base64 tại đây..."
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-[#0284C7] focus:outline-none"
          />
          <button
            type="button"
            onClick={decodeBase64}
            className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700 shrink-0"
          >
            Giải mã
          </button>
        </div>
        {b64Output && (
          <div className="rounded-lg bg-white border border-slate-200 px-3 py-2 font-mono text-xs text-slate-800 break-all">
            Kết quả: {b64Output}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CTF_CHALLENGES.map((ch) => {
          const solved = progress.solvedCtfIds.includes(ch.id);
          return (
            <article
              key={ch.id}
              className={`rounded-xl border p-5 sm:p-6 flex flex-col justify-between space-y-4 ${
                solved ? 'bg-emerald-50/40 border-emerald-300' : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {ch.category} · {ch.difficulty}
                  </span>
                  <span className="font-mono font-semibold text-[#0284C7] tabular-nums">{ch.points} điểm</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  {solved ? (
                    <LockOpen className="h-4 w-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Flag className="h-4 w-4 text-[#0284C7] shrink-0" />
                  )}
                  {ch.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{ch.prompt}</p>
                {ch.artifact && (
                  <pre className="rounded-lg bg-[#0B1F3A] text-cyan-200 p-3.5 font-mono text-xs overflow-x-auto whitespace-pre-wrap break-all">
                    {ch.artifact}
                  </pre>
                )}
              </div>

              {solved ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-xs sm:text-sm text-emerald-950 space-y-1">
                  <div className="font-semibold inline-flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    Đã chinh phục!
                  </div>
                  <p className="leading-relaxed">{ch.explanation}</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputs[ch.id] ?? ''}
                      onChange={(e) => setInputs((p) => ({ ...p, [ch.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && void handleSubmit(ch.id)}
                      placeholder="Nhập cờ LCS{...}"
                      aria-label={`Nhập cờ cho thử thách ${ch.title}`}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 focus:border-[#0284C7] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void handleSubmit(ch.id)}
                      className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50] shrink-0"
                    >
                      Nộp cờ
                    </button>
                  </div>
                  {wrongMsg[ch.id] && <p className="text-xs text-red-600">{wrongMsg[ch.id]}</p>}
                  <button
                    type="button"
                    onClick={() => setHintsOpen((p) => ({ ...p, [ch.id]: !p[ch.id] }))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7] hover:underline"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {hintsOpen[ch.id] ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                  </button>
                  {hintsOpen[ch.id] && (
                    <p className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                      {ch.hint}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
