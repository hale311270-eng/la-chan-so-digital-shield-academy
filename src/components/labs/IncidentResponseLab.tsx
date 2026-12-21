import { useState } from 'react';
import { CheckCircle2, Printer, RotateCcw, ShieldAlert, XCircle } from 'lucide-react';
import { INCIDENT_SIMULATIONS } from '../../data/labsData';
import { useProgress } from '../../lib/progress';
import { useToast } from '../../lib/toast';

export function IncidentResponseLab() {
  const { markLabComplete } = useProgress();
  const { showToast } = useToast();
  const [simIdx, setSimIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [finishedIds, setFinishedIds] = useState<string[]>([]);
  const [correctInRun, setCorrectInRun] = useState(0);

  const sim = INCIDENT_SIMULATIONS[simIdx];
  const isFinished = stepIdx >= sim.steps.length;
  const currentStep = !isFinished ? sim.steps[stepIdx] : null;

  const selectSim = (idx: number) => {
    setSimIdx(idx);
    setStepIdx(0);
    setPickedIdx(null);
    setCorrectInRun(0);
  };

  const handlePick = (idx: number) => {
    if (pickedIdx !== null || !currentStep) return;
    setPickedIdx(idx);
    if (currentStep.choices[idx].isCorrect) {
      setCorrectInRun((c) => c + 1);
    }
  };

  const handleNext = () => {
    const nextStep = stepIdx + 1;
    setStepIdx(nextStep);
    setPickedIdx(null);
    if (nextStep >= sim.steps.length) {
      const updated = finishedIds.includes(sim.id) ? finishedIds : [...finishedIds, sim.id];
      setFinishedIds(updated);
      if (updated.length >= 2) {
        markLabComplete('incident', 'Mô phỏng xử lý sự cố').catch(() => {});
        if (updated.length === 2) {
          showToast('Bạn đã hoàn thành mô-đun Mô phỏng xử lý sự cố!', 'success');
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#0B1F3A]">D. Mô phỏng xử lý sự cố an toàn thông tin</h2>
        <p className="mt-1 text-sm text-slate-600">
          Luyện tập phản xạ theo đúng thứ tự cô lập – bảo vệ – khôi phục. Hoàn thành từ 2 kịch bản trở lên để ghi nhận hoàn thành mô-đun.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {INCIDENT_SIMULATIONS.map((item, idx) => {
          const active = idx === simIdx;
          const done = finishedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectSim(idx)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                active ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-900'
              }`}
            >
              <div className={`text-[11px] font-medium flex items-center justify-between ${active ? 'text-cyan-300' : 'text-slate-500'}`}>
                <span>Mức độ: {item.severity}</span>
                {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              </div>
              <div className="mt-1.5 text-sm font-semibold leading-snug">{item.title}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <div className="text-xs font-medium text-slate-500 inline-flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
              Kịch bản sự cố · Mức độ {sim.severity}
            </div>
            <h3 className="mt-1 text-xl font-bold text-slate-900">{sim.title}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{sim.summary}</p>
          </div>
          <div className="text-xs font-mono font-semibold text-slate-600 shrink-0 tabular-nums">
            {isFinished ? 'Hoàn tất' : `Bước ${stepIdx + 1}/${sim.steps.length}`}
          </div>
        </div>

        {!isFinished && currentStep ? (
          <div className="space-y-4">
            <p className="text-base font-semibold text-slate-900">{currentStep.prompt}</p>
            <div className="space-y-3">
              {currentStep.choices.map((ch, idx) => {
                const chosen = pickedIdx === idx;
                const revealed = pickedIdx !== null;
                let cls = 'border-slate-200 bg-white hover:bg-slate-50';
                if (revealed && ch.isCorrect) cls = 'border-emerald-400 bg-emerald-50';
                else if (revealed && chosen && !ch.isCorrect) cls = 'border-red-400 bg-red-50';
                return (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => handlePick(idx)}
                    className={`w-full rounded-lg border p-4 text-left transition-colors ${cls}`}
                  >
                    <div className="text-sm font-medium text-slate-900 leading-relaxed">{ch.label}</div>
                    {revealed && (
                      <div className="mt-2 pt-2 border-t border-black/10 text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                        {ch.isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                        )}
                        <span>{ch.note}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            {pickedIdx !== null && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0369A1]"
                >
                  {stepIdx < sim.steps.length - 1 ? 'Tiếp tục bước kế tiếp →' : 'Xem danh sách kiểm tra ứng phó →'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-5 animate-fade-up">
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-950">
              Bạn đã hoàn thành mô phỏng với{' '}
              <strong className="tabular-nums">{correctInRun}/{sim.steps.length}</strong> quyết định chính xác ở lần đầu.
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 mb-3">
                Danh sách kiểm tra (Checklist) chuẩn khi gặp sự cố này
              </h4>
              <ol className="space-y-2.5 text-sm text-slate-700">
                {sim.finalChecklist.map((line, i) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0284C7] mt-0.5 tabular-nums">
                      0{i + 1}.
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => selectSim(simIdx)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Diễn tập lại kịch bản này
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50]"
              >
                <Printer className="h-3.5 w-3.5" />
                In checklist lưu trữ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
