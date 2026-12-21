import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Copy, Eye, EyeOff, Lock, RefreshCw, ShieldAlert, XCircle } from 'lucide-react';
import { useProgress } from '../../lib/progress';
import { useToast } from '../../lib/toast';

const COMMON_WEAK = [
  'password', '123456', '12345678', '123456789', 'qwerty', 'abc123',
  'admin', 'iloveyou', 'matkhau', 'sinhvien', 'vietnam', '000000',
  '111111', '654321', 'letmein', 'welcome', 'dragon', 'monkey',
];

const PASSPHRASE_WORDS = [
  'BinhMinh', 'CuaSo', 'SachVo', 'BanHoc', 'MuaThu', 'DamMay',
  'TraXanh', 'DuongPho', 'NgonDen', 'ThuyenGiay', 'RungThong', 'SongHong',
  'CayCau', 'VuonHoa', 'GioMat', 'NhipDieu', 'BongMat', 'ChieuNay',
  'BienXanh', 'NgọnDoi', 'DongHo', 'MayTinh', 'BanDo', 'LaXanh',
];

function secureRandomInt(max: number): number {
  const arr = new Uint32Array(1);
  window.crypto.getRandomValues(arr);
  return arr[0] % max;
}

function generatePassphrase(): string {
  const chosen: string[] = [];
  while (chosen.length < 3) {
    const w = PASSPHRASE_WORDS[secureRandomInt(PASSPHRASE_WORDS.length)].replace('ọ', 'o');
    if (!chosen.includes(w)) chosen.push(w);
  }
  const num = 10 + secureRandomInt(89);
  const syms = ['!', '#', '@', '*', '?'];
  const sym = syms[secureRandomInt(syms.length)];
  return `${chosen[0]}-${chosen[1]}-${num}-${chosen[2]}${sym}`;
}

function generateRandomPassword(length = 16): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[secureRandomInt(chars.length)];
  }
  return out;
}

function analyzePassword(pw: string) {
  const hasLower = /[a-z]/.test(pw);
  const hasUpper = /[A-Z]/.test(pw);
  const hasDigit = /\d/.test(pw);
  const hasSymbol = /[^A-Za-z0-9]/.test(pw);
  const len = pw.length;

  let pool = 0;
  if (hasLower) pool += 26;
  if (hasUpper) pool += 26;
  if (hasDigit) pool += 10;
  if (hasSymbol) pool += 32;

  const lower = pw.toLowerCase();
  const containsCommon = COMMON_WEAK.some((w) => lower.includes(w));
  const hasRepeat = /(.)\1{2,}/.test(pw);
  const hasSequence = /(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|zxcv)/i.test(pw);

  let entropy = pool > 0 ? len * Math.log2(pool) : 0;
  if (containsCommon) entropy *= 0.45;
  if (hasRepeat) entropy -= 8;
  if (hasSequence) entropy -= 10;
  entropy = Math.max(0, Math.round(entropy));

  let rating: { label: string; color: string; barPct: number; crackTier: string } = {
    label: 'Chưa nhập',
    color: 'bg-slate-200 text-slate-600',
    barPct: 0,
    crackTier: '—',
  };

  if (len > 0) {
    if (entropy < 35 || len < 8) {
      rating = { label: 'Rất yếu', color: 'bg-red-600 text-red-700', barPct: 20, crackTier: 'Vài giây đến vài phút' };
    } else if (entropy < 55) {
      rating = { label: 'Yếu', color: 'bg-amber-500 text-amber-700', barPct: 45, crackTier: 'Vài giờ đến vài ngày' };
    } else if (entropy < 75) {
      rating = { label: 'Trung bình – Khá', color: 'bg-sky-500 text-sky-700', barPct: 72, crackTier: 'Vài tháng đến vài năm' };
    } else {
      rating = { label: 'Mạnh', color: 'bg-emerald-600 text-emerald-700', barPct: 100, crackTier: 'Rất khó dò quét (nhiều thế kỷ)' };
    }
  }

  return { len, hasLower, hasUpper, hasDigit, hasSymbol, containsCommon, hasRepeat, hasSequence, entropy, rating };
}

