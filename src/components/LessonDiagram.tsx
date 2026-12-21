import type { DiagramKey } from '../data/types';

export function LessonDiagram({ type }: { type: DiagramKey }) {
  if (type === 'cia-triad') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <svg viewBox="0 0 640 240" className="w-full max-w-xl mx-auto h-auto" role="img" aria-label="Sơ đồ bộ ba nguyên tắc CIA">
          <polygon points="320,34 150,202 490,202" fill="none" stroke="#0284C7" strokeWidth="2.2" />
          <circle cx="320" cy="34" r="24" fill="#0B1F3A" />
          <text x="320" y="40" textAnchor="middle" fill="#22D3EE" fontSize="16" fontWeight="700">C</text>
          <text x="320" y="14" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="600">Bí mật (Confidentiality)</text>

          <circle cx="150" cy="202" r="24" fill="#0B1F3A" />
          <text x="150" y="208" textAnchor="middle" fill="#22D3EE" fontSize="16" fontWeight="700">I</text>
          <text x="150" y="236" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="600">Toàn vẹn (Integrity)</text>

          <circle cx="490" cy="202" r="24" fill="#0B1F3A" />
          <text x="490" y="208" textAnchor="middle" fill="#22D3EE" fontSize="16" fontWeight="700">A</text>
          <text x="490" y="236" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="600">Sẵn sàng (Availability)</text>

          <rect x="252" y="122" width="136" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="320" y="149" textAnchor="middle" fill="#0B1F3A" fontSize="13" fontWeight="700">Dữ liệu &amp; Hệ thống</text>
        </svg>
        <figcaption className="mt-3 text-center text-xs text-slate-500">
          Hình minh họa: Ba trụ cột cốt lõi bảo vệ mọi hệ thống thông tin.
        </figcaption>
      </figure>
    );
  }

  if (type === 'mfa-flow') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <svg viewBox="0 0 680 150" className="w-full h-auto" role="img" aria-label="Quy trình xác thực đa yếu tố MFA">
          {[
            { x: 20, step: 'Bước 1', title: 'Thứ bạn biết', sub: 'Mật khẩu / PIN', fill: '#FFFFFF', text: '#0B1F3A' },
            { x: 245, step: 'Bước 2', title: 'Thứ bạn có', sub: 'App 2FA / Passkey', fill: '#E0F2FE', text: '#0B1F3A' },
            { x: 470, step: 'Kết quả', title: 'Mở khóa an toàn', sub: 'Xác minh thành công', fill: '#0B1F3A', text: '#FFFFFF' },
          ].map((b, i) => (
            <g key={b.step}>
              <rect x={b.x} y="25" width="190" height="100" rx="10" fill={b.fill} stroke={i === 2 ? '#0B1F3A' : '#CBD5E1'} strokeWidth="1.5" />
              <text x={b.x + 95} y="54" textAnchor="middle" fill={i === 2 ? '#22D3EE' : '#0284C7'} fontSize="12" fontWeight="600">{b.step}</text>
              <text x={b.x + 95} y="79" textAnchor="middle" fill={b.text} fontSize="14" fontWeight="700">{b.title}</text>
              <text x={b.x + 95} y="102" textAnchor="middle" fill={i === 2 ? '#CBD5E1' : '#64748B'} fontSize="12">{b.sub}</text>
              {i < 2 && <path d={`M${b.x + 196} 75h23m-6-6l6 6-6 6`} stroke="#0284C7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          ))}
        </svg>
        <figcaption className="mt-2 text-center text-xs text-slate-500">
          Hình minh họa: Ngay cả khi lộ mật khẩu ở Bước 1, kẻ xấu vẫn bị chặn lại ở Bước 2.
        </figcaption>
      </figure>
    );
  }

  if (type === 'backup-321') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-center">
          <div className="rounded-lg bg-white border border-slate-200 p-4">
            <div className="text-3xl font-bold text-[#0B1F3A] tabular-nums">3</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">Bản sao dữ liệu</div>
            <p className="mt-1 text-xs text-slate-600">1 bản gốc đang dùng + 2 bản sao dự phòng</p>
          </div>
          <div className="rounded-lg bg-white border border-slate-200 p-4">
            <div className="text-3xl font-bold text-[#0284C7] tabular-nums">2</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">Loại phương tiện</div>
            <p className="mt-1 text-xs text-slate-600">Ví dụ: ổ cứng laptop + USB/ổ rời hoặc đám mây</p>
          </div>
          <div className="rounded-lg bg-[#0B1F3A] text-white p-4">
            <div className="text-3xl font-bold text-cyan-300 tabular-nums">1</div>
            <div className="mt-1 text-sm font-semibold">Bản ngoài vị trí</div>
            <p className="mt-1 text-xs text-slate-300">Lưu trên đám mây tách biệt khỏi thiết bị vật lý</p>
          </div>
        </div>
        <figcaption className="mt-3 text-center text-xs text-slate-500">
          Hình minh họa: Quy tắc sao lưu 3-2-1 giúp bảo vệ khóa luận và dữ liệu quan trọng.
        </figcaption>
      </figure>
    );
  }

  if (type === 'phishing-anatomy') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div className="max-w-2xl mx-auto rounded-lg bg-white border border-slate-200 p-4 font-mono text-xs sm:text-sm overflow-x-auto">
          <div className="flex flex-wrap items-center gap-y-2 leading-relaxed">
            <span className="text-slate-500">https://</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900 font-medium">daotao.edu.vn.</span>
            <span className="rounded bg-red-100 px-1.5 py-0.5 text-red-800 font-semibold">xacminh-nhanh.xyz</span>
            <span className="text-slate-500">/login</span>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans text-xs">
            <div className="rounded bg-slate-50 p-2.5 border border-slate-200">
              <div className="font-semibold text-slate-800">Giao thức (https://)</div>
              <div className="text-slate-600 mt-0.5">Chỉ mã hóa đường truyền, trang giả vẫn có thể có.</div>
            </div>
            <div className="rounded bg-amber-50 p-2.5 border border-amber-200">
              <div className="font-semibold text-amber-900">Tên miền phụ</div>
              <div className="text-amber-800 mt-0.5">Kẻ xấu tự đặt để đánh lừa mắt người đọc.</div>
            </div>
            <div className="rounded bg-red-50 p-2.5 border border-red-200">
              <div className="font-semibold text-red-900">Tên miền gốc thật</div>
              <div className="text-red-800 mt-0.5">Nằm ngay trước dấu `/` — đây mới là chủ trang!</div>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 text-center text-xs text-slate-500">
          Hình minh họa: Cách tách nhanh tên miền phụ và tên miền gốc trong một URL đáng ngờ.
        </figcaption>
      </figure>
    );
  }

  const labelMap: Record<Exclude<DiagramKey, 'cia-triad' | 'mfa-flow' | 'backup-321' | 'phishing-anatomy'>, { title: string; steps: Array<{ n: string; t: string; d: string }> }> = {
    'threat-landscape': {
      title: 'Bốn nhóm rủi ro phổ biến trên không gian mạng',
      steps: [
        { n: '01', t: 'Kỹ nghệ xã hội', d: 'Thao túng tâm lý qua email, SMS, cuộc gọi, mã QR.' },
        { n: '02', t: 'Mã độc (Malware)', d: 'Ẩn trong phần mềm crack, file lạ, tiện ích độc hại.' },
        { n: '03', t: 'Lộ / chiếm tài khoản', d: 'Mật khẩu yếu, dùng lại mật khẩu, thiếu MFA.' },
        { n: '04', t: 'Giả mạo bằng AI', d: 'Deepfake giọng nói/video và nội dung sai sự thật.' },
      ],
    },
    'password-layers': {
      title: 'Ba lớp củng cố bảo mật tài khoản & thiết bị',
      steps: [
        { n: '01', t: 'Cụm mật khẩu dài', d: 'Tối thiểu 12–16 ký tự, ngẫu nhiên, duy nhất.' },
        { n: '02', t: 'Trình quản lý mật khẩu', d: 'Lưu trữ mã hóa và đối chiếu đúng tên miền.' },
        { n: '03', t: 'Cập nhật & Mã hóa', d: 'Bản vá hệ điều hành, khóa màn hình, mã hóa ổ đĩa.' },
      ],
    },
    'data-lifecycle': {
      title: 'Nguyên tắc bảo vệ dữ liệu cá nhân',
      steps: [
        { n: '01', t: 'Thu thập tối thiểu', d: 'Chỉ cung cấp thông tin và quyền thực sự cần thiết.' },
        { n: '02', t: 'Ẩn danh khi chia sẻ', d: 'Xóa định danh trước khi đưa vào công cụ AI/bên ngoài.' },
        { n: '03', t: 'Kiểm soát quyền truy cập', d: 'Giới hạn người xem trên Drive và mạng xã hội.' },
        { n: '04', t: 'Hủy an toàn', d: 'Xé mờ tem vận đơn, xóa tệp trên máy công cộng.' },
      ],
    },
    'wifi-risk': {
      title: 'So sánh đường truyền khi dùng Wi-Fi công cộng',
      steps: [
        { n: '01', t: 'Wi-Fi mở (Rủi ro cao)', d: 'Dễ gặp trạm phát giả Evil Twin hoặc nghe lén.' },
        { n: '02', t: 'HTTPS + Đúng tên miền', d: 'Mã hóa nội dung giữa trình duyệt và máy chủ thật.' },
        { n: '03', t: '4G / 5G cá nhân (Khuyên dùng)', d: 'Ưu tiên cho ngân hàng, ví điện tử và dữ liệu nhạy cảm.' },
      ],
    },
    'social-privacy': {
      title: 'Khung 4 lớp quyền riêng tư mạng xã hội',
      steps: [
        { n: '01', t: 'Ẩn định danh', d: 'SĐT, email, ngày sinh để "Chỉ mình tôi".' },
        { n: '02', t: 'Ẩn danh sách bạn bè', d: 'Chặn kẻ gian quét người thân để giả mạo.' },
        { n: '03', t: 'Duyệt gắn thẻ (Tag)', d: 'Kiểm soát nội dung xuất hiện trên trang cá nhân.' },
        { n: '04', t: 'Chia sẻ chậm', d: 'Đăng ảnh sau khi rời đi, kiểm tra kỹ phông nền.' },
      ],
    },
    'ai-guardrails': {
      title: 'Khung sử dụng AI an toàn và kiểm chứng SIFT',
      steps: [
        { n: 'S', t: 'Stop (Dừng lại)', d: 'Giữ bình tĩnh trước nội dung gây sốc hoặc gấp gáp.' },
        { n: 'I', t: 'Investigate (Kiểm tra nguồn)', d: 'Xác định nguồn đăng chính thức hay vô danh.' },
        { n: 'F', t: 'Find (Đối chiếu)', d: 'Tìm thêm nguồn uy tín khác xác nhận.' },
        { n: 'T', t: 'Trace (Truy ngược gốc)', d: 'Tìm ảnh gốc, ngữ cảnh và không nhập dữ liệu mật.' },
      ],
    },
  };

  const info = labelMap[type];
  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50 p-6">
      <div className="text-sm font-semibold text-[#0B1F3A] mb-4">{info.title}</div>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${info.steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-3`}>
        {info.steps.map((s) => (
          <div key={s.n} className="rounded-lg bg-white border border-slate-200 p-4">
            <div className="font-mono text-xs font-semibold text-[#0284C7]">{s.n}</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">{s.t}</div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">{s.d}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
