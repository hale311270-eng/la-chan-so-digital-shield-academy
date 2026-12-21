import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Globe,
  HelpCircle,
  KeyRound,
  Lightbulb,
  Lock,
  LogOut,
  MailWarning,
  Menu,
  MessageSquare,
  Search,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  User as UserIcon,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Link, useRouter } from '../lib/router';
import { useProgress } from '../lib/progress';
import { useToast } from '../lib/toast';

interface SubItem {
  label: string;
  desc: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface MenuGroup {
  id: string;
  label: string;
  to: string;
  mega?: boolean;
  items: SubItem[];
}

const MENU_GROUPS: Record<string, MenuGroup> = {
  courses: {
    id: 'courses',
    label: 'Học liệu',
    to: '/courses',
    mega: true,
    items: [
      { label: 'Kiến thức nền tảng ATTT', desc: 'Khái niệm, vai trò & mô hình CIA', to: '/courses/ch1', icon: ShieldCheck },
      { label: 'Bảo mật tài khoản & mật khẩu', desc: 'Passphrase, MFA & quản lý mật khẩu', to: '/courses/ch2', icon: KeyRound },
      { label: 'Bảo vệ dữ liệu cá nhân', desc: 'Quyền riêng tư & phòng rò rỉ', to: '/courses/ch3', icon: Lock },
      { label: 'An toàn mạng Internet', desc: 'Wi-Fi công cộng, web độc hại & mã độc', to: '/courses/ch4', icon: Globe },
      { label: 'Nhận diện lừa đảo trực tuyến', desc: 'Phishing, Smishing, link & mã QR', to: '/courses/ch4/l4-3', icon: MailWarning },
      { label: 'Bảo mật thiết bị', desc: 'Laptop, điện thoại, cập nhật & sao lưu', to: '/courses/ch6', icon: Smartphone },
      { label: 'An toàn mạng xã hội', desc: 'Giả mạo danh tính & quyền riêng tư', to: '/courses/ch5', icon: Share2 },
      { label: 'AI và an toàn thông tin', desc: 'Deepfake, dữ liệu chatbot & đạo đức AI', to: '/courses/ch7', icon: Cpu },
    ],
  },
  ai: {
    id: 'ai',
    label: 'Trợ lý AI',
    to: '/ai',
    items: [
      { label: 'Hỏi đáp kiến thức', desc: 'Giải đáp nhanh bằng tiếng Việt dễ hiểu', to: '/ai?mode=qa', icon: MessageSquare },
      { label: 'Giải thích thuật ngữ', desc: 'Định nghĩa đơn giản các khái niệm ATTT', to: '/ai?mode=glossary', icon: BookOpen },
      { label: 'Ví dụ thực tế', desc: 'Minh họa tình huống đời sống sinh viên', to: '/ai?mode=example', icon: Lightbulb },
      { label: 'Gia sư AI', desc: 'Hướng dẫn từng bước kèm câu hỏi gợi mở', to: '/ai?mode=tutor', icon: Bot },
      { label: 'Tóm tắt bài học', desc: 'Rút gọn nội dung thành ý trọng tâm', to: '/ai?mode=summary', icon: FileText },
      { label: 'Tạo câu hỏi ôn tập', desc: 'Sinh trắc nghiệm có đáp án & giải thích', to: '/ai?mode=quiz', icon: HelpCircle },
    ],
  },
  labs: {
    id: 'labs',
    label: 'Thực hành',
    to: '/labs',
    items: [
      { label: 'Phòng thực hành an toàn số', desc: 'Tổng quan 5 mô-đun mô phỏng an toàn', to: '/labs', icon: FlaskConical },
      { label: 'Nhận diện email giả mạo', desc: 'Soi dấu hiệu phishing trong email mẫu', to: '/labs/phishing', icon: MailWarning },
      { label: 'Kiểm tra độ mạnh mật khẩu', desc: 'Đánh giá cục bộ ngay trên trình duyệt', to: '/labs/password', icon: KeyRound },
      { label: 'Tình huống lừa đảo trực tuyến', desc: 'Chọn cách ứng xử & xem giải thích', to: '/labs/scam', icon: ShieldAlert },
      { label: 'Mô phỏng xử lý sự cố', desc: 'Quy trình ứng phó từng bước khi gặp rủi ro', to: '/labs/incident', icon: Target },
      { label: 'Thử thách CTF cơ bản', desc: 'Giải mã, đọc URL, tích điểm & huy hiệu', to: '/labs/ctf', icon: Sparkles },
    ],
  },
  quizzes: {
    id: 'quizzes',
    label: 'Kiểm tra',
    to: '/quizzes',
    items: [
      { label: 'Kiểm tra theo chủ đề', desc: '7 bài kiểm tra tương ứng từng chương', to: '/quizzes?tab=chapter', icon: ClipboardCheck },
      { label: 'Trắc nghiệm tổng hợp', desc: '10 câu rà soát toàn bộ kiến thức nền', to: '/quizzes?tab=comprehensive', icon: CheckCircle2 },
      { label: 'Tình huống thực tế', desc: '6 kịch bản xử lý rủi ro sát đời sống', to: '/quizzes?tab=scenario', icon: ShieldAlert },
      { label: 'Bài thi cuối khóa', desc: '15 câu xét điều kiện cấp chứng nhận', to: '/quizzes?tab=final', icon: Award },
      { label: 'Kết quả học tập', desc: 'Xem lịch sử điểm số và lần làm bài', to: '/quizzes?tab=results', icon: TrendingUp },
    ],
  },
  journey: {
    id: 'journey',
    label: 'Hành trình',
    to: '/profile',
    items: [
      { label: 'Lộ trình cá nhân', desc: 'Thứ tự học gợi ý cho người mới bắt đầu', to: '/profile?tab=roadmap', icon: Compass },
      { label: 'Tiến độ học tập', desc: 'Tổng quan bài đã học & điểm kiểm tra', to: '/profile?tab=progress', icon: TrendingUp },
      { label: 'Thành tích và huy hiệu', desc: 'Bộ 8 huy hiệu ghi nhận cột mốc học tập', to: '/profile?tab=badges', icon: Award },
      { label: 'Chứng nhận hoàn thành', desc: 'Xem điều kiện và in bản chứng nhận', to: '/profile?tab=certificate', icon: ShieldCheck },
    ],
  },
};

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { pathname, search, navigate } = useRouter();
  const { user, progress, openAuthModal, signOutUser } = useProgress();
  const { showToast } = useToast();

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = (id: string) => {
    clearCloseTimer();
    setOpenMenu(id);
    setUserMenuOpen(false);
  };