export function PasswordLab() {
  const { markLabComplete } = useProgress();
  const { showToast } = useToast();
  const [sample, setSample] = useState('');
  const [visible, setVisible] = useState(true);
  const [markedDone, setMarkedDone] = useState(false);

  const analysis = useMemo(() => analyzePassword(sample), [sample]);

  useEffect(() => {
    if (!markedDone && analysis.entropy >= 75 && analysis.len >= 12) {
      setMarkedDone(true);
      markLabComplete('password', 'Kiểm tra độ mạnh mật khẩu').catch(() => {});
    }
  }, [analysis.entropy, analysis.len, markLabComplete, markedDone]);

  const applySample = (value: string, label: string) => {
    setSample(value);
    showToast(`Đã tạo ${label} mẫu ở phía trình duyệt.`, 'info');
  };

  const copySample = async () => {
    if (!sample) return;
    try {
      await navigator.clipboard.writeText(sample);
      showToast('Đã sao chép chuỗi mẫu vào bộ nhớ tạm.', 'success');
    } catch {
      showToast('Không thể sao chép tự động trên trình duyệt này.', 'error');
    }
  };

  const checks = [
    { ok: analysis.len >= 12, text: 'Độ dài tối thiểu 12 ký tự (khuyến nghị 14–16+)' },
    { ok: analysis.hasUpper && analysis.hasLower, text: 'Kết hợp cả chữ HOA và chữ thường' },
    { ok: analysis.hasDigit, text: 'Có chứa ít nhất 1 chữ số (0–9)' },
    { ok: analysis.hasSymbol, text: 'Có chứa ký tự đặc biệt (-, !, @, #, ...)' },
    { ok: analysis.len > 0 && !analysis.containsCommon, text: 'Không chứa từ khóa phổ biến dễ đoán' },
    { ok: analysis.len > 0 && !analysis.hasSequence && !analysis.hasRepeat, text: 'Không chứa chuỗi liền kề (1234, abcd) hoặc lặp ký tự' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#0B1F3A]">B. Kiểm tra độ mạnh mật khẩu mẫu</h2>
        <p className="mt-1 text-sm text-slate-600">
          Thử nghiệm cấu trúc mật khẩu và quan sát độ dài, độ hỗn loạn (entropy) ảnh hưởng thế nào đến độ an toàn.
        </p>
      </div>

      <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
        <Lock className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
        <span>
          <strong>Cam kết riêng tư:</strong> Thuật toán chạy <strong>100% cục bộ trên trình duyệt</strong> của bạn — chuỗi bạn nhập không bao giờ được gửi lên máy chủ hay lưu vào cơ sở dữ liệu. Tuy nhiên, như một thói quen an toàn, <strong>chỉ nhập mật khẩu MẪU</strong> (không nhập mật khẩu thật đang dùng).
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 space-y-5">
          <div>
            <label htmlFor="pw-sample" className="block text-sm font-semibold text-slate-900 mb-2">
              Nhập mật khẩu mẫu để phân tích
            </label>
            <div className="relative">
              <input
                id="pw-sample"
                type={visible ? 'text' : 'password'}
                value={sample}
                onChange={(e) => setSample(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                placeholder="VD: Thu thử '123456' rồi so với 'TraXanh-BanHoc-42!'"
                className="w-full h-12 pl-4 pr-20 rounded-lg border border-slate-300 font-mono text-sm text-slate-900 focus:border-[#0284C7] focus:outline-none"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setVisible((v) => !v)}
                  aria-label={visible ? 'Ẩn mật khẩu mẫu' : 'Hiện mật khẩu mẫu'}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
                >
                  {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={copySample}
                  disabled={!sample}
                  aria-label="Sao chép mật khẩu mẫu"
                  className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-600">Mức độ đánh giá</span>
              <span className={analysis.rating.color.split(' ')[1]}>{analysis.rating.label}</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full transition-all duration-200 ${analysis.rating.color.split(' ')[0]}`}
                style={{ width: `${analysis.rating.barPct}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">Độ dài</div>
                <div className="mt-0.5 text-lg font-bold font-mono text-slate-900 tabular-nums">{analysis.len}</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">Entropy ước tính</div>
                <div className="mt-0.5 text-lg font-bold font-mono text-slate-900 tabular-nums">{analysis.entropy} bit</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">Ước lượng dò quét</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-900 leading-tight">{analysis.rating.crackTier}</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => applySample(generatePassphrase(), 'cụm mật khẩu (Passphrase)')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Tạo cụm mật khẩu dễ nhớ
            </button>
            <button
              type="button"
              onClick={() => applySample(generateRandomPassword(16), 'mật khẩu ngẫu nhiên 16 ký tự')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Tạo mật khẩu ngẫu nhiên 16 ký tự
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">Tiêu chí kiểm tra</h3>
          <ul className="space-y-3 text-sm">
            {checks.map((c) => (
              <li key={c.text} className="flex items-start gap-2.5">
                {c.ok ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                )}
                <span className={c.ok ? 'text-slate-900' : 'text-slate-500'}>{c.text}</span>
              </li>
            ))}
          </ul>

          {analysis.containsCommon && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-900 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
              <span>Chuỗi chứa từ khóa rất phổ biến nằm trong từ điển dò mật khẩu tự động.</span>
            </div>
          )}

          {markedDone && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Tuyệt vời! Bạn đã tạo được một mật khẩu mẫu đạt chuẩn mạnh và hoàn thành mô-đun này.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
