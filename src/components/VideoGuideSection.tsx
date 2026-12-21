import { useState } from 'react';
import { CheckCircle2, ExternalLink, Play } from 'lucide-react';

export const YOUTUBE_GUIDE_URL = 'https://youtu.be/ZoWPXmK83MU?si=CYtH1y1ru9tbrL3A';
const YOUTUBE_VIDEO_ID = 'ZoWPXmK83MU';
const YOUTUBE_MAXRES_THUMB = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`;
const YOUTUBE_HQ_THUMB = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;

export function YouTubeLogo({ className = 'h-4 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="28" height="20" rx="5.5" fill="#FF0000" />
      <path d="M11.4 5.9L18.4 10L11.4 14.1V5.9Z" fill="#FFFFFF" />
    </svg>
  );
}

export function VideoGuideSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(YOUTUBE_MAXRES_THUMB);

  return (
    <section id="video-huong-dan" className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7]">
            <YouTubeLogo className="h-[18px] w-[25px]" />
            <span>Video hướng dẫn sử dụng</span>
          </div>
          <h2 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
            Làm quen nhanh với Lá Chắn Số
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Xem video ngắn dưới đây để nắm cách truy cập các chương học liệu, thực hành mô phỏng an toàn, hỏi đáp với trợ lý AI và theo dõi tiến độ học tập của bạn.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
            {[
              'Cách mở kho học liệu 7 chương và làm bài kiểm tra sau mỗi chương.',
              'Cách sử dụng 5 phòng thực hành mô phỏng an toàn ngay trên trình duyệt.',
              'Cách đặt câu hỏi với Lá Chắn AI và xem chứng nhận hoàn thành.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {!isPlaying && (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#102B50] transition-colors whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Phát video ngay
              </button>
            )}
            <a
              href={YOUTUBE_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-red-300 hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
            >
              <YouTubeLogo className="h-4 w-[22px]" />
              <span>Mở trên YouTube</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-[#061224] shadow-lg">
            {isPlaying ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                title="Video hướng dẫn sử dụng website Lá Chắn Số"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Phát video hướng dẫn sử dụng website Lá Chắn Số"
                className="group relative w-full h-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <img
                  src={thumbSrc}
                  alt="Ảnh bìa video hướng dẫn sử dụng trang web Lá Chắn Số trên YouTube"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => {
                    if (thumbSrc !== YOUTUBE_HQ_THUMB) setThumbSrc(YOUTUBE_HQ_THUMB);
                  }}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/75 via-[#061224]/20 to-transparent transition-opacity group-hover:via-[#061224]/10" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center rounded-2xl bg-white/95 p-2 shadow-xl transition-transform duration-200 group-hover:scale-110">
                    <YouTubeLogo className="h-10 w-14 sm:h-11 sm:w-16" />
                  </span>
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-center justify-between gap-3 text-white">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <YouTubeLogo className="h-4 w-[22px]" />
                    <span className="text-sm font-semibold truncate">
                      Hướng dẫn sử dụng website Lá Chắn Số
                    </span>
                  </div>
                  <span className="text-xs font-medium text-sky-100 whitespace-nowrap shrink-0">
                    Nhấn để xem
                  </span>
                </div>
              </button>
            )}
          </div>
          <p className="mt-3 text-xs text-slate-500 flex items-center justify-between gap-2 flex-wrap">
            <span>Video phát trực tiếp từ YouTube. Bạn cũng có thể mở liên kết sang tab mới bất cứ lúc nào.</span>
            <a
              href={YOUTUBE_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0284C7] hover:text-[#0B1F3A] transition-colors"
            >
              <YouTubeLogo className="h-3 w-[17px]" />
              <span>youtu.be/ZoWPXmK83MU</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
