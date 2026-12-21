import {
  ArrowRight,
  BookOpen,
  Compass,
  Eye,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Quote,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { TOTAL_CHAPTERS, TOTAL_LESSONS } from '../data/curriculum';
import { TOTAL_LAB_MODULES } from '../data/labsData';
import { QUIZZES } from '../data/quizzes';
import { Link } from '../lib/router';

const CORE_VALUES = [
  {
    icon: Lightbulb,
    title: 'Dễ hiểu & thực tiễn',
    desc: 'Diễn giải khái niệm an toàn thông tin bằng ngôn ngữ gần gũi, gắn với tình huống học tập và sinh hoạt hằng ngày của sinh viên.',
  },
  {
    icon: ShieldCheck,
    title: 'Chủ động & an toàn',
    desc: 'Rèn thói quen phòng ngừa trước khi sự cố xảy ra thông qua các bài thực hành mô phỏng hoàn toàn an toàn trên trình duyệt.',
  },
  {
    icon: Eye,
    title: 'Minh bạch & trung thực',
    desc: 'Tách bạch rõ ràng giữa kiến thức chuẩn, dữ liệu thật của người học và nội dung mẫu minh họa; không phóng đại hay dùng số liệu giả.',
  },
  {
    icon: HeartHandshake,
    title: 'Đồng hành học tập lâu dài',
    desc: 'Kết hợp lộ trình bài bản với Trợ lý AI giải thích theo ngữ cảnh để mỗi sinh viên có thể tự học theo tốc độ riêng.',
  },
];

const AUDIENCES = [
  {
    title: 'Sinh viên ngoài ngành CNTT',
    desc: 'Các bạn theo học kinh tế, ngôn ngữ, xã hội, sư phạm, y dược... cần nắm vững kỹ năng bảo vệ tài khoản và dữ liệu mà không cần nền tảng lập trình.',
  },
  {
    title: 'Tân sinh viên đại học',
    desc: 'Người mới làm quen với email trường học, cổng đào tạo, tài khoản ngân hàng số và môi trường sống tự lập dễ gặp lừa đảo trực tuyến.',
  },
  {
    title: 'Sinh viên CNTT năm đầu',
    desc: 'Muốn hệ thống hóa nhanh các nguyên lý nền tảng về CIA, xác thực, nhận diện tấn công xã hội và quản lý rủi ro thiết bị.',
  },
  {
    title: 'Câu lạc bộ & hoạt động kỹ năng số',
    desc: 'Nguồn học liệu, tình huống thảo luận và infographic trực quan phục vụ sinh hoạt chuyên đề tại trường đại học.',
  },
];

const TEAM_ROLES = [
  {
    role: 'Thiết kế UI/UX & Nhận diện thương hiệu',
    focus: 'Xây dựng bộ nhận diện Lá Chắn Số, cấu trúc điều hướng đa tầng, trải nghiệm học tập rõ ràng trên máy tính và điện thoại.',
  },
  {
    role: 'Kỹ thuật Full-stack & Tích hợp AI',
    focus: 'Phát triển nền tảng web, đồng bộ tiến độ người học qua Firebase, kết nối Trợ lý AI phía máy chủ và tối ưu hiệu năng.',
  },
  {
    role: 'Biên soạn & Kiểm duyệt học liệu ATTT',
    focus: 'Nghiên cứu, chuẩn hóa 7 chương bài học, kịch bản mô phỏng thực hành, ngân hàng câu hỏi kiểm tra và cẩm nang sinh viên.',
  },
  {
    role: 'Kiểm thử & Đảm bảo chất lượng',
    focus: 'Rà soát tính chính xác nội dung, kiểm tra quy tắc bảo mật dữ liệu, khả năng truy cập và độ ổn định các tính năng tương tác.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img
          src="/src/assets/images/about_campus_team_1797398460224.jpg"
          alt="Sinh viên đại học cùng nhau học tập và thảo luận bên máy tính"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/70" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Về chúng tôi · Digital Shield Academy
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Lá Chắn Số – Nền tảng giáo dục an toàn thông tin dành cho sinh viên
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-sky-100/85 leading-relaxed">
            Hiểu biết số – An toàn số – Làm chủ công nghệ. Chúng tôi biến kiến thức an ninh mạng nền tảng thành hành trình học tập dễ tiếp cận, trực quan và gắn liền thực tế.
          </p>
        </div>
      </section>

      {/* Featured mission quote */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center">
          <Quote className="h-8 w-8 text-[#0284C7] mx-auto" aria-hidden="true" />
          <blockquote className="mt-4 text-xl sm:text-2xl font-semibold text-[#0B1F3A] leading-relaxed">
            &ldquo;Lá Chắn Số hướng đến việc xây dựng một thế hệ sinh viên có kiến thức, tư duy và kỹ năng cần thiết để bảo vệ bản thân trong môi trường số.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Real platform metrics */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-200">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">{TOTAL_CHAPTERS}</p>
            <p className="mt-1 text-sm text-slate-600">Chương học nền tảng</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">{TOTAL_LESSONS}</p>
            <p className="mt-1 text-sm text-slate-600">Bài học kèm ví dụ thực tế</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">{TOTAL_LAB_MODULES}</p>
            <p className="mt-1 text-sm text-slate-600">Mô-đun thực hành mô phỏng</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">{QUIZZES.length}</p>
            <p className="mt-1 text-sm text-slate-600">Bài kiểm tra & thi cuối khóa</p>
          </div>
        </div>
      </section>

      {/* Project overview & rationale */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Giới thiệu dự án
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Học tập có cấu trúc, kết hợp thực hành và trợ lý AI
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Lá Chắn Số (Digital Shield Academy) được xây dựng như một nền tảng EdTech chuyên biệt về an toàn thông tin cơ bản cho sinh viên đại học. Thay vì chỉ trình bày văn bản lý thuyết khô khan, website kết hợp hệ thống bài học trực quan, sơ đồ minh họa, phòng thực hành tương tác, bài kiểm tra tự chấm điểm và Trợ lý Lá Chắn AI hỗ trợ giải thích thuật ngữ theo ngữ cảnh.
            </p>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Mọi tình huống mô phỏng (email giả mạo, kiểm tra độ mạnh mật khẩu, xử lý sự cố hay CTF cơ bản) đều được thiết kế an toàn tuyệt đối, giúp người học rút kinh nghiệm mà không gặp rủi ro thật.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Lý do hình thành
            </div>
            <h3 className="mt-2 text-xl font-bold text-[#0B1F3A]">
              Thu hẹp khoảng cách giữa thói quen số và nhận thức bảo mật
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Sinh viên là nhóm sử dụng Internet, mạng xã hội, ngân hàng số và công cụ AI thường xuyên nhất, nhưng phần lớn sinh viên ngoài ngành công nghệ lại ít được tiếp cận chương trình đào tạo an toàn thông tin bài bản.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] mt-2 shrink-0" aria-hidden="true" />
                <span>Các hình thức lừa đảo trực tuyến ngày càng tinh vi, đánh trực tiếp vào tâm lý vội vàng và thiếu thông tin.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] mt-2 shrink-0" aria-hidden="true" />
                <span>Tài liệu chuyên ngành thường quá nặng về kỹ thuật, khó áp dụng ngay cho người mới bắt đầu.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] mt-2 shrink-0" aria-hidden="true" />
                <span>Người học cần một không gian vừa đọc hiểu, vừa thử sai an toàn và có thể hỏi đáp ngay khi gặp khái niệm mới.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="h-10 w-10 rounded-lg bg-[#0B1F3A] text-cyan-300 flex items-center justify-center">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#0B1F3A]">Sứ mệnh</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Phổ cập kiến thức nền tảng và kỹ năng thực hành an toàn thông tin đến đông đảo sinh viên bằng phương pháp giáo dục hiện đại, ứng dụng AI hỗ trợ cá nhân hóa việc giải thích để ai cũng có thể học đúng và áp dụng ngay.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="h-10 w-10 rounded-lg bg-[#0284C7] text-white flex items-center justify-center">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#0B1F3A]">Tầm nhìn</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Trở thành người bạn đồng hành tin cậy trong hành trình trang bị năng lực công dân số cho sinh viên đại học, góp phần hình thành văn hóa sử dụng công nghệ và AI an toàn, tỉnh táo và có trách nhiệm.
            </p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">Giá trị cốt lõi</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Bốn nguyên tắc định hướng mọi nội dung học tập
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <Icon className="h-6 w-6 text-[#0284C7]" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-[#0B1F3A]">{val.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Target audience */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">Đối tượng hướng đến</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Thiết kế cho mọi sinh viên trong kỷ nguyên số
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {AUDIENCES.map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-base font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team structure */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
            <Users className="h-4 w-4" aria-hidden="true" />
            Cơ cấu nhóm phát triển
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Các vai trò chuyên môn trong dự án học thuật
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Đây là dự án phát triển nền tảng giáo dục số trong môi trường đại học. Danh sách dưới đây mô tả các vai trò chức năng chính (không sử dụng hồ sơ cá nhân giả lập).
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {TEAM_ROLES.map((member, idx) => (
            <div key={member.role} className="rounded-xl border border-slate-200 bg-white p-6 flex items-start gap-4">
              <span className="h-9 w-9 rounded-lg bg-[#0B1F3A] text-cyan-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                0{idx + 1}
              </span>
              <div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{member.role}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{member.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl bg-[#0B1F3A] text-white px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold">Sẵn sàng đồng hành cùng Lá Chắn Số?</h2>
            <p className="mt-2 text-sm sm:text-base text-sky-100/80 max-w-xl">
              Bắt đầu từ Chương 1 ngay hôm nay hoặc gửi góp ý để giúp chúng tôi hoàn thiện kho học liệu tốt hơn.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 transition-colors"
            >
              Khám phá kho học liệu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Liên hệ với chúng tôi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
