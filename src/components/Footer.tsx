import { Mail, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { YouTubeLogo, YOUTUBE_GUIDE_URL } from './VideoGuideSection';
import { Link } from '../lib/router';

export function Footer() {

  return (
    <footer className="no-print bg-[#0B1F3A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" aria-label="Lá Chắn Số">
            <BrandLogo variant="full" tone="light" size="md" showEnglish />
          </Link>
          <p className="text-sm font-medium text-cyan-200">
            “Hiểu biết số – An toàn số – Làm chủ công nghệ”
          </p>
          <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
            Nền tảng học tập trực tuyến tích hợp AI giúp sinh viên đại học hiểu đúng kiến thức nền tảng, thực hành tình huống thực tế và chủ động bảo vệ bản thân trên không gian mạng.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold text-white mb-4">Học tập</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/courses" className="hover:text-cyan-300 transition-colors">Kho học liệu (7 chương)</Link></li>
            <li><Link to="/ai" className="hover:text-cyan-300 transition-colors">Trợ lý Lá Chắn AI</Link></li>
            <li><Link to="/quizzes" className="hover:text-cyan-300 transition-colors">Kiểm tra – Đánh giá</Link></li>
            <li><Link to="/profile?tab=roadmap" className="hover:text-cyan-300 transition-colors">Lộ trình cá nhân</Link></li>
            <li><Link to="/profile?tab=certificate" className="hover:text-cyan-300 transition-colors">Chứng nhận hoàn thành</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-white mb-4">Phòng thực hành</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/labs/phishing" className="hover:text-cyan-300 transition-colors">Nhận diện email giả mạo</Link></li>
            <li><Link to="/labs/password" className="hover:text-cyan-300 transition-colors">Kiểm tra độ mạnh mật khẩu</Link></li>
            <li><Link to="/labs/scam" className="hover:text-cyan-300 transition-colors">Tình huống lừa đảo trực tuyến</Link></li>
            <li><Link to="/labs/incident" className="hover:text-cyan-300 transition-colors">Mô phỏng xử lý sự cố</Link></li>
            <li><Link to="/labs/ctf" className="hover:text-cyan-300 transition-colors">Thử thách kiến thức CTF</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-white mb-4">Thông tin liên hệ</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-cyan-300 shrink-0 mt-1" aria-hidden="true" />
              <span>68 Nguyễn Chí Thanh, Đống Đa, Hà Nội, Việt Nam</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 text-cyan-300 shrink-0 mt-1" aria-hidden="true" />
              <a
                href="mailto:Lachanso@gmail.com"
                className="text-slate-200 hover:text-cyan-300 transition-colors"
              >
                Email: Lachanso@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <YouTubeLogo className="h-[15px] w-[21px]" />
              <a
                href={YOUTUBE_GUIDE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-cyan-300 transition-colors"
              >
                Video hướng dẫn sử dụng
              </a>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link to="/handbook" className="hover:text-cyan-300 transition-colors">Cẩm nang</Link>
            <Link to="/about" className="hover:text-cyan-300 transition-colors">Về chúng tôi</Link>
            <Link to="/contact" className="hover:text-cyan-300 transition-colors">Liên hệ</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Lá Chắn Số – Digital Shield Academy. Nền tảng giáo dục an toàn thông tin.</p>
          <p>Mọi bài thực hành đều chạy trong môi trường mô phỏng an toàn.</p>
        </div>
      </div>
    </footer>
  );
}
