import { ArrowRight, CheckCircle2, KeyRound, MailWarning, ShieldAlert, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { PhishingLab } from '../components/labs/PhishingLab';
import { PasswordLab } from '../components/labs/PasswordLab';
import { ScamScenarioLab } from '../components/labs/ScamScenarioLab';
import { IncidentResponseLab } from '../components/labs/IncidentResponseLab';
import { CtfLab } from '../components/labs/CtfLab';
import { useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';
import { TOTAL_LAB_MODULES } from '../data/labsData';

const MODULES = [
  { id: 'phishing', label: 'Email giả mạo', full: 'A. Nhận diện email lừa đảo', desc: 'Soi tên miền, URL ẩn, tệp đính kèm và phân loại 5 email mô phỏng.', icon: MailWarning },
  { id: 'password', label: 'Mật khẩu', full: 'B. Kiểm tra độ mạnh mật khẩu', desc: 'Đánh giá entropy, phát hiện mẫu yếu và tạo cụm mật khẩu an toàn cục bộ.', icon: KeyRound },
  { id: 'scam', label: 'Lừa đảo', full: 'C. Tình huống lừa đảo trực tuyến', desc: 'Chọn cách ứng xử trước 5 kịch bản lừa đảo quen thuộc với sinh viên.', icon: ShieldAlert },
  { id: 'incident', label: 'Xử lý sự cố', full: 'D. Mô phỏng xử lý sự cố', desc: 'Thực hành quy trình phản ứng từng bước và in checklist khôi phục.', icon: Target },
  { id: 'ctf', label: 'CTF cơ bản', full: 'E. Thử thách kiến thức CTF', desc: 'Giải 6 thử thách Base64, URL, Caesar, HTTP header, EXIF và tích điểm.', icon: Sparkles },
] as const;

export function LabsPage({ activeModule }: { activeModule?: string }) {
  const { navigate } = useRouter();
  const { progress } = useProgress();

  const renderModule = () => {
    switch (activeModule) {
      case 'phishing':
        return <PhishingLab />;
      case 'password':
        return <PasswordLab />;
      case 'scam':
        return <ScamScenarioLab />;
      case 'incident':
        return <IncidentResponseLab />;
      case 'ctf':
        return <CtfLab />;
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((m) => {
              const Icon = m.icon;
              const done = progress.completedLabIds.includes(m.id);
              return (
                <article
                  key={m.id}
                  onClick={() => navigate(`/labs/${m.id}`)}
                  className="group cursor-pointer rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      {done && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" />
                          Hoàn thành
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                      {m.full}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A]">
                    Bắt đầu thực hành
                    <ArrowRight className="h-4 w-4 text-[#0284C7]" />
                  </div>
                </article>
              );
            })}
            <div className="rounded-xl bg-[#0B1F3A] text-white p-6 flex flex-col justify-between">
              <div>
                <ShieldCheck className="h-7 w-7 text-cyan-300" />
                <h2 className="mt-4 text-lg font-bold">Môi trường mô phỏng an toàn</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Mọi bài thực hành đều được thiết kế khép kín cho mục đích giáo dục. Không tấn công hệ thống thật, không gửi dữ liệu mật khẩu mẫu ra ngoài trình duyệt.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/10 text-xs text-cyan-200 tabular-nums">
                Tiến độ thực hành: {progress.completedLabIds.length}/{TOTAL_LAB_MODULES} mô-đun
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-16">
      <section className="bg-[#0B1F3A] text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-medium text-cyan-300">Phòng thực hành an toàn số</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Thực hành tương tác &amp; rèn phản xạ bảo mật
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
            Vận dụng kiến thức từ 7 chương vào các tình huống email, mật khẩu, lừa đảo, xử lý sự cố và thử thách CTF cơ bản.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-5 mb-8">
        <div className="rounded-xl bg-white border border-slate-200 p-1.5 flex items-center gap-1 overflow-x-auto shadow-sm">
          <button
            type="button"
            onClick={() => navigate('/labs')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              !activeModule ? 'bg-[#0B1F3A] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Tổng quan
          </button>
          {MODULES.map((m) => {
            const active = activeModule === m.id;
            const done = progress.completedLabIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate(`/labs/${m.id}`)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'bg-[#0B1F3A] text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {done && <CheckCircle2 className={`h-3.5 w-3.5 ${active ? 'text-cyan-300' : 'text-emerald-600'}`} />}
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">{renderModule()}</div>
    </div>
  );
}
