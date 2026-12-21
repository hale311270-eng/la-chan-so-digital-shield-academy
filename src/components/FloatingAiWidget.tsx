import { useState } from 'react';
import { Bot, X } from 'lucide-react';
import { AiChatPanel } from './AiChatPanel';
import type { AiMode } from '../lib/aiClient';
import { useRouter } from '../lib/router';

export function FloatingAiWidget() {
  const { pathname, navigate } = useRouter();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AiMode>('qa');

  if (pathname === '/ai') return null;

  return (
    <div className="no-print fixed bottom-4 right-4 z-40">
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[75vh] shadow-2xl rounded-xl animate-fade-up">
          <AiChatPanel
            mode={mode}
            onModeChange={setMode}
            compact
            onExpandFull={() => {
              setOpen(false);
              navigate(`/ai?mode=${mode}`);
            }}
          />
        </div>
      )}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Đóng trợ lý Lá Chắn AI' : 'Mở trợ lý Lá Chắn AI'}
          className="h-11 px-4 rounded-xl bg-[#0B1F3A] text-white shadow-lg border border-cyan-400/30 inline-flex items-center gap-2 text-xs font-semibold hover:bg-[#102B50] transition-colors"
        >
          {open ? (
            <>
              <X className="h-4 w-4 text-cyan-300" />
              <span>Đóng AI</span>
            </>
          ) : (
            <>
              <Bot className="h-4 w-4 text-cyan-300" />
              <span>Lá Chắn AI</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
