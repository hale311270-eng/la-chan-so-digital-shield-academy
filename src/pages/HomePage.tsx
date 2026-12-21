import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  KeyRound,
  MailWarning,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { CHAPTERS, TOTAL_CHAPTERS, TOTAL_LESSONS } from '../data/curriculum';
import { TOTAL_LAB_MODULES } from '../data/labsData';
import { TOTAL_QUIZZES } from '../data/quizzes';
import { HANDBOOK_ARTICLES } from '../data/handbook';
import { CoverVisual } from '../components/CoverVisual';
import { VideoGuideSection } from '../components/VideoGuideSection';
import { Link, useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';

const HERO_IMAGE = '/src/assets/images/hero_digital_shield_1797398456728.jpg';
const MISSION_IMAGE = '/src/assets/images/about_campus_team_1797398460224.jpg';

const LAB_CARDS = [
  {
    id: 'phishing',
    title: 'Nhận diện email giả mạo',
    desc: 'Soi tên miền người gửi, URL đích, tệp đính kèm và phân loại 5 email mô phỏng.',
    to: '/labs/phishing',
    icon: MailWarning,
    meta: '5 mẫu email',
  },
  {
    id: 'password',
    title: 'Kiểm tra độ mạnh mật khẩu',
    desc: 'Phân tích entropy, mẫu yếu và tạo cụm mật khẩu an toàn ngay trên trình duyệt.',
    to: '/labs/password',
    icon: KeyRound,
    meta: 'Chạy 100% cục bộ',
  },
  {
    id: 'scam',
    title: 'Tình huống lừa đảo trực tuyến',
    desc: 'Ứng xử trước 5 kịch bản: giả danh công an, mượn tiền, CTV chốt đơn, QR, shipper.',
    to: '/labs/scam',
    icon: ShieldAlert,
    meta: '5 kịch bản',
  },
  {
    id: 'incident',
    title: 'Mô phỏng xử lý sự cố',
    desc: 'Luyện quy trình phản ứng từng bước khi mất tài khoản, lộ CCCD hay nghi nhiễm mã độc.',
    to: '/labs/incident',
    icon: Target,
    meta: '4 mô phỏng',
  },
  {
    id: 'ctf',
    title: 'Thử thách CTF cơ bản',
    desc: 'Giải mã Base64, Caesar, phân tích URL, HTTP header và EXIF để tích điểm.',
    to: '/labs/ctf',
    icon: Sparkles,
    meta: '6 thử thách',
  },
];

const SAMPLE_FEEDBACK = [
  {
    role: 'Minh họa · Sinh viên năm nhất khối Kinh tế',
    quote:
      '“Cách giải thích bộ ba CIA và phần đọc tên miền URL rất dễ hình dung, không bị ngợp bởi thuật ngữ kỹ thuật. Mình đã áp dụng ngay để kiểm tra lại email và quyền riêng tư mạng xã hội.”',
  },
  {
    role: 'Minh họa · Sinh viên chuẩn bị đi thực tập',
    quote:
      '“Chương về AI và an toàn thông tin giúp mình biết cách ẩn danh dữ liệu trước khi dùng chatbot chỉnh sửa CV và hiểu rõ dấu hiệu nhận diện cuộc gọi Deepfake.”',
  },
  {
    role: 'Minh họa · Thành viên CLB kỹ năng sinh viên',
    quote:
      '“Phòng thực hành soi email phishing và mô phỏng xử lý sự cố giúp nhớ lâu hơn hẳn so với chỉ đọc lý thuyết. Khi gặp chiêu trò mới mình có thể hỏi ngay Lá Chắn AI.”',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const { user, openAuthModal, progress } = useProgress();

  const firstSixChapters = CHAPTERS.slice(0, 6);
  const seventhChapter = CHAPTERS[6];
  const featuredArticles = HANDBOOK_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#061224] text-white">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Sinh viên đại học học tập trên máy tính trong không gian công nghệ hiện đại cùng biểu tượng lá chắn số"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/70 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm font-medium text-cyan-300 tracking-wide">
              Lá Chắn Số · Digital Shield Academy
            </p>
            <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-white">
              Làm chủ công nghệ – Bảo vệ thế giới số
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Nền tảng học tập thông minh giúp sinh viên hiểu đúng, thực hành tốt và chủ động bảo vệ bản thân trước những nguy cơ trên không gian mạng.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#061224] hover:bg-cyan-300 transition-colors whitespace-nowrap"
              >
                Bắt đầu học tập
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/ai"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <Bot className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                Khám phá trợ lý AI
              </Link>
            </div>
            <p className="mt-6 text-xs text-slate-300/90">
              Hiểu biết số – An toàn số – Làm chủ công nghệ · Miễn phí cho sinh viên đại học
            </p>
          </div>
        </div>
      </section>

      {/* Real Platform Counts Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { value: TOTAL_CHAPTERS, label: 'Chương học liệu cốt lõi', note: 'Từ nhập môn đến AI an toàn' },
              { value: TOTAL_LESSONS, label: 'Bài học chuyên sâu', note: 'Có ví dụ, sơ đồ & câu hỏi' },
              { value: TOTAL_LAB_MODULES, label: 'Mô-đun thực hành', note: 'Chạy mô phỏng an toàn' },
              { value: TOTAL_QUIZZES, label: 'Bài kiểm tra đánh giá', note: 'Chấm điểm & giải thích ngay' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-900">{stat.label}</div>
                <div className="text-xs text-slate-500">{stat.note}</div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[11.5px] text-slate-500">
            Số liệu phản ánh trực tiếp khối lượng học liệu, mô-đun thực hành và bài kiểm tra hiện có trên nền tảng.
          </p>
        </div>
      </section>

      {/* 1. Mission */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0284C7]">Sứ mệnh của Lá Chắn Số</p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
              Đưa kiến thức an toàn thông tin trở nên gần gũi với mọi sinh viên
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Không cần xuất phát điểm chuyên sâu về công nghệ thông tin, mỗi sinh viên đều cần hiểu cách bảo vệ tài khoản, dữ liệu cá nhân, thiết bị học tập và tỉnh táo trước lừa đảo trực tuyến hay nội dung giả mạo từ AI.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Hiểu biết số</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Học đúng bản chất qua ngôn ngữ tiếng Việt sáng rõ và sơ đồ trực quan.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">An toàn số</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Rèn phản xạ nhận diện rủi ro bằng các bài mô phỏng sát đời sống đại học.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Làm chủ công nghệ</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Ứng dụng AI và Internet hiệu quả, có trách nhiệm và tôn trọng quyền riêng tư.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200">
              <img
                src={MISSION_IMAGE}
                alt="Nhóm sinh viên đại học thảo luận và học tập cùng máy tính tại không gian sáng tạo"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Knowledge Catalog */}
      <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#0284C7]">Kho học liệu có cấu trúc</p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                7 chương kiến thức nền tảng
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
            >
              Xem toàn bộ kho học liệu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {firstSixChapters.map((ch) => {
              const done = ch.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
              return (
                <article
                  key={ch.id}
                  onClick={() => navigate(`/courses/${ch.id}`)}
                  className="group cursor-pointer rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col hover:border-sky-300 hover:shadow-md transition-all duration-200"
                >
                  <CoverVisual visual={ch.cover} className="aspect-[4/3] w-full group-hover:scale-[1.02] transition-transform duration-300" />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span className="font-semibold text-[#0284C7]">Chương {ch.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.lessons.length} bài</span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                      {ch.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                      {ch.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>{ch.estimatedHours}</span>
                      <span className="font-medium text-slate-700 tabular-nums">
                        {done}/{ch.lessons.length} bài xong
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {seventhChapter && (
            <article
              onClick={() => navigate(`/courses/${seventhChapter.id}`)}
              className="mt-6 group cursor-pointer rounded-xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-sky-300 hover:shadow-md transition-all duration-200"
            >
              <div className="lg:col-span-5">
                <CoverVisual visual={seventhChapter.cover} className="aspect-[4/3] lg:aspect-auto lg:h-full w-full" />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <span className="font-semibold text-[#0284C7]">Chương {seventhChapter.number} · Chuyên đề trọng tâm</span>
                  <span aria-hidden="true">·</span>
                  <span>{seventhChapter.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{seventhChapter.lessons.length} bài</span>
                </div>
                <h3 className="mt-2 text-2xl font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                  {seventhChapter.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  {seventhChapter.description}
                </p>
                <div className="mt-5 flex items-center gap-4 text-sm font-semibold text-[#0B1F3A]">
                  <span className="inline-flex items-center gap-1.5">
                    Khám phá chuyên đề
                    <ArrowRight className="h-4 w-4 text-[#0284C7]" />
                  </span>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 3. Beginner Learning Path */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0284C7]">Lộ trình gợi ý cho người mới</p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              4 chặng xây dựng lá chắn số cá nhân
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Nắm vững nền tảng',
                desc: 'Học Chương 1 để hiểu mô hình CIA và các mối nguy cơ quen thuộc trên mạng.',
                to: '/courses/ch1',
                cta: 'Vào Chương 1',
              },
              {
                step: '02',
                title: 'Khóa chặt tài khoản & dữ liệu',
                desc: 'Hoàn thành Chương 2 & 3, tạo cụm mật khẩu mạnh, bật MFA và kiểm soát quyền riêng tư.',
                to: '/courses/ch2',
                cta: 'Vào Chương 2',
              },
              {
                step: '03',
                title: 'Thực chiến phòng lừa đảo',
                desc: 'Học Chương 4, 5, 6 kết hợp luyện tập soi email phishing và tình huống lừa đảo.',
                to: '/labs/phishing',
                cta: 'Vào Phòng thực hành',
              },
              {
                step: '04',
                title: 'Làm chủ AI & nhận chứng nhận',
                desc: 'Học Chương 7 về AI an toàn, hoàn thành bài thi cuối khóa (≥ 70%) để mở chứng nhận.',
                to: '/quizzes/quiz-final',
                cta: 'Xem bài thi cuối khóa',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-sm font-semibold text-[#0284C7]">{item.step}.</div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  to={item.to}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3b. Tutorial Video Guide */}
      <VideoGuideSection />

      {/* 4. AI Tutor Showcase */}
      <section className="py-16 sm:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-cyan-300">Chức năng trọng tâm</p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              Học nhanh hơn cùng gia sư Lá Chắn AI
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Đặt câu hỏi bằng tiếng Việt bất cứ khi nào bạn gặp thuật ngữ khó hiểu. Lá Chắn AI hoạt động với 6 chế độ học tập chuyên biệt trong phạm vi giáo dục an toàn thông tin.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
              {[
                'Giải thích thuật ngữ phức tạp bằng ví dụ đời sống sinh viên.',
                'Tóm tắt nhanh bất kỳ bài học nào trong 7 chương.',
                'Tạo câu hỏi trắc nghiệm ôn tập kèm giải thích đúng – sai.',
                'Gợi ý lộ trình học và phòng thực hành phù hợp tiếp theo.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to="/ai"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#061224] hover:bg-cyan-300 transition-colors"
              >
                <Bot className="h-4 w-4" />
                Trò chuyện với Lá Chắn AI
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl bg-white text-slate-900 border border-slate-700/40 overflow-hidden shadow-2xl">
              <div className="px-5 py-3.5 bg-[#102B50] text-white flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Bot className="h-4 w-4 text-cyan-300" />
                  Lá Chắn AI · Minh họa giao diện hỏi đáp
                </div>
                <span className="text-xs text-sky-200/80">Ví dụ mẫu</span>
              </div>
              <div className="p-5 sm:p-6 space-y-4 bg-slate-50">
                <div className="flex justify-end">
                  <div className="rounded-xl bg-[#0B1F3A] text-white px-4 py-2.5 text-sm max-w-[80%]">
                    Phishing là gì và làm sao nhận biết một email lừa đảo?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-700 max-w-[88%] space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-slate-900">Phishing</strong> là hình thức giả mạo tổ chức uy tín (nhà trường, ngân hàng, đơn vị giao hàng) để dụ bạn nhập mật khẩu, mã OTP hoặc tải tệp độc hại.
                    </p>
                    <p className="text-xs sm:text-sm">
                      <strong className="text-slate-900">3 điểm kiểm tra nhanh:</strong> (1) Tên miền người gửi có lệch đuôi `.edu.vn` / chính thức không? (2) Có thúc giục khẩn cấp như “khóa tài khoản trong 2 giờ”? (3) Di chuột vào đường link xem URL đích có trùng khớp không.
                    </p>
                    <p className="text-xs text-[#0284C7] font-medium">
                      Gợi ý: Thử sức ngay tại Phòng thực hành Nhận diện email giả mạo (5 mẫu mô phỏng).
                    </p>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  {[
                    'Deepfake có thể gây nguy hiểm gì?',
                    'Mật khẩu như thế nào được xem là an toàn?',
                    'Xác thực hai yếu tố hoạt động như thế nào?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => navigate(`/ai?q=${encodeURIComponent(prompt)}`)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 hover:border-[#0284C7] hover:text-[#0B1F3A] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Practice Labs */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0284C7]">Phòng thực hành tương tác</p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Học đi đôi với hành trong môi trường mô phỏng an toàn
              </h2>
            </div>
            <Link
              to="/labs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1F3A] whitespace-nowrap"
            >
              Mở phòng thực hành
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LAB_CARDS.map((lab) => {
              const Icon = lab.icon;
              return (
                <Link
                  key={lab.id}
                  to={lab.to}
                  className="group rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-sky-300 hover:bg-slate-50/50 transition-all"
                >
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                      {lab.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{lab.desc}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{lab.meta}</span>
                    <span className="font-semibold text-[#0B1F3A] inline-flex items-center gap-1">
                      Thực hành
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-lg bg-[#0B1F3A] text-cyan-300 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">Cam kết mô phỏng an toàn</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Mọi email, mật khẩu mẫu và tình huống sự cố đều vận hành hoàn toàn tách biệt phục vụ giáo dục. Không gửi hay lưu mật khẩu thật và không thực hiện tấn công vào hệ thống thật.
                </p>
              </div>
              <Link
                to="/quizzes"
                className="mt-5 pt-3 border-t border-slate-200 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0B1F3A]"
              >
                <ClipboardCheck className="h-4 w-4" />
                Sang khu vực Kiểm tra – Đánh giá
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Real-world Scenarios + 7. Assessments */}
      <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-semibold text-[#0284C7]">Tình huống an toàn thông tin thực tế</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Bạn sẽ xử lý thế nào khi gặp những tình huống này?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  label: 'Tình huống 01 · Cuộc gọi thoại',
                  title: 'Giả danh cán bộ yêu cầu cài tệp `.apk`',
                  desc: 'Đọc đúng họ tên và năm sinh, yêu cầu giữ bí mật với gia đình và cài ứng dụng xác minh ngoài kho ứng dụng.',
                  to: '/labs/scam',
                },
                {
                  label: 'Tình huống 02 · Mạng xã hội',
                  title: 'Bạn thân nhắn Messenger mượn tiền gấp',
                  desc: 'Nhờ chuyển khoản vào số tài khoản mang tên người lạ vì lý do ứng dụng ngân hàng bị lỗi.',
                  to: '/labs/scam',
                },
                {
                  label: 'Tình huống 03 · Thiết bị',
                  title: 'Laptop tự tắt diệt virus sau khi cài phần mềm lạ',
                  desc: 'Biết chính xác bước nào cần làm đầu tiên: ngắt mạng, đổi mật khẩu trên máy sạch và cách làm sạch thiết bị.',
                  to: '/labs/incident',
                },
              ].map((sc) => (
                <div key={sc.title} className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-slate-500">{sc.label}</div>
                    <h3 className="mt-2 text-base font-bold text-slate-900">{sc.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{sc.desc}</p>
                  </div>
                  <Link
                    to={sc.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1F3A]"
                  >
                    Thử chọn cách xử lý
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#0284C7]">Kiểm tra – Đánh giá</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Đo lường năng lực an toàn số sau mỗi chương
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Hệ thống gồm 7 bài kiểm tra theo chương, bài trắc nghiệm tổng hợp, đánh giá tình huống thực tế và bài thi cuối khóa 15 câu. Chấm điểm tự động, có đồng hồ tùy chọn và giải thích chi tiết từng đáp án.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <Link
                to="/quizzes?tab=chapter"
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 hover:border-sky-300 transition-colors"
              >
                <BookOpen className="h-4 w-4 text-[#0284C7]" />
                <div className="mt-2 text-sm font-semibold text-slate-900">Theo chương</div>
                <div className="text-xs text-slate-500 mt-0.5">7 bài · 5 câu/bài</div>
              </Link>
              <Link
                to="/quizzes?tab=comprehensive"
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 hover:border-sky-300 transition-colors"
              >
                <ClipboardCheck className="h-4 w-4 text-[#0284C7]" />
                <div className="mt-2 text-sm font-semibold text-slate-900">Tổng hợp</div>
                <div className="text-xs text-slate-500 mt-0.5">10 câu chọn lọc</div>
              </Link>
              <Link
                to="/quizzes?tab=scenario"
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 hover:border-sky-300 transition-colors"
              >
                <ShieldAlert className="h-4 w-4 text-[#0284C7]" />
                <div className="mt-2 text-sm font-semibold text-slate-900">Tình huống</div>
                <div className="text-xs text-slate-500 mt-0.5">6 kịch bản thực tế</div>
              </Link>
              <Link
                to="/quizzes/quiz-final"
                className="rounded-lg bg-[#0B1F3A] text-white p-4 hover:bg-[#102B50] transition-colors"
              >
                <Award className="h-4 w-4 text-cyan-300" />
                <div className="mt-2 text-sm font-semibold">Thi cuối khóa</div>
                <div className="text-xs text-sky-200/85 mt-0.5">15 câu · Chứng nhận</div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Handbook & Alerts */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#0284C7]">Tin tức – Cẩm nang</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Cảnh báo mẫu hình lừa đảo &amp; cẩm nang sinh viên
              </h2>
            </div>
            <Link
              to="/handbook"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1F3A] whitespace-nowrap"
            >
              Xem tất cả bài viết
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((art) => (
              <article
                key={art.id}
                onClick={() => navigate(`/handbook/${art.id}`)}
                className="group cursor-pointer rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-sky-300 transition-colors"
              >
                <CoverVisual visual={art.visual} className="aspect-[4/3] w-full" />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-slate-500">
                    <span>{art.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{art.readMin} phút đọc</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors leading-snug">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">{art.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Sample Learner Feedback (Clearly labeled illustrative data) */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#0284C7]">
              Đánh giá &amp; phản hồi minh họa (Dữ liệu mẫu)
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Giá trị kỳ vọng dành cho người học
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Lưu ý: Các đoạn phản hồi dưới đây là nội dung minh họa mẫu mô phỏng góc nhìn của sinh viên theo mục tiêu đào tạo (chưa phải khảo sát thống kê thực tế).
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_FEEDBACK.map((fb) => (
              <blockquote
                key={fb.role}
                className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-700 leading-relaxed">{fb.quote}</p>
                <footer className="mt-5 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {fb.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA Banner */}
      <section className="bg-gradient-to-r from-[#071529] via-[#0B1F3A] to-[#102E57] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Bắt đầu xây dựng thói quen an toàn số ngay hôm nay
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Khám phá miễn phí toàn bộ {TOTAL_CHAPTERS} chương học liệu, {TOTAL_LAB_MODULES} mô-đun thực hành và gia sư Lá Chắn AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#061224] hover:bg-cyan-300 transition-colors"
            >
              Vào kho học liệu
              <ArrowRight className="h-4 w-4" />
            </Link>
            {!user && (
              <button
                type="button"
                onClick={openAuthModal}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Đăng nhập để lưu tiến độ
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
