import { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { SCAM_SCENARIOS } from '../../data/labsData';
import { useProgress } from '../../lib/progress';
import { useToast } from '../../lib/toast';

export function ScamScenarioLab() {
  const { markLabComplete } = useProgress();
  const { showToast } = useToast();
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(answers).length;
  const bestCount = SCAM_SCENARIOS.filter((s) => {
    const a = answers[s.id];
    return s.options.find((o) => o.id === a)?.isBest;
  }).length;

  const choose = (scenarioId: string, optionId: string) => {
    const next = { ...answers, [scenarioId]: optionId };
    setAnswers(next);
    if (Object.keys(next).length === SCAM_SCENARIOS.length && answeredCount < SCAM_SCENARIOS.length) {
      markLabComplete('scam', 'Tình huống lừa đảo trực tuyến').catch(() => {});
      showToast('Bạn đã hoàn thành toàn bộ 5 tình huống lừa đảo!', 'success');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F3A]">C. Tình huống lừa đảo trực tuyến</h2>
          <p className="mt-1 text-sm text-slate-600">
            Đọc từng kịch bản thực tế và chọn phương án xử lý của bạn. Sau khi chọn, hệ thống sẽ giải thích rủi ro của mọi phương án.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono font-semibold text-slate-700 tabular-nums">
            Đã chọn: {answeredCount}/{SCAM_SCENARIOS.length} · An toàn: {bestCount}
          </span>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {SCAM_SCENARIOS.map((sc, idx) => {
          const picked = answers[sc.id];
          return (
            <article key={sc.id} className="rounded-xl bg-white border border-slate-200 p-6">
              <div className="text-xs text-slate-500">
                Tình huống {idx + 1} · {sc.channel}
              </div>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{sc.title}</h3>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-4">
                {sc.situation}
              </p>

              <div className="mt-4 space-y-2.5">
                {sc.options.map((opt) => {
                  const isSelected = picked === opt.id;
                  const revealed = Boolean(picked);
                  let cls = 'border-slate-200 bg-white hover:bg-slate-50';
                  if (revealed && opt.isBest) cls = 'border-emerald-400 bg-emerald-50';
                  else if (revealed && isSelected && !opt.isBest) cls = 'border-red-400 bg-red-50';

                  return (
                    <div key={opt.id} className={`rounded-lg border p-4 transition-colors ${cls}`}>
                      <button
                        type="button"
                        onClick={() => choose(sc.id, opt.id)}
                        className="w-full text-left flex items-start gap-3"
                      >
                        <span className="font-mono text-xs font-semibold text-slate-600 mt-0.5 uppercase shrink-0">
                          {opt.id}.
                        </span>
                        <span className="text-sm font-medium text-slate-900 leading-snug">{opt.label}</span>
                      </button>
                      {revealed && (
                        <div className="mt-2.5 pt-2.5 border-t border-black/10 pl-6 text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                          {opt.isBest ? (
                            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                          )}
                          <span>
                            <strong className={opt.isBest ? 'text-emerald-800' : 'text-red-800'}>
                              [{opt.risk}]
                            </strong>{' '}
                            {opt.feedback}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      {answeredCount === SCAM_SCENARIOS.length && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-center gap-3 text-sm text-emerald-950">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>
            Bạn đã hoàn thành cả {SCAM_SCENARIOS.length} tình huống (chọn đúng phương án an toàn nhất{' '}
            <strong className="tabular-nums">{bestCount}/{SCAM_SCENARIOS.length}</strong>).
          </span>
        </div>
      )}
    </div>
  );
}
