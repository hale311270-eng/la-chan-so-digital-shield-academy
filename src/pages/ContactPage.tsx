import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { LocationMap } from '../components/LocationMap';
import { useProgress } from '../lib/progress';
import { useToast } from '../lib/toast';

const SUBJECT_OPTIONS = [
  'Góp ý nội dung bài học',
  'Báo lỗi kỹ thuật trên website',
  'Đề xuất chủ đề thực hành / CTF mới',
  'Trao đổi hợp tác học thuật / CLB sinh viên',
  'Câu hỏi khác',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const OSM_LINK_URL =
  'https://www.openstreetmap.org/?mlat=21.02895&mlon=105.81387#map=17/21.02895/105.81387';
const GMAPS_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=68+Nguy%E1%BB%85n+Ch%C3%AD+Thanh%2C+%C4%90%E1%BB%91ng+%C4%90a%2C+H%C3%A0+N%E1%BB%99i%2C+Vi%E1%BB%87t+Nam';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const { user, openAuthModal, submitContactMessage } = useProgress();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ savedToCloud: boolean; referenceId: string } | null>(null);

  useEffect(() => {
    if (user) {
      setFullName((prev) => (prev ? prev : user.displayName ?? ''));
      setEmail((prev) => (prev ? prev : user.email ?? ''));
    }
  }, [user]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Vui lòng nhập họ và tên tối thiểu 2 ký tự.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
    }
    if (!subject.trim()) {
      next.subject = 'Vui lòng chọn chủ đề liên hệ.';
    }
    if (message.trim().length < 10) {
      next.message = 'Vui lòng nhập nội dung tối thiểu 10 ký tự.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitContactMessage({ fullName, email, subject, message });
      setSubmitted(result);
      showToast(
        result.savedToCloud
          ? 'Đã gửi và lưu tin nhắn liên hệ thành công.'
          : 'Tin nhắn đã được xác thực ở chế độ xem trước dành cho khách.',
        'success',
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Không thể gửi tin nhắn lúc này. Vui lòng thử lại.';
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setMessage('');
    setErrors({});
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-16">
      <section className="bg-[#0B1F3A] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Liên hệ</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Kết nối & góp ý cùng Lá Chắn Số
          </h1>
          <p className="mt-3 max-w-2xl text-base text-sky-100/80 leading-relaxed">
            Gửi phản hồi về bài học, báo lỗi kỹ thuật hoặc đề xuất chủ đề thực hành mới để chúng tôi liên tục cải thiện nền tảng.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F3A]">Gửi tin nhắn cho chúng tôi</h2>
            <p className="mt-1 text-sm text-slate-600">
              Các trường đánh dấu * là bắt buộc. Vui lòng không nhập mật khẩu thật hoặc thông tin nhạy cảm vào biểu mẫu.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-bold text-emerald-950">
                      {submitted.savedToCloud ? 'Đã tiếp nhận và lưu tin nhắn' : 'Đã xác thực tin nhắn (chế độ khách)'}
                    </h3>
                    <p className="mt-1.5 text-sm text-emerald-900 leading-relaxed">
                      {submitted.savedToCloud
                        ? 'Tin nhắn của bạn đã được lưu vào hệ thống đám mây gắn với tài khoản Google đang đăng nhập.'
                        : 'Tin nhắn đã được máy chủ kiểm tra hợp lệ ở chế độ xem trước dành cho khách và không lưu trữ dài hạn. Nếu muốn lưu yêu cầu vào tài khoản, hãy đăng nhập Google rồi gửi lại.'}
                    </p>
                    <p className="mt-3 text-xs font-medium text-emerald-800">
                      Mã tham chiếu: <span className="font-mono font-bold">{submitted.referenceId}</span>
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50] transition-colors"
                      >
                        Gửi tin nhắn khác
                      </button>
                      {!submitted.savedToCloud && !user && (
                        <button
                          type="button"
                          onClick={openAuthModal}
                          className="rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100/60 transition-colors"
                        >
                          Đăng nhập Google để lưu
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Họ và tên <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contact-name-err' : undefined}
                      placeholder="Nguyễn Văn An"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none ${
                        errors.fullName
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="contact-name-err" className="mt-1 text-xs text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Email liên hệ <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      maxLength={160}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-err' : undefined}
                      placeholder="tenban@example.edu.vn"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none ${
                        errors.email
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-err" className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Chủ đề <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0284C7] focus:outline-none"
                  >
                    {SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                      Nội dung tin nhắn <span className="text-red-600">*</span>
                    </label>
                    <span className="text-xs text-slate-500 tabular-nums">{message.length}/2000</span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-err' : undefined}
                    placeholder="Mô tả chi tiết câu hỏi, góp ý hoặc vấn đề bạn gặp phải..."
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none resize-y ${
                      errors.message
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-err" className="mt-1 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Cloud className="h-3.5 w-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                    {user
                      ? 'Đang đăng nhập: tin nhắn sẽ được lưu vào Firestore.'
                      : 'Chế độ khách: biểu mẫu sẽ được xác thực ở chế độ xem trước.'}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#102B50] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Đang gửi...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Gửi tin nhắn
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Info column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Thông tin liên hệ</h2>

              <div className="flex items-start gap-3.5">
                <div className="h-9 w-9 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Địa chỉ</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    68 Nguyễn Chí Thanh, Đống Đa, Hà Nội, Việt Nam
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-9 w-9 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</p>
                  <a
                    href="mailto:Lachanso@gmail.com"
                    className="mt-0.5 inline-block text-sm font-medium text-slate-900 hover:text-[#0284C7] transition-colors"
                  >
                    Lachanso@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-9 w-9 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phạm vi hỗ trợ</p>
                  <p className="mt-0.5 text-sm text-slate-600 leading-relaxed">
                    Tiếp nhận góp ý học liệu, báo lỗi hiển thị, đề xuất mô-đun thực hành mới và trao đổi hoạt động kỹ năng số cho sinh viên.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-start gap-3 text-sm text-slate-600">
              <Info className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Nếu bạn đang gặp sự cố khẩn cấp liên quan đến mất tài khoản ngân hàng hoặc lừa đảo tài chính, hãy liên hệ trực tiếp tổng đài chính thức của ngân hàng hoặc cơ quan công an địa phương.
              </p>
            </div>
          </div>
        </div>

        {/* Embedded OpenStreetMap */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#0B1F3A]">Bản đồ địa điểm</h2>
              <p className="text-xs text-slate-600">68 Nguyễn Chí Thanh, Đống Đa, Hà Nội, Việt Nam</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <a
                href={OSM_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0284C7] hover:underline"
              >
                Mở trên OpenStreetMap
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={GMAPS_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0B1F3A] hover:underline"
              >
                Xem trên Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <LocationMap />
        </section>
      </div>
    </div>
  );
}
