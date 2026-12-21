import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, Mail, Paperclip, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { PHISHING_EMAILS } from '../../data/labsData';
import { useProgress } from '../../lib/progress';
import { useToast } from '../../lib/toast';

export function PhishingLab() {
  const { markLabComplete } = useProgress();
  const { showToast } = useToast();
  const [activeIdx, setActiveIdx] = useState(0);
  const [flaggedZones, setFlaggedZones] = useState<Record<string, string[]>>({});
  const [verdicts, setVerdicts] = useState<Record<string, 'safe' | 'phishing'>>({});
  const [hoveredLink, setHoveredLink] = useState(false);

  const email = PHISHING_EMAILS[activeIdx];
  const currentFlags = flaggedZones[email.id] ?? [];
  const chosenVerdict = verdicts[email.id];
  const isRevealed = Boolean(chosenVerdict);
  const isCorrect =
    (chosenVerdict === 'phishing' && email.isPhishing) ||
    (chosenVerdict === 'safe' && !email.isPhishing);

  const completedCount = Object.keys(verdicts).length;
  const correctCount = PHISHING_EMAILS.filter((e) => {
    const v = verdicts[e.id];
    return (v === 'phishing' && e.isPhishing) || (v === 'safe' && !e.isPhishing);
  }).length;

  const toggleZone = (zone: string) => {
    if (isRevealed) return;
    setFlaggedZones((prev) => {
      const list = prev[email.id] ?? [];
      return {
        ...prev,
        [email.id]: list.includes(zone) ? list.filter((z) => z !== zone) : [...list, zone],
      };
    });
  };

  const submitVerdict = (v: 'safe' | 'phishing') => {
    const nextVerdicts = { ...verdicts, [email.id]: v };
    setVerdicts(nextVerdicts);
    if (Object.keys(nextVerdicts).length === PHISHING_EMAILS.length) {
      markLabComplete('phishing', 'Nhận diện email giả mạo').catch(() => {});
      showToast('Bạn đã hoàn thành mô-đun Nhận diện email giả mạo!', 'success');
    }
  };

  const resetAll = () => {
    setFlaggedZones({});
    setVerdicts({});
    setActiveIdx(0);
    setHoveredLink(false);
  };

  const zoneStyle = (zone: string) => {
    const flagged = currentFlags.includes(zone);
    if (isRevealed) {
      const clue = email.clues.find((c) => c.zone === zone);
      if (clue?.isSuspicious) return 'bg-red-50 border-red-300 ring-1 ring-red-200';
      if (clue && !clue.isSuspicious) return 'bg-emerald-50 border-emerald-300';
      return 'border-transparent';
    }
    return flagged
      ? 'bg-amber-50 border-amber-400 ring-1 ring-amber-200 cursor-pointer'
      : 'border-transparent hover:bg-sky-50/70 hover:border-sky-200 cursor-pointer';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F3A]">A. Nhận diện email lừa đảo (Phishing)</h2>
          <p className="mt-1 text-sm text-slate-600">
            Nhấn vào các vùng trong email để đánh dấu chi tiết bất thường, di chuột qua liên kết để soi URL đích, rồi chọn phân loại.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono font-semibold text-slate-700 tabular-nums">
            Đã phân loại: {completedCount}/{PHISHING_EMAILS.length} · Đúng: {correctCount}
          </span>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Email inbox sidebar */}
        <div className="lg:col-span-4 rounded-xl bg-white border border-slate-200 divide-y divide-slate-200 overflow-hidden">
          {PHISHING_EMAILS.map((item, idx) => {
            const v = verdicts[item.id];
            const ok = (v === 'phishing' && item.isPhishing) || (v === 'safe' && !item.isPhishing);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setHoveredLink(false);
                }}
                className={`w-full p-4 text-left transition-colors flex items-start gap-3 ${
                  idx === activeIdx ? 'bg-sky-50/70' : 'hover:bg-slate-50'
                }`}
              >
                {v ? (
                  ok ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-1" />
                  )
                ) : (
                  <Mail className="h-4 w-4 text-slate-400 shrink-0 mt-1" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-900 truncate">{item.senderName}</div>
                  <div className="text-xs text-slate-600 truncate mt-0.5">{item.subject}</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {v ? (ok ? 'Phân loại đúng' : 'Cần xem lại') : item.receivedLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Simulated Email Inspector */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-800">{email.title}</span>
              <span>{email.receivedLabel} · Mô phỏng an toàn</span>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">{email.subject}</h3>

              <div
                onClick={() => toggleZone('sender')}
                className={`rounded-lg border p-3 transition-colors ${zoneStyle('sender')}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggleZone('sender')}
              >
                <div className="text-xs text-slate-500">Người gửi (nhấn để đánh dấu nếu đáng ngờ):</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {email.senderName}{' '}
                  <span className="font-mono text-xs font-normal text-slate-600">
                    &lt;{email.senderEmail}&gt;
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-700 leading-relaxed pt-2 border-t border-slate-100">
                <p>{email.greeting}</p>
                <p>{email.bodyBeforeLink}</p>

                {email.urgencyText && (
                  <p
                    onClick={() => toggleZone('urgency')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && toggleZone('urgency')}
                    className={`rounded-lg border p-3 font-medium text-slate-900 transition-colors ${zoneStyle('urgency')}`}
                  >
                    {email.urgencyText}
                  </p>
                )}

                {email.linkLabel && email.linkRealUrl && (
                  <div
                    onMouseEnter={() => setHoveredLink(true)}
                    onMouseLeave={() => setHoveredLink(false)}
                    onClick={() => toggleZone('link')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && toggleZone('link')}
                    className={`rounded-lg border p-3 transition-colors ${zoneStyle('link')}`}
                  >
                    <div className="text-xs text-slate-500 mb-1 inline-flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" />
                      Di chuột hoặc nhấn để soi địa chỉ đích (không mở link thật):
                    </div>
                    <div className="text-sm font-medium text-[#0284C7] underline break-all">
                      {email.linkLabel}
                    </div>
                    {(hoveredLink || isRevealed) && (
                      <div className="mt-2 rounded bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-cyan-300 break-all">
                        URL đích thực sự: {email.linkRealUrl}
                      </div>
                    )}
                  </div>
                )}

                <p className="whitespace-pre-line">{email.bodyAfterLink}</p>

                {email.attachmentName && (
                  <div
                    onClick={() => toggleZone('attachment')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && toggleZone('attachment')}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-mono font-medium text-slate-800 bg-slate-50 ${zoneStyle('attachment')}`}
                  >
                    <Paperclip className="h-3.5 w-3.5 text-slate-500" />
                    {email.attachmentName}
                  </div>
                )}
              </div>
            </div>

            {!isRevealed && (
              <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-slate-600">
                  Đã đánh dấu <strong className="tabular-nums">{currentFlags.length}</strong> chi tiết đáng ngờ. Kết luận của bạn:
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => submitVerdict('safe')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Email an toàn
                  </button>
                  <button
                    type="button"
                    onClick={() => submitVerdict('phishing')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors"
                  >
                    <AlertTriangle className="h-4 w-4" />
                    Đáng ngờ / Lừa đảo
                  </button>
                </div>
              </div>
            )}
          </div>

          {isRevealed && (
            <div
              className={`rounded-xl border p-5 space-y-3 animate-fade-up ${
                isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                )}
                <span>{isCorrect ? 'Chính xác!' : 'Chưa đúng — hãy xem phân tích chi tiết:'}</span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{email.verdictSummary}</p>
              <ul className="space-y-1.5 pt-2 border-t border-black/10 text-xs sm:text-sm text-slate-800">
                {email.clues.map((c) => (
                  <li key={c.id} className="flex items-start gap-2">
                    <span className={`font-semibold shrink-0 ${c.isSuspicious ? 'text-red-700' : 'text-emerald-700'}`}>
                      {c.isSuspicious ? '[Dấu hiệu đỏ]' : '[Điểm an toàn]'}
                    </span>
                    <span>
                      <strong>{c.label}:</strong> {c.explanation}
                    </span>
                  </li>
                ))}
              </ul>
              {activeIdx < PHISHING_EMAILS.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx((i) => i + 1);
                    setHoveredLink(false);
                  }}
                  className="mt-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50]"
                >
                  Chuyển sang email tiếp theo →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
