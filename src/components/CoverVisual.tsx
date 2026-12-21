import { useState } from 'react';
import { Shield } from 'lucide-react';

export type VisualSpec =
  | { kind: 'image'; src: string; alt: string; focus?: 'top' | 'center' }
  | {
      kind: 'svg';
      variant: 'privacy' | 'social' | 'device' | 'infographic-phishing' | 'infographic-mfa';
      alt: string;
    };

const FONT_STACK = "'Be Vietnam Pro', system-ui, -apple-system, sans-serif";

function ArchitecturalSvg({ variant, alt }: { variant: Extract<VisualSpec, { kind: 'svg' }>['variant']; alt: string }) {
  if (variant === 'privacy') {
    return (
      <svg viewBox="0 0 400 300" role="img" aria-label={alt} className="w-full h-full">
        <rect width="400" height="300" fill="#F1F5F9" />
        <g stroke="#CBD5E1" strokeWidth="1" opacity="0.6">
          <line x1="0" y1="60" x2="400" y2="60" />
          <line x1="0" y1="120" x2="400" y2="120" />
          <line x1="0" y1="180" x2="400" y2="180" />
          <line x1="0" y1="240" x2="400" y2="240" />
          <line x1="80" y1="0" x2="80" y2="300" />
          <line x1="160" y1="0" x2="160" y2="300" />
          <line x1="240" y1="0" x2="240" y2="300" />
          <line x1="320" y1="0" x2="320" y2="300" />
        </g>
        <circle cx="200" cy="150" r="96" fill="#0B1F3A" opacity="0.06" />
        <circle cx="200" cy="150" r="72" fill="#0B1F3A" opacity="0.1" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="4 4" />
        <rect x="132" y="96" width="136" height="108" rx="12" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="2" />
        <circle cx="170" cy="142" r="16" fill="#0B1F3A" />
        <circle cx="170" cy="138" r="5" fill="#22D3EE" />
        <path d="M161 151c2-4 5-6 9-6s7 2 9 6" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="200" y="128" width="48" height="6" rx="3" fill="#0B1F3A" />
        <rect x="200" y="142" width="36" height="5" rx="2.5" fill="#94A3B8" />
        <rect x="200" y="155" width="44" height="5" rx="2.5" fill="#CBD5E1" />
        <rect x="150" y="176" width="100" height="8" rx="4" fill="#E0F2FE" />
        <circle cx="268" cy="100" r="20" fill="#0284C7" />
        <path d="M261 100l5 5 9-10" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (variant === 'social') {
    return (
      <svg viewBox="0 0 400 300" role="img" aria-label={alt} className="w-full h-full">
        <rect width="400" height="300" fill="#0B1F3A" />
        <g stroke="#22D3EE" strokeWidth="1.2" opacity="0.28">
          <line x1="200" y1="150" x2="105" y2="85" />
          <line x1="200" y1="150" x2="295" y2="90" />
          <line x1="200" y1="150" x2="115" y2="220" />
          <line x1="200" y1="150" x2="290" y2="215" />
          <line x1="105" y1="85" x2="295" y2="90" />
          <line x1="115" y1="220" x2="290" y2="215" />
        </g>
        <circle cx="105" cy="85" r="20" fill="#102B50" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="295" cy="90" r="18" fill="#102B50" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="115" cy="220" r="18" fill="#102B50" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="290" cy="215" r="22" fill="#102B50" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="200" cy="150" r="56" fill="#0F2D52" stroke="#22D3EE" strokeWidth="2" />
        <path d="M200 112l30 12v20c0 19-12.5 34.5-30 39-17.5-4.5-30-20-30-39v-20l30-12z" fill="#22D3EE" opacity="0.16" stroke="#22D3EE" strokeWidth="2" />
        <circle cx="200" cy="142" r="9" fill="#FFFFFF" />
        <path d="M185 166c3-7 8.5-11 15-11s12 4 15 11" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  if (variant === 'device') {
    return (
      <svg viewBox="0 0 400 300" role="img" aria-label={alt} className="w-full h-full">
        <rect width="400" height="300" fill="#F8FAFC" />
        <g stroke="#E2E8F0" strokeWidth="1">
          <circle cx="200" cy="150" r="115" fill="none" />
          <circle cx="200" cy="150" r="85" fill="none" />
        </g>
        <rect x="86" y="88" width="184" height="118" rx="10" fill="#0B1F3A" />
        <rect x="96" y="98" width="164" height="96" rx="4" fill="#102B50" />
        <rect x="70" y="206" width="216" height="12" rx="6" fill="#CBD5E1" />
        <path d="M178 122l22 9v14c0 14-9.2 25-22 28.5-12.8-3.5-22-14.5-22-28.5v-14l22-9z" fill="#0284C7" opacity="0.25" stroke="#22D3EE" strokeWidth="2" />
        <path d="M169 148l6 6 12-13" stroke="#22D3EE" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="252" y="114" width="66" height="114" rx="12" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="2.5" />
        <rect x="260" y="126" width="50" height="86" rx="6" fill="#E0F2FE" />
        <rect x="275" y="158" width="20" height="16" rx="3" fill="#0284C7" />
        <path d="M279 158v-4a6 6 0 0 1 12 0v4" stroke="#0284C7" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }
  if (variant === 'infographic-phishing') {
    const items = [
      { num: '01', label: 'Tên miền gửi lạ', color: '#F87171', y: 109, lineX: 292 },
      { num: '02', label: 'Thúc giục khẩn cấp', color: '#FBBF24', y: 146, lineX: 292 },
      { num: '03', label: 'Lời chào chung chung', color: '#94A3B8', y: 184, lineX: 292 },
      { num: '04', label: 'Liên kết rút gọn / giả', color: '#38BDF8', y: 223, lineX: 292 },
      { num: '05', label: 'Tệp đính kèm rủi ro', color: '#A78BFA', y: 261, lineX: 292 },
    ];
    return (
      <svg
        viewBox="0 0 480 320"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={alt}
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="phish-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E2747" />
            <stop offset="100%" stopColor="#081629" />
          </linearGradient>
          <pattern id="phish-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E3A5F" strokeWidth="0.6" opacity="0.45" />
          </pattern>
        </defs>

        <rect width="480" height="320" fill="url(#phish-bg)" />
        <rect width="480" height="320" fill="url(#phish-grid)" />

        {/* Editorial top bar */}
        <rect x="28" y="24" width="18" height="2.5" rx="1.25" fill="#38BDF8" />
        <text x="53" y="29" fill="#38BDF8" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fontFamily={FONT_STACK}>
          INFOGRAPHIC · 01
        </text>
        <text x="452" y="29" textAnchor="end" fill="#94A3B8" fontSize="9.5" fontWeight="600" letterSpacing="0.6" fontFamily={FONT_STACK}>
          5 DẤU HIỆU PHISHING
        </text>
        <line x1="28" y1="42" x2="452" y2="42" stroke="#1E3A5F" strokeWidth="1" />

        {/* Email inspection card */}
        <rect x="28" y="60" width="268" height="232" rx="10" fill="#FFFFFF" />
        <path d="M28 70a10 10 0 0 1 10-10h248a10 10 0 0 1 10 10v16H28V70z" fill="#F1F5F9" />
        <circle cx="44" cy="73" r="3" fill="#CBD5E1" />
        <circle cx="55" cy="73" r="3" fill="#CBD5E1" />
        <circle cx="66" cy="73" r="3" fill="#CBD5E1" />
        <text x="282" y="76.5" textAnchor="end" fill="#64748B" fontSize="8.5" fontWeight="600" fontFamily={FONT_STACK}>
          Hộp thư đến
        </text>
        <line x1="28" y1="86" x2="296" y2="86" stroke="#E2E8F0" strokeWidth="1" />

        {/* 01 Sender */}
        <rect x="40" y="96" width="244" height="26" rx="5" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
        <text x="49" y="112.5" fill="#64748B" fontSize="9" fontWeight="600" fontFamily={FONT_STACK}>
          Từ:
        </text>
        <text x="68" y="112.5" fill="#B91C1C" fontSize="9.5" fontWeight="600" fontFamily={FONT_STACK}>
          hotro@daotao-xacthuc.info
        </text>
        <circle cx="271" cy="109" r="7.5" fill="#DC2626" />
        <text x="271" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily={FONT_STACK}>
          1
        </text>

        {/* 02 Subject */}
        <rect x="40" y="132" width="244" height="28" rx="5" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1" />
        <text x="49" y="149.5" fill="#92400E" fontSize="9.5" fontWeight="700" fontFamily={FONT_STACK}>
          [KHẨN] Khóa tài khoản sau 2 giờ
        </text>
        <circle cx="271" cy="146" r="7.5" fill="#D97706" />
        <text x="271" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily={FONT_STACK}>
          2
        </text>

        {/* 03 Generic greeting */}
        <rect x="40" y="170" width="244" height="28" rx="5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        <text x="49" y="182.5" fill="#334155" fontSize="8.8" fontWeight="600" fontFamily={FONT_STACK}>
          Kính gửi người dùng,
        </text>
        <rect x="49" y="188" width="164" height="4" rx="2" fill="#CBD5E1" />
        <circle cx="271" cy="184" r="7.5" fill="#475569" />
        <text x="271" y="187" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily={FONT_STACK}>
          3
        </text>

        {/* 04 Suspicious link */}
        <rect x="40" y="208" width="244" height="30" rx="5" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1" strokeDasharray="3 2" />
        <rect x="48" y="214" width="90" height="18" rx="4" fill="#0B1F3A" />
        <text x="93" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="600" fontFamily={FONT_STACK}>
          Xác minh ngay
        </text>
        <text x="146" y="226" fill="#0369A1" fontSize="8.5" fontWeight="600" fontFamily={FONT_STACK}>
          bit.ly/sv-login-99
        </text>
        <circle cx="271" cy="223" r="7.5" fill="#0284C7" />
        <text x="271" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily={FONT_STACK}>
          4
        </text>

        {/* 05 Attachment */}
        <rect x="40" y="248" width="244" height="26" rx="5" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1" />
        <rect x="49" y="254.5" width="10" height="13" rx="1.5" fill="#7C3AED" opacity="0.2" stroke="#7C3AED" strokeWidth="1.2" />
        <text x="66" y="264" fill="#5B21B6" fontSize="9" fontWeight="600" fontFamily={FONT_STACK}>
          xac_nhan_hoc_bong.zip
        </text>
        <circle cx="271" cy="261" r="7.5" fill="#7C3AED" />
        <text x="271" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily={FONT_STACK}>
          5
        </text>

        {/* Right legend checklist */}
        {items.map((item) => (
          <g key={item.num}>
            <line x1={item.lineX + 4} y1={item.y} x2="314" y2={item.y} stroke={item.color} strokeWidth="1" opacity="0.7" />
            <circle cx="314" cy={item.y} r="2.2" fill={item.color} />
            <rect x="322" y={item.y - 12} width="130" height="24" rx="5" fill="#102A4C" stroke="#1E3A5F" strokeWidth="1" />
            <text x="331" y={item.y + 3.5} fill={item.color} fontSize="9" fontWeight="700" fontFamily={FONT_STACK}>
              {item.num}
            </text>
            <text x="349" y={item.y + 3.5} fill="#E2E8F0" fontSize="9" fontWeight="500" fontFamily={FONT_STACK}>
              {item.label}
            </text>
          </g>
        ))}

        {/* Legend header */}
        <text x="322" y="76" fill="#94A3B8" fontSize="8.5" fontWeight="600" letterSpacing="0.8" fontFamily={FONT_STACK}>
          ĐIỂM CẦN ĐỐI CHIẾU
        </text>
        <line x1="322" y1="84" x2="452" y2="84" stroke="#1E3A5F" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 480 320"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={alt}
      className="w-full h-full"
    >
      <defs>
        <linearGradient id="mfa-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#EEF2F6" />
        </linearGradient>
      </defs>

      <rect width="480" height="320" fill="url(#mfa-bg)" />

      {/* Editorial header */}
      <rect x="28" y="24" width="18" height="2.5" rx="1.25" fill="#0284C7" />
      <text x="53" y="29" fill="#0369A1" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fontFamily={FONT_STACK}>
        INFOGRAPHIC · 02
      </text>
      <text x="452" y="29" textAnchor="end" fill="#475569" fontSize="9.5" fontWeight="600" letterSpacing="0.6" fontFamily={FONT_STACK}>
        SO SÁNH XÁC THỰC MFA
      </text>
      <line x1="28" y1="42" x2="452" y2="42" stroke="#CBD5E1" strokeWidth="1" />

      {/* Column 1: SMS OTP */}
      <rect x="28" y="114" width="130" height="156" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <rect x="42" y="114" width="102" height="3" rx="1.5" fill="#94A3B8" />
      <rect x="42" y="130" width="54" height="18" rx="4" fill="#F1F5F9" />
      <text x="69" y="142" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700" fontFamily={FONT_STACK}>
        MỨC CƠ BẢN
      </text>
      <text x="42" y="169" fill="#0B1F3A" fontSize="14" fontWeight="700" fontFamily={FONT_STACK}>
        SMS OTP
      </text>
      <text x="42" y="185" fill="#64748B" fontSize="9" fontWeight="500" fontFamily={FONT_STACK}>
        Tin nhắn 6 chữ số
      </text>
      {/* 2/5 strength bars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={42 + i * 21}
          y="200"
          width="17"
          height="5"
          rx="2.5"
          fill={i < 2 ? '#64748B' : '#E2E8F0'}
        />
      ))}
      <line x1="42" y1="219" x2="144" y2="219" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="46" cy="234" r="2.2" fill="#64748B" />
      <text x="54" y="237" fill="#334155" fontSize="8.8" fontFamily={FONT_STACK}>
        Dễ bật ban đầu
      </text>
      <circle cx="46" cy="251" r="2.2" fill="#D97706" />
      <text x="54" y="254" fill="#64748B" fontSize="8.8" fontFamily={FONT_STACK}>
        Rủi ro SIM swap
      </text>

      {/* Column 2: Authenticator */}
      <rect x="175" y="88" width="130" height="182" rx="10" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.4" />
      <rect x="189" y="88" width="102" height="3" rx="1.5" fill="#0284C7" />
      <rect x="189" y="104" width="68" height="18" rx="4" fill="#E0F2FE" />
      <text x="223" y="116" textAnchor="middle" fill="#0369A1" fontSize="8.5" fontWeight="700" fontFamily={FONT_STACK}>
        KHUYÊN DÙNG
      </text>
      <text x="189" y="143" fill="#0B1F3A" fontSize="14" fontWeight="700" fontFamily={FONT_STACK}>
        Authenticator
      </text>
      <text x="189" y="159" fill="#64748B" fontSize="9" fontWeight="500" fontFamily={FONT_STACK}>
        Ứng dụng tạo mã TOTP
      </text>
      {/* 4/5 strength bars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={189 + i * 21}
          y="174"
          width="17"
          height="5"
          rx="2.5"
          fill={i < 4 ? '#0284C7' : '#E0F2FE'}
        />
      ))}
      <line x1="189" y1="194" x2="291" y2="194" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="193" cy="210" r="2.2" fill="#0284C7" />
      <text x="201" y="213" fill="#334155" fontSize="8.8" fontFamily={FONT_STACK}>
        Đổi mã mỗi 30 giây
      </text>
      <circle cx="193" cy="228" r="2.2" fill="#0284C7" />
      <text x="201" y="231" fill="#334155" fontSize="8.8" fontFamily={FONT_STACK}>
        Độc lập sóng SIM
      </text>
      <circle cx="193" cy="246" r="2.2" fill="#0284C7" />
      <text x="201" y="249" fill="#334155" fontSize="8.8" fontFamily={FONT_STACK}>
        Dùng ngoại tuyến
      </text>

      {/* Column 3: Passkey */}
      <rect x="322" y="62" width="130" height="208" rx="10" fill="#0B1F3A" />
      <rect x="336" y="62" width="102" height="3" rx="1.5" fill="#22D3EE" />
      <rect x="336" y="78" width="60" height="18" rx="4" fill="#13325B" />
      <text x="366" y="90" textAnchor="middle" fill="#38BDF8" fontSize="8.5" fontWeight="700" fontFamily={FONT_STACK}>
        MỨC TỐI ƯU
      </text>
      <text x="336" y="117" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily={FONT_STACK}>
        Passkey
      </text>
      <text x="336" y="133" fill="#94A3B8" fontSize="9" fontWeight="500" fontFamily={FONT_STACK}>
        Sinh trắc học / FIDO2
      </text>
      {/* 5/5 strength bars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={336 + i * 21}
          y="148"
          width="17"
          height="5"
          rx="2.5"
          fill="#22D3EE"
        />
      ))}
      <line x1="336" y1="168" x2="438" y2="168" stroke="#1E3A5F" strokeWidth="1" />
      <circle cx="340" cy="184" r="2.2" fill="#22D3EE" />
      <text x="348" y="187" fill="#E2E8F0" fontSize="8.8" fontFamily={FONT_STACK}>
        Gắn chặt tên miền
      </text>
      <circle cx="340" cy="203" r="2.2" fill="#22D3EE" />
      <text x="348" y="206" fill="#E2E8F0" fontSize="8.8" fontFamily={FONT_STACK}>
        Chống web giả mạo
      </text>
      <circle cx="340" cy="222" r="2.2" fill="#22D3EE" />
      <text x="348" y="225" fill="#E2E8F0" fontSize="8.8" fontFamily={FONT_STACK}>
        Không nhập mã OTP
      </text>
      <circle cx="340" cy="241" r="2.2" fill="#22D3EE" />
      <text x="348" y="244" fill="#E2E8F0" fontSize="8.8" fontFamily={FONT_STACK}>
        Khóa bí mật cục bộ
      </text>

      {/* Bottom baseline scale */}
      <line x1="28" y1="288" x2="444" y2="288" stroke="#94A3B8" strokeWidth="1.2" />
      <path d="M440 284l6 4-6 4" fill="none" stroke="#0B1F3A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="240" y="304" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600" fontFamily={FONT_STACK}>
        Mức độ bảo vệ &amp; khả năng chống phishing tăng dần
      </text>
    </svg>
  );
}

const SVG_BG_BY_VARIANT: Record<Extract<VisualSpec, { kind: 'svg' }>['variant'], string> = {
  privacy: 'bg-[#F1F5F9]',
  social: 'bg-[#0B1F3A]',
  device: 'bg-[#F8FAFC]',
  'infographic-phishing': 'bg-[#081629]',
  'infographic-mfa': 'bg-[#EEF2F6]',
};

export function CoverVisual({ visual, className = '' }: { visual: VisualSpec; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (visual.kind === 'svg') {
    return (
      <div className={`relative overflow-hidden ${SVG_BG_BY_VARIANT[visual.variant]} ${className}`}>
        <ArchitecturalSvg variant={visual.variant} alt={visual.alt} />
      </div>
    );
  }

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] to-[#173C6E] flex items-center justify-center p-6 ${className}`}
        role="img"
        aria-label={visual.alt}
      >
        <div className="flex flex-col items-center gap-2 text-center text-sky-100">
          <Shield className="h-8 w-8 text-cyan-300" aria-hidden="true" />
          <span className="text-xs font-medium opacity-90">{visual.alt}</span>
        </div>
      </div>
    );
  }

  const positionClass = visual.focus === 'center' ? 'object-center' : 'object-[50%_20%]';

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={visual.src}
        alt={visual.alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${positionClass}`}
      />
    </div>
  );
}