  const handleLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 150);
  };

  useEffect(() => {
    setOpenMenu(null);
    setUserMenuOpen(false);
    setMobileOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setUserMenuOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
      clearCloseTimer();
    };
  }, [onOpenSearch]);

  const isActive = (prefix: string) =>
    prefix === '/' ? pathname === '/' : pathname === prefix || pathname.startsWith(`${prefix}/`);

  const handleSignOut = async () => {
    await signOutUser();
    setUserMenuOpen(false);
    showToast('Đã đăng xuất khỏi tài khoản.', 'info');
  };

  const linkClass = (active: boolean) =>
    `inline-flex items-center gap-0.5 xl:gap-1 py-2 text-[12px] xl:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 ${
      active
        ? 'text-[#0B1F3A] border-[#0284C7]'
        : 'text-slate-600 border-transparent hover:text-[#0B1F3A] hover:border-slate-300'
    }`;

  return (
    <>
    <header
      ref={headerRef}
      className="no-print sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-4 xl:px-6 h-14 lg:h-16 flex items-center justify-between gap-2 lg:gap-3 xl:gap-4">
        <Link to="/" aria-label="Lá Chắn Số – Trang chủ" className="shrink-0">
          <BrandLogo variant="full" tone="dark" size="sm" />
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center lg:gap-2.5 xl:gap-4 2xl:gap-5">
          <Link to="/" className={linkClass(isActive('/'))}>
            Trang chủ
          </Link>

          {Object.values(MENU_GROUPS).map((group) => {
            const isOpen = openMenu === group.id;
            const active = isActive(group.to);
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => handleEnter(group.id)}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(isOpen ? null : group.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setOpenMenu(group.id);
                    }
                  }}
                  className={linkClass(active || isOpen)}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180 text-[#0284C7]' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    className={`absolute top-full pt-2.5 z-50 ${
                      group.mega
                        ? 'left-0 xl:-left-16 w-[640px] xl:w-[700px] max-w-[calc(100vw-2rem)]'
                        : group.id === 'journey' || group.id === 'quizzes'
                          ? 'right-0 w-[340px] max-w-[calc(100vw-2rem)]'
                          : 'left-0 w-[340px] max-w-[calc(100vw-2rem)]'
                    }`}
                    onMouseEnter={() => handleEnter(group.id)}
                    onMouseLeave={handleLeave}
                  >
                    <div className="animate-dropdown-in rounded-xl bg-white border border-slate-200 shadow-xl p-4">
                      {group.mega ? (
                        <div className="grid grid-cols-12 gap-4">
                          <div className="col-span-8 grid grid-cols-2 gap-1.5">
                            {group.items.map((item) => {
                              const Icon = item.icon;
                              return (
                                <button
                                  key={item.to}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => {
                                    setOpenMenu(null);
                                    navigate(item.to);
                                  }}
                                  className="flex items-start gap-2.5 rounded-lg p-2.5 text-left hover:bg-slate-50 transition-colors"
                                >
                                  <Icon className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                                  <span className="min-w-0">
                                    <span className="block text-[13px] font-semibold text-slate-900 leading-snug">
                                      {item.label}
                                    </span>
                                    <span className="block text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                                      {item.desc}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          <div className="col-span-4 rounded-lg bg-[#0B1F3A] text-white p-4 flex flex-col justify-between">
                            <div>
                              <p className="text-xs font-medium text-cyan-300">Lộ trình chuẩn hóa</p>
                              <p className="mt-1.5 text-sm font-semibold leading-snug">
                                7 chương nền tảng dành cho sinh viên mọi ngành
                              </p>
                              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                                Mỗi bài học đều có ví dụ đời sống, sơ đồ minh họa và câu hỏi củng cố.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenu(null);
                                navigate('/courses');
                              }}
                              className="mt-4 w-full rounded-md bg-cyan-400 px-3 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-cyan-300 transition-colors"
                            >
                              Xem toàn bộ kho học liệu
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <button
                                key={item.to}
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenMenu(null);
                                  navigate(item.to);
                                }}
                                className="flex items-start gap-3 rounded-lg p-2.5 text-left hover:bg-slate-50 transition-colors"
                              >
                                <Icon className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold text-slate-900 leading-snug">
                                    {item.label}
                                  </span>
                                  <span className="block text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                                    {item.desc}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <Link to="/handbook" className={linkClass(isActive('/handbook'))}>
            Cẩm nang
          </Link>
          <Link to="/about" className={linkClass(isActive('/about'))}>
            Về chúng tôi
          </Link>
          <Link to="/contact" className={linkClass(isActive('/contact'))}>
            Liên hệ
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm bài học và nội dung"
            title="Tìm kiếm (Ctrl+K)"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            to="/ai"
            className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
          >
            <Bot className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
            Lá Chắn AI
          </Link>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                aria-expanded={userMenuOpen}
                aria-label="Tài khoản người học"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={progress.displayName}
                    referrerPolicy="no-referrer"
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="h-6 w-6 rounded-full bg-[#0B1F3A] text-white inline-flex items-center justify-center text-[11px] font-semibold">
                    {progress.displayName.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="hidden md:inline max-w-[110px] truncate">{progress.displayName}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-white border border-slate-200 shadow-lg p-1.5 z-50 animate-dropdown-in">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <div className="text-xs font-semibold text-slate-900 truncate">{progress.displayName}</div>
                    <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/profile')}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <UserIcon className="h-3.5 w-3.5" />
                    Hồ sơ &amp; Tiến độ học tập
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/profile?tab=certificate')}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Award className="h-3.5 w-3.5" />
                    Chứng nhận hoàn thành
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="rounded-lg bg-[#0B1F3A] px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#102B50] transition-colors whitespace-nowrap shrink-0"
            >
              Đăng nhập
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileOpen}
            className="lg:hidden h-9 px-2.5 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[#0B1F3A] hover:bg-slate-100 transition-colors shrink-0"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline text-xs font-semibold">Menu</span>
          </button>
        </div>
      </div>
    </header>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu điều hướng">
          <div
            className="fixed inset-0 bg-slate-950/45"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 h-14 border-b border-slate-200">
              <BrandLogo variant="full" tone="dark" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Đóng menu"
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              <Link
                to="/"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Trang chủ
              </Link>
              {Object.values(MENU_GROUPS).map((group) => {
                const expanded = mobileExpanded === group.id;
                return (
                  <div key={group.id} className="border-b border-slate-100 last:border-b-0 pb-1">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : group.id)}
                      aria-expanded={expanded}
                      className="w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-3 pr-1 pb-2 space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.to}
                              type="button"
                              onClick={() => {
                                setMobileOpen(false);
                                navigate(item.to);
                              }}
                              className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] text-slate-700 hover:bg-slate-50"
                            >
                              <Icon className="h-4 w-4 text-[#0284C7] shrink-0" />
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
              <Link
                to="/handbook"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Tin tức – Cẩm nang
              </Link>
              <Link
                to="/about"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Về chúng tôi
              </Link>
              <Link
                to="/contact"
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Liên hệ
              </Link>
            </div>
            <div className="p-4 border-t border-slate-200 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/ai');
                }}
                className="flex-1 rounded-lg border border-sky-200 bg-sky-50 py-2.5 text-xs font-semibold text-[#0B1F3A]"
              >
                Mở Lá Chắn AI
              </button>
              {!user && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal();
                  }}
                  className="flex-1 rounded-lg bg-[#0B1F3A] py-2.5 text-xs font-semibold text-white"
                >
                  Đăng nhập / Đăng ký
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
