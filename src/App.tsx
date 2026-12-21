import { useEffect, useState } from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { AuthModal } from './components/AuthModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingAiWidget } from './components/FloatingAiWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { getChapterById, getLessonById } from './data/curriculum';
import { HANDBOOK_ARTICLES } from './data/handbook';
import { QUIZZES } from './data/quizzes';
import { ProgressProvider } from './lib/progress';
import { Link, RouterProvider, useRouter } from './lib/router';
import { ToastProvider } from './lib/toast';
import { AboutPage } from './pages/AboutPage';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { ChapterDetailPage } from './pages/ChapterDetailPage';
import { ContactPage } from './pages/ContactPage';
import { CoursesPage } from './pages/CoursesPage';
import { HandbookPage } from './pages/HandbookPage';
import { HomePage } from './pages/HomePage';
import { LabsPage } from './pages/LabsPage';
import { LessonPage } from './pages/LessonPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuizzesPage } from './pages/QuizzesPage';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function getRouteMeta(pathname: string): { title: string; description: string } {
  const path = normalizePath(pathname);
  const parts = path.split('/').filter(Boolean);
  const baseTitle = 'Lá Chắn Số – Digital Shield Academy';
  const baseDesc =
    'Nền tảng học tập trực tuyến tích hợp AI giúp sinh viên nắm vững kiến thức nền tảng và kỹ năng thực hành an toàn thông tin.';

  if (parts.length === 0) {
    return {
      title: `${baseTitle} | Học tập An toàn thông tin cho sinh viên`,
      description: baseDesc,
    };
  }
  if (parts[0] === 'courses') {
    if (parts[2]) {
      const found = getLessonById(parts[2]);
      if (found) {
        return {
          title: `${found.lesson.title} | ${baseTitle}`,
          description: found.lesson.summary,
        };
      }
    }
    if (parts[1]) {
      const ch = getChapterById(parts[1]);
      if (ch) {
        return {
          title: `Chương ${ch.number}: ${ch.title} | ${baseTitle}`,
          description: ch.description,
        };
      }
    }
    return {
      title: `Kho học liệu | ${baseTitle}`,
      description: 'Khám phá 7 chương học nền tảng về an toàn thông tin dành cho sinh viên đại học.',
    };
  }
  if (parts[0] === 'ai') {
    return {
      title: `Trợ lý Lá Chắn AI | ${baseTitle}`,
      description: 'Hỏi đáp, giải thích thuật ngữ, tóm tắt bài học và tạo câu hỏi ôn tập cùng Trợ lý AI.',
    };
  }
  if (parts[0] === 'labs') {
    return {
      title: `Phòng thực hành an toàn số | ${baseTitle}`,
      description: 'Thực hành mô phỏng an toàn: nhận diện email lừa đảo, kiểm tra mật khẩu, xử lý sự cố và CTF cơ bản.',
    };
  }
  if (parts[0] === 'quizzes') {
    if (parts[1]) {
      const quiz = QUIZZES.find((q) => q.id === parts[1]);
      if (quiz) {
        return { title: `${quiz.title} | ${baseTitle}`, description: quiz.description };
      }
    }
    return {
      title: `Kiểm tra – Đánh giá | ${baseTitle}`,
      description: 'Hệ thống bài kiểm tra theo chương, trắc nghiệm tổng hợp, tình huống thực tế và bài thi cuối khóa.',
    };
  }
  if (parts[0] === 'profile') {
    return {
      title: `Hành trình học tập | ${baseTitle}`,
      description: 'Theo dõi tiến độ học tập, lộ trình cá nhân, huy hiệu thành tích và chứng nhận hoàn thành.',
    };
  }
  if (parts[0] === 'handbook') {
    if (parts[1]) {
      const art = HANDBOOK_ARTICLES.find((a) => a.id === parts[1]);
      if (art) {
        return { title: `${art.title} | ${baseTitle}`, description: art.summary };
      }
    }
    return {
      title: `Tin tức – Cẩm nang | ${baseTitle}`,
      description: 'Cẩm nang bảo mật, cảnh báo lừa đảo thường trực và infographic trực quan cho sinh viên.',
    };
  }
  if (parts[0] === 'about') {
    return {
      title: `Về chúng tôi | ${baseTitle}`,
      description: 'Giới thiệu dự án Lá Chắn Số, sứ mệnh, tầm nhìn và giá trị cốt lõi trong giáo dục an toàn thông tin.',
    };
  }
  if (parts[0] === 'contact') {
    return {
      title: `Liên hệ | ${baseTitle}`,
      description: 'Gửi góp ý, báo lỗi hoặc kết nối với Lá Chắn Số tại 68 Nguyễn Chí Thanh, Đống Đa, Hà Nội.',
    };
  }
  return { title: `Không tìm thấy trang | ${baseTitle}`, description: baseDesc };
}

function NotFoundView() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-20 bg-slate-50">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center">
        <div className="mx-auto h-12 w-12 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 tabular-nums">Lỗi 404</p>
        <h1 className="mt-1 text-2xl font-bold text-[#0B1F3A]">Không tìm thấy trang</h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#102B50] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
          <Link
            to="/courses"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
          >
            Xem kho học liệu
          </Link>
        </div>
      </div>
    </div>
  );
}

function AppShell() {
  const { pathname } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || target?.isContentEditable) return;
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const path = normalizePath(pathname);
  const parts = path.split('/').filter(Boolean);

  let page: React.ReactNode;
  if (parts.length === 0) {
    page = <HomePage />;
  } else if (parts[0] === 'courses' && parts.length === 1) {
    page = <CoursesPage />;
  } else if (parts[0] === 'courses' && parts.length === 2) {
    page = <ChapterDetailPage chapterId={decodeURIComponent(parts[1])} />;
  } else if (parts[0] === 'courses' && parts.length === 3) {
    page = (
      <LessonPage
        chapterId={decodeURIComponent(parts[1])}
        lessonId={decodeURIComponent(parts[2])}
      />
    );
  } else if (parts[0] === 'ai' && parts.length === 1) {
    page = <AiAssistantPage />;
  } else if (parts[0] === 'labs' && parts.length === 1) {
    page = <LabsPage />;
  } else if (parts[0] === 'labs' && parts.length === 2) {
    page = <LabsPage activeModule={decodeURIComponent(parts[1])} />;
  } else if (parts[0] === 'quizzes' && parts.length === 1) {
    page = <QuizzesPage />;
  } else if (parts[0] === 'quizzes' && parts.length === 2) {
    page = <QuizzesPage quizId={decodeURIComponent(parts[1])} />;
  } else if (parts[0] === 'profile' && parts.length === 1) {
    page = <ProfilePage />;
  } else if (parts[0] === 'handbook' && parts.length === 1) {
    page = <HandbookPage />;
  } else if (parts[0] === 'handbook' && parts.length === 2) {
    page = <HandbookPage articleId={decodeURIComponent(parts[1])} />;
  } else if (parts[0] === 'about' && parts.length === 1) {
    page = <AboutPage />;
  } else if (parts[0] === 'contact' && parts.length === 1) {
    page = <ContactPage />;
  } else {
    page = <NotFoundView />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">{page}</main>
      <Footer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <AuthModal />
      <FloatingAiWidget />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <ToastProvider>
          <ProgressProvider>
            <AppShell />
          </ProgressProvider>
        </ToastProvider>
      </RouterProvider>
    </ErrorBoundary>
  );
}
