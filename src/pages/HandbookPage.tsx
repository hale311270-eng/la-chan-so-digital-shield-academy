import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  FlaskConical,
  Info,
  Search,
} from 'lucide-react';
import { CoverVisual } from '../components/CoverVisual';
import { HANDBOOK_ARTICLES, HANDBOOK_CATEGORIES } from '../data/handbook';
import { Link } from '../lib/router';

function renderInlineCode(text: string): React.ReactNode[] {
  const segments = text.split(/(`[^`]+`)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('`') && seg.endsWith('`') && seg.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-[#0B1F3A]"
        >
          {seg.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

function PhishingInfographic() {
  const signs = [
    {
      num: '01',
      title: 'Địa chỉ người gửi bất thường',
      desc: 'Tên hiển thị có thể giống trường học hoặc ngân hàng, nhưng phần sau dấu @ lại dùng tên miền lạ hoặc sai một ký tự (ví dụ: .xyz, .net thay vì .edu.vn).',
      tip: 'Luôn chạm/nhấn mở rộng dòng "Từ (From)" để xem địa chỉ thật.',
    },
    {
      num: '02',
      title: 'Ngữ điệu hối thúc, gây sợ hãi',
      desc: 'Đe dọa khóa tài khoản trong 24 giờ, hủy học bổng hoặc yêu cầu xác minh khẩn cấp để bạn không kịp kiểm chứng.',
      tip: 'Càng bị giục gấp, càng nên dừng lại 1 phút trước khi hành động.',
    },
    {
      num: '03',
      title: 'Đường dẫn ẩn sau nút bấm',
      desc: 'Văn bản hiển thị một địa chỉ uy tín nhưng liên kết đích dẫn tới trang đăng nhập giả mạo.',
      tip: 'Di chuột (hoặc nhấn giữ trên điện thoại) để đọc tên miền gốc trước dấu / đầu tiên.',
    },
    {
      num: '04',
      title: 'Tệp đính kèm đáng ngờ',
      desc: 'Yêu cầu tải hóa đơn dạng .zip, .exe, .apk hoặc tệp Word/Excel đòi bật Macro.',
      tip: 'Không mở tệp lạ gửi từ nguồn chưa xác nhận; liên hệ lại qua kênh chính thức.',
    },
    {
      num: '05',
      title: 'Đòi hỏi mật khẩu, OTP hoặc chuyển tiền',
      desc: 'Nhà trường, ngân hàng và cơ quan chức năng không bao giờ yêu cầu gửi mật khẩu hay mã OTP qua email.',
      tip: 'Tự gõ địa chỉ trang chính thức từ dấu trang trình duyệt để kiểm tra thông báo.',
    },
  ];

  return (
    <div className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
        Infographic tóm tắt nhanh
      </p>
      <h2 className="mt-1 text-xl font-bold text-[#0B1F3A]">
        5 vị trí cần kiểm tra khi đọc một email đáng ngờ
      </h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {signs.map((item) => (
          <div key={item.num} className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-3.5">
              <span className="h-8 w-8 rounded-md bg-[#0B1F3A] text-cyan-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                {item.num}
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                <p className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs font-medium text-[#0284C7]">
                  Mẹo: {item.tip}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MfaComparisonInfographic() {
  const rows = [
    {
      method: 'SMS OTP',
      security: 'Trung bình',
      phishingResist: 'Thấp (có thể bị đánh cắp nếu nhập vào web giả hoặc SIM-swap)',
      convenience: 'Cao – không cần cài thêm ứng dụng',
      recommended: 'Tối thiểu cho tài khoản phụ khi chưa có lựa chọn khác',
    },
    {
      method: 'Ứng dụng Authenticator (TOTP)',
      security: 'Cao',
      phishingResist: 'Khá – mã tạo ngoại tuyến mỗi 30 giây, không phụ thuộc sóng di động',
      convenience: 'Khá – mở ứng dụng để lấy mã 6 số',
      recommended: 'Email sinh viên, mạng xã hội, kho lưu trữ đám mây',
    },
    {
      method: 'Passkey / Khóa bảo mật (FIDO2)',
      security: 'Rất cao',
      phishingResist: 'Rất cao – gắn chặt với tên miền gốc, từ chối trang giả mạo',
      convenience: 'Cao – mở khóa bằng vân tay, khuôn mặt hoặc PIN thiết bị',
      recommended: 'Email gốc, tài khoản quan trọng nhất đã hỗ trợ Passkey',
    },
  ];

  return (
    <div className="my-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="bg-[#0B1F3A] px-6 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
          Bảng đối chiếu trực quan
        </p>
        <h2 className="mt-0.5 text-lg font-bold">
          So sánh 3 phương thức xác thực đa yếu tố (MFA)
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
            <tr>
              <th className="px-5 py-3.5">Phương thức</th>
              <th className="px-4 py-3.5">Mức độ bảo vệ</th>
              <th className="px-4 py-3.5">Chống Phishing</th>
              <th className="px-4 py-3.5">Sự tiện lợi</th>
              <th className="px-5 py-3.5">Khuyến nghị dùng</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row) => (
              <tr key={row.method} className="align-top">
                <td className="px-5 py-4 font-semibold text-[#0B1F3A] whitespace-nowrap">
                  {row.method}
                </td>
                <td className="px-4 py-4 font-medium text-slate-800 whitespace-nowrap">
                  {row.security}
                </td>
                <td className="px-4 py-4 text-slate-600 leading-relaxed min-w-[200px]">
                  {row.phishingResist}
                </td>
                <td className="px-4 py-4 text-slate-600 leading-relaxed min-w-[160px]">
                  {row.convenience}
                </td>
                <td className="px-5 py-4 text-slate-700 leading-relaxed min-w-[190px]">
                  {row.recommended}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ArticleDetail({ articleId }: { articleId: string }) {
  const article = HANDBOOK_ARTICLES.find((a) => a.id === articleId);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <BookOpen className="h-10 w-10 text-slate-400 mx-auto" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-[#0B1F3A]">Không tìm thấy bài viết</h1>
        <p className="mt-2 text-sm text-slate-600">
          Bài viết bạn tìm kiếm không tồn tại hoặc đã được di chuyển trong chuyên mục cẩm nang.
        </p>
        <Link
          to="/handbook"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#102B50] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Tin tức – Cẩm nang
        </Link>
      </div>
    );
  }

  const related = [
    ...HANDBOOK_ARTICLES.filter((a) => a.id !== article.id && a.category === article.category),
    ...HANDBOOK_ARTICLES.filter((a) => a.id !== article.id && a.category !== article.category),
  ].slice(0, 3);

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <article className="bg-white pb-16">
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <Link
            to="/handbook"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại Tin tức – Cẩm nang
          </Link>
          <p className="mt-5 text-xs font-medium text-[#0284C7]">
            {article.category} · <span className="tabular-nums">{article.readMin} phút đọc</span> · Tài liệu thường trực
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <CoverVisual visual={article.visual} className="w-full aspect-[16/9] max-h-[420px] rounded-xl border border-slate-200" />

        {article.infographicType === 'phishing-5-signs' && <PhishingInfographic />}
        {article.infographicType === 'mfa-comparison' && <MfaComparisonInfographic />}

        <div className="mt-8 space-y-8">
          {article.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-3">
              <h2 className="text-xl font-bold text-[#0B1F3A]">{section.heading}</h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base text-slate-700 leading-relaxed">
                  {renderInlineCode(p)}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-3 space-y-2.5">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] mt-2.5 shrink-0" aria-hidden="true" />
                      <span>{renderInlineCode(b)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {article.checklist && article.checklist.length > 0 && (
          <div className="mt-10 rounded-xl border border-sky-200 bg-sky-50/50 p-6">
            <h2 className="text-base font-bold text-[#0B1F3A]">Danh sách kiểm tra nhanh</h2>
            <p className="mt-1 text-xs text-slate-600">
              Bạn có thể đánh dấu trực tiếp từng mục khi tự rà soát tài khoản và thiết bị của mình.
            </p>
            <ul className="mt-4 space-y-2.5">
              {article.checklist.map((item, idx) => {
                const checked = Boolean(checkedItems[idx]);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className="w-full text-left flex items-start gap-3 rounded-lg bg-white border border-slate-200 px-4 py-3 text-sm hover:border-[#0284C7] transition-colors"
                      aria-pressed={checked}
                    >
                      <span
                        className={`h-5 w-5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          checked
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className={checked ? 'line-through text-slate-500' : 'text-slate-800'}>
                        {renderInlineCode(item)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Next step CTA */}
        <div className="mt-10 rounded-xl bg-[#0B1F3A] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold">Muốn hiểu sâu hơn hoặc thực hành ngay?</h3>
            <p className="mt-1 text-sm text-sky-100/80">
              Đặt câu hỏi cho Trợ lý Lá Chắn AI hoặc thử sức với các tình huống mô phỏng an toàn.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/ai"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 transition-colors"
            >
              <Bot className="h-4 w-4" />
              Hỏi Lá Chắn AI
            </Link>
            <Link
              to="/labs"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <FlaskConical className="h-4 w-4" />
              Vào phòng thực hành
            </Link>
          </div>
        </div>

        {/* Related articles */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          <h2 className="text-xl font-bold text-[#0B1F3A]">Bài viết liên quan</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/handbook/${item.id}`}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#0284C7] transition-colors"
              >
                <CoverVisual visual={item.visual} className="aspect-[4/3] w-full" />
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500">
                    {item.category} · <span className="tabular-nums">{item.readMin} phút đọc</span>
                  </p>
                  <h3 className="mt-1.5 text-sm font-bold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function HandbookPage({ articleId }: { articleId?: string }) {
  const [queryText, setQueryText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return HANDBOOK_ARTICLES.filter((article) => {
      const matchCat = selectedCategory === 'Tất cả' || article.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [queryText, selectedCategory]);

  if (articleId) {
    return <ArticleDetail articleId={articleId} />;
  }

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-16">
      <section className="bg-[#0B1F3A] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Tin tức – Cẩm nang
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Cẩm nang & chuyên đề an toàn số
          </h1>
          <p className="mt-3 max-w-2xl text-base text-sky-100/80 leading-relaxed">
            Tổng hợp cảnh báo lừa đảo phổ biến, hướng dẫn thực hành ngắn gọn và infographic trực quan giúp sinh viên tra cứu nhanh mọi lúc.
          </p>
          <p className="mt-4 inline-flex items-start gap-2 text-xs text-sky-200/80">
            <Info className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Các bài viết trong chuyên mục này là tài liệu giáo dục thường trực, không phải bản tin sự kiện gắn ngày giả lập.
            </span>
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Filter bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="relative max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Tìm bài viết, chủ đề, infographic..."
              aria-label="Tìm kiếm trong cẩm nang"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 -mx-1 px-1">
            {HANDBOOK_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#0284C7] text-[#0B1F3A]'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                  aria-pressed={active}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles grid */}
        <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
          <span className="tabular-nums">Hiển thị {filtered.length} / {HANDBOOK_ARTICLES.length} tài liệu</span>
          {(queryText || selectedCategory !== 'Tất cả') && (
            <button
              type="button"
              onClick={() => {
                setQueryText('');
                setSelectedCategory('Tất cả');
              }}
              className="font-semibold text-[#0284C7] hover:underline"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#0B1F3A]">Không có tài liệu phù hợp</p>
            <p className="mt-1 text-sm text-slate-600">
              Hãy thử từ khóa khác hoặc chuyển sang danh mục &ldquo;Tất cả&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <Link
                key={article.id}
                to={`/handbook/${article.id}`}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#0284C7] transition-colors"
              >
                <CoverVisual visual={article.visual} className="aspect-[4/3] w-full" />
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-[#0284C7]">
                    {article.category} · <span className="tabular-nums text-slate-500">{article.readMin} phút đọc</span>
                    <span className="text-slate-400"> · Tài liệu thường trực</span>
                  </p>
                  <h2 className="mt-2 text-base font-bold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1 line-clamp-3">
                    {article.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors">
                    Đọc bài viết
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
