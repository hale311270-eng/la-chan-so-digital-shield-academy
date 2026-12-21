import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ClipboardCheck, FileText, FlaskConical, Search, X } from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../data/curriculum';
import { QUIZZES } from '../data/quizzes';
import { HANDBOOK_ARTICLES } from '../data/handbook';
import { useRouter } from '../lib/router';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  kind: 'Chương' | 'Bài học' | 'Thực hành' | 'Kiểm tra' | 'Cẩm nang';
  to: string;
  haystack: string;
}

const LAB_ENTRIES: SearchEntry[] = [
  { id: 'lab-phish', title: 'Nhận diện email giả mạo', subtitle: 'Phòng thực hành Phishing mô phỏng', kind: 'Thực hành', to: '/labs/phishing', haystack: 'phishing email giả mạo lừa đảo' },
  { id: 'lab-pw', title: 'Kiểm tra độ mạnh mật khẩu', subtitle: 'Đánh giá cục bộ & tạo cụm mật khẩu', kind: 'Thực hành', to: '/labs/password', haystack: 'mật khẩu password passphrase entropy' },
  { id: 'lab-scam', title: 'Tình huống lừa đảo trực tuyến', subtitle: '5 kịch bản đời sống sinh viên', kind: 'Thực hành', to: '/labs/scam', haystack: 'lừa đảo scam cuộc gọi mượn tiền shipper' },
  { id: 'lab-inc', title: 'Mô phỏng xử lý sự cố', subtitle: '4 quy trình ứng phó từng bước', kind: 'Thực hành', to: '/labs/incident', haystack: 'sự cố incident mất tài khoản mã độc apk' },
  { id: 'lab-ctf', title: 'Thử thách kiến thức CTF cơ bản', subtitle: '6 thử thách giải mã, URL, HTTP, EXIF', kind: 'Thực hành', to: '/labs/ctf', haystack: 'ctf base64 caesar url httponly exif' },
];

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [queryText, setQueryText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { navigate } = useRouter();

  const allEntries = useMemo<SearchEntry[]>(() => {
    const ch: SearchEntry[] = CHAPTERS.map((c) => ({
      id: c.id,
      title: `Chương ${c.number}: ${c.title}`,
      subtitle: `${c.lessons.length} bài học · ${c.level}`,
      kind: 'Chương',
      to: `/courses/${c.id}`,
      haystack: `${c.title} ${c.shortTitle} ${c.description}`.toLowerCase(),
    }));
    const ls: SearchEntry[] = ALL_LESSONS.map((l) => ({
      id: l.id,
      title: l.title,
      subtitle: l.summary,
      kind: 'Bài học',
      to: `/courses/${l.chapterId}/${l.id}`,
      haystack: `${l.title} ${l.summary}`.toLowerCase(),
    }));
    const qz: SearchEntry[] = QUIZZES.map((q) => ({
      id: q.id,
      title: q.title,
      subtitle: `${q.questions.length} câu hỏi`,
      kind: 'Kiểm tra',
      to: `/quizzes/${q.id}`,
      haystack: `${q.title} ${q.description}`.toLowerCase(),
    }));
    const hb: SearchEntry[] = HANDBOOK_ARTICLES.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: a.category,
      kind: 'Cẩm nang',
      to: `/handbook/${a.id}`,
      haystack: `${a.title} ${a.category} ${a.summary}`.toLowerCase(),
    }));
    return [...ch, ...ls, ...LAB_ENTRIES, ...qz, ...hb];
  }, []);

  useEffect(() => {
    if (open) {
      setQueryText('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 8);
    return allEntries.filter((e) => e.haystack.includes(q)).slice(0, 12);
  }, [allEntries, queryText]);

  if (!open) return null;

  const iconFor = (kind: SearchEntry['kind']) => {
    if (kind === 'Thực hành') return FlaskConical;
    if (kind === 'Kiểm tra') return ClipboardCheck;
    if (kind === 'Cẩm nang') return FileText;
    return BookOpen;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div className="absolute inset-0 bg-slate-950/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tìm kiếm nội dung"
        className="relative w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-fade-up"
      >
        <div className="flex items-center gap-3 px-4 border-b border-slate-200">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Tìm bài học, thuật ngữ (VD: phishing, MFA, deepfake, mật khẩu)..."
            className="flex-1 h-12 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Không tìm thấy kết quả phù hợp cho “{queryText}”.
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/ai?q=${encodeURIComponent(queryText)}`);
                }}
                className="mt-3 block mx-auto text-xs font-semibold text-[#0284C7] hover:underline"
              >
                Hỏi trực tiếp Lá Chắn AI về chủ đề này →
              </button>
            </div>
          ) : (
            results.map((item) => {
              const Icon = iconFor(item.kind);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(item.to);
                  }}
                  className="w-full flex items-start gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-slate-50 transition-colors"
                >
                  <Icon className="h-4 w-4 text-[#0284C7] shrink-0 mt-1" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 truncate">{item.title}</div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">{item.subtitle}</div>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 shrink-0 mt-1">{item.kind}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
