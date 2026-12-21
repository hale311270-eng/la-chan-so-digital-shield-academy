import { useState } from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { useProgress } from '../lib/progress';
import { useToast } from '../lib/toast';
import { BrandLogo } from './BrandLogo';

export function AuthModal() {
  const { authModalOpen, closeAuthModal, signInWithGoogle } = useProgress();
  const { showToast } = useToast();
  const [busy, setBusy] = useState(false);

  if (!authModalOpen) return null;

  const handleGoogle = async () => {
    setBusy(true);
    try {
      await signInWithGoogle();
      showToast('Đăng nhập thành công! Tiến độ học tập của bạn đã được đồng bộ.', 'success');
    } catch (err) {
      const msg = err instanceof Error && err.message.includes('popup-closed')
        ? 'Bạn đã đóng cửa sổ đăng nhập.'
        : 'Không thể đăng nhập bằng Google lúc này. Vui lòng thử lại.';
      showToast(msg, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/50" onClick={closeAuthModal} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Đăng nhập hoặc đăng ký tài khoản Lá Chắn Số"
        className="relative w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 animate-fade-up"
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Đóng hộp thoại đăng nhập"
          className="absolute right-4 top-4 h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
        >
          <X className="h-4 w-4" />
        </button>

        <BrandLogo variant="full" tone="dark" size="md" showEnglish />
        <h2 className="mt-5 text-xl font-bold text-slate-900">Đăng nhập / Đăng ký</h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Sử dụng tài khoản Google để đồng bộ tiến độ học tập, điểm kiểm tra và chứng nhận hoàn thành giữa các thiết bị. Tài khoản mới được tạo tự động ở lần đăng nhập đầu tiên.
        </p>

        <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
            <span>Lưu tiến độ 7 chương và kết quả phòng thực hành.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
            <span>Tích lũy huy hiệu và theo dõi lịch sử bài kiểm tra.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
            <span>Tiến độ bạn vừa học ở chế độ khách sẽ được gộp vào hồ sơ mới.</span>
          </li>
        </ul>

        <button
          type="button"
          disabled={busy}
          onClick={handleGoogle}
          className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#102B50] disabled:opacity-60 transition-colors"
        >
          <ShieldCheck className="h-4 w-4 text-cyan-300" />
          {busy ? 'Đang kết nối...' : 'Tiếp tục với Google'}
        </button>

        <button
          type="button"
          onClick={closeAuthModal}
          className="mt-3 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Tiếp tục học ở chế độ khách (lưu trên trình duyệt)
        </button>
      </div>
    </div>
  );
}
