import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AlertTriangle, Bot, Loader2, Maximize2, RefreshCw, RotateCcw, Send, Square, User as UserIcon } from 'lucide-react';
import {
  AI_MODES,
  fetchAiStatus,
  streamAiChat,
  SUGGESTED_PROMPTS,
} from '../lib/aiClient';
import type { AiMode, ChatMessage } from '../lib/aiClient';

const MARKDOWN_COMPONENTS: Components = {
  p: ({ children }) => <p className="my-1.5 first:mt-0 last:mb-0 leading-relaxed">{children}</p>,
  h1: ({ children }) => <h3 className="mt-3 mb-1.5 text-sm font-bold text-[#0B1F3A] first:mt-0">{children}</h3>,
  h2: ({ children }) => <h4 className="mt-3 mb-1.5 text-sm font-bold text-[#0B1F3A] first:mt-0">{children}</h4>,
  h3: ({ children }) => <h5 className="mt-2.5 mb-1 text-sm font-semibold text-[#0B1F3A] first:mt-0">{children}</h5>,
  ul: ({ children }) => <ul className="my-1.5 list-disc pl-5 space-y-1">{children}</ul>,
  ol: ({ children }) => <ol className="my-1.5 list-decimal pl-5 space-y-1">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
  code: ({ children }) => (
    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-[#0B1F3A]">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="my-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">{children}</pre>
  ),
  a: ({ href, children }) => {
    const safe = href && /^https?:\/\//i.test(href) ? href : undefined;
    if (!safe) return <span>{children}</span>;
    return (
      <a href={safe} target="_blank" rel="noopener noreferrer" className="text-[#0284C7] underline hover:text-[#0B1F3A]">
        {children}
      </a>
    );
  },
};

interface AiChatPanelProps {
  mode: AiMode;
  onModeChange: (mode: AiMode) => void;
  lessonContext?: string;
  initialPrompt?: string;
  autoSend?: boolean;
  compact?: boolean;
  onExpandFull?: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Xin chào! Mình là **Lá Chắn AI**, gia sư học tập về An toàn thông tin dành cho sinh viên. Bạn có thể chọn một câu hỏi gợi ý bên dưới hoặc nhập bất kỳ thắc mắc nào về mật khẩu, phishing, quyền riêng tư, thiết bị hay AI an toàn.',
};

export function AiChatPanel({
  mode,
  onModeChange,
  lessonContext,
  initialPrompt,
  autoSend = false,
  compact = false,
  onExpandFull,
}: AiChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const consumedPromptRef = useRef<string | null>(null);

  const currentModeMeta = AI_MODES.find((m) => m.id === mode) ?? AI_MODES[0];

  useEffect(() => {
    let active = true;
    fetchAiStatus().then((ok) => {
      if (active) setAiConfigured(ok);
    });
    return () => {
      active = false;
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streaming]);

  const sendMessage = async (rawText: string, baseMessages?: ChatMessage[]) => {
    const text = rawText.trim();
    if (!text || streaming) return;

    const sourceMessages = baseMessages ?? messages;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text, mode };
    const assistantId = `a-${Date.now() + 1}`;
    const history = sourceMessages
      .filter((m) => m.id !== 'welcome' && !m.isError && m.text.trim().length > 0)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages([...sourceMessages, userMsg, { id: assistantId, role: 'assistant', text: '', mode }]);
    setInput('');
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let receivedAny = false;

    try {
      await streamAiChat({
        message: text,
        mode,
        lessonContext,
        history,
        signal: controller.signal,
        onDelta: (chunk) => {
          receivedAny = true;
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, text: m.text + chunk } : m)),
          );
        },
      });
      if (!receivedAny) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, text: 'Trợ lý AI chưa trả về nội dung. Vui lòng thử lại.', isError: true }
              : m,
          ),
        );
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId && !m.text
              ? { ...m, text: 'Đã dừng tạo phản hồi.', isError: false }
              : m,
          ),
        );
      } else {
        const message = err instanceof Error ? err.message : 'Không thể kết nối tới Lá Chắn AI.';
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: m.text ? `${m.text}\n\n_${message}_` : message,
                  isError: !m.text,
                }
              : m,
          ),
        );
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  };

  const handleRetry = (errorMsgIndex: number) => {
    if (streaming) return;
    const prevUser = messages[errorMsgIndex - 1];
    if (!prevUser || prevUser.role !== 'user') return;
    const trimmed = messages.slice(0, errorMsgIndex - 1);
    void sendMessage(prevUser.text, trimmed);
  };

  useEffect(() => {
    if (!initialPrompt || initialPrompt === consumedPromptRef.current) return;
    consumedPromptRef.current = initialPrompt;
    if (autoSend && aiConfigured !== false) {
      void sendMessage(initialPrompt);
    } else {
      setInput(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, autoSend, aiConfigured]);

  const handleReset = () => {
    abortRef.current?.abort();
    setStreaming(false);
    setMessages([WELCOME_MESSAGE]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className={`flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden ${compact ? 'h-full' : 'h-[calc(100vh-11rem)] min-h-[540px]'}`}>
      <div className="px-4 py-3 bg-[#0B1F3A] text-white flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-cyan-400/15 border border-cyan-300/30 flex items-center justify-center shrink-0">
            <Bot className="h-4 w-4 text-cyan-300" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate">Lá Chắn AI</div>
            <div className="text-[11px] text-sky-200/85 truncate">{currentModeMeta.label}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            title="Làm mới cuộc trò chuyện"
            aria-label="Làm mới cuộc trò chuyện"
            className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-200 hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          {onExpandFull && (
            <button
              type="button"
              onClick={onExpandFull}
              title="Mở toàn màn hình"
              aria-label="Mở trang Trợ lý AI đầy đủ"
              className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-200 hover:bg-white/10 transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {compact && (
        <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {AI_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                mode === m.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      {aiConfigured === false && (
        <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 flex items-start gap-2 text-xs text-amber-900 shrink-0">
          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            <strong>Chế độ chưa kết nối API:</strong> Máy chủ chưa được cấu hình khóa Gemini API nên Lá Chắn AI tạm thời không thể phản hồi thật (hệ thống không tạo câu trả lời giả).
          </span>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-slate-50/50">
        {messages.map((msg, idx) => {
          const isUser = msg.role === 'user';
          const isActivePending = streaming && idx === messages.length - 1 && !msg.text;
          const canRetry = Boolean(msg.isError && !streaming && messages[idx - 1]?.role === 'user');
          return (
            <div key={msg.id} className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
              <div
                className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                  isUser ? 'bg-[#0B1F3A] text-white' : 'bg-sky-100 text-[#0284C7]'
                }`}
              >
                {isUser ? <UserIcon className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
              </div>
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#0B1F3A] text-white'
                    : msg.isError
                      ? 'bg-red-50 border border-red-200 text-red-900'
                      : 'bg-white border border-slate-200 text-slate-800'
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                ) : msg.text ? (
                  <div>
                    <div className="text-sm text-slate-800">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
                        {msg.text}
                      </ReactMarkdown>
                    </div>
                    {canRetry && (
                      <button
                        type="button"
                        onClick={() => handleRetry(idx)}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-red-300 bg-white px-2.5 py-1 text-xs font-semibold text-red-800 hover:bg-red-100/70 transition-colors"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Thử lại
                      </button>
                    )}
                  </div>
                ) : isActivePending ? (
                  <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0284C7]" aria-hidden="true" />
                    Đang soạn câu trả lời...
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">Chưa nhận được phản hồi. Vui lòng thử lại.</span>
                )}
              </div>
            </div>
          );
        })}

        {messages.length === 1 && !streaming && (
          <div className="pt-2">
            <p className="text-xs font-medium text-slate-500 mb-2">Gợi ý câu hỏi nhanh</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 hover:border-[#0284C7] hover:text-[#0B1F3A] transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 shrink-0">
        <div className="flex items-end gap-2">
          <textarea
            rows={compact ? 1 : 2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void sendMessage(input);
              }
            }}
            placeholder={currentModeMeta.placeholder}
            aria-label="Nhập câu hỏi cho Lá Chắn AI"
            className="flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none max-h-32"
          />
          {streaming ? (
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              aria-label="Dừng trả lời"
              className="h-10 px-3.5 rounded-lg bg-slate-800 text-white inline-flex items-center gap-1.5 text-xs font-semibold hover:bg-slate-700 shrink-0"
            >
              <Square className="h-3.5 w-3.5" />
              Dừng
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Gửi câu hỏi"
              className="h-10 px-4 rounded-lg bg-[#0284C7] text-white inline-flex items-center gap-1.5 text-xs font-semibold hover:bg-[#0369A1] disabled:opacity-40 transition-colors shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
              Gửi
            </button>
          )}
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500">
          Không nhập mật khẩu thật, mã OTP, số CCCD hoặc thông tin ngân hàng vào khung chat.
        </p>
      </form>
    </div>
  );
}
