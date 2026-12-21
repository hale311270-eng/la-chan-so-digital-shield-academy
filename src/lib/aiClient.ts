export type AiMode = 'qa' | 'glossary' | 'example' | 'tutor' | 'summary' | 'quiz';

export interface AiModeMeta {
  id: AiMode;
  label: string;
  shortDesc: string;
  placeholder: string;
}

export const AI_MODES: AiModeMeta[] = [
  {
    id: 'qa',
    label: 'Hỏi đáp kiến thức',
    shortDesc: 'Giải đáp trực tiếp câu hỏi về an toàn thông tin bằng ngôn ngữ dễ hiểu.',
    placeholder: 'Nhập câu hỏi về an toàn thông tin...',
  },
  {
    id: 'glossary',
    label: 'Giải thích thuật ngữ',
    shortDesc: 'Chuyển hóa thuật ngữ kỹ thuật thành định nghĩa gần gũi, dễ nhớ.',
    placeholder: 'Nhập thuật ngữ (VD: Phishing, MFA, Ransomware, Zero-day)...',
  },
  {
    id: 'example',
    label: 'Ví dụ thực tế',
    shortDesc: 'Minh họa khái niệm bằng tình huống quen thuộc trong đời sống sinh viên.',
    placeholder: 'Nhập chủ đề cần ví dụ (VD: Wi-Fi công cộng, lộ dữ liệu cá nhân)...',
  },
  {
    id: 'tutor',
    label: 'Gia sư AI',
    shortDesc: 'Học từng bước có câu hỏi gợi mở giúp bạn tự kiểm tra mức độ hiểu bài.',
    placeholder: 'Bạn muốn gia sư hướng dẫn chủ đề nào hôm nay?',
  },
  {
    id: 'summary',
    label: 'Tóm tắt bài học',
    shortDesc: 'Dán đoạn nội dung hoặc chọn bài học để rút gọn thành ý trọng tâm.',
    placeholder: 'Dán nội dung bài học hoặc nêu tên chương muốn tóm tắt...',
  },
  {
    id: 'quiz',
    label: 'Tạo câu hỏi ôn tập',
    shortDesc: 'Tự động sinh 3 câu trắc nghiệm kèm đáp án và giải thích chi tiết.',
    placeholder: 'Nhập chủ đề cần tạo câu hỏi ôn tập (VD: Mật khẩu mạnh, Deepfake)...',
  },
];

export const SUGGESTED_PROMPTS: string[] = [
  'Phishing là gì?',
  'Làm sao nhận biết một website giả mạo?',
  'Mật khẩu như thế nào được xem là an toàn?',
  'Deepfake có thể gây nguy hiểm gì?',
  'Xác thực hai yếu tố hoạt động như thế nào?',
];

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode?: AiMode;
  isError?: boolean;
}

export async function fetchAiStatus(): Promise<boolean> {
  try {
    const res = await fetch('/api/ai/status');
    if (!res.ok) return false;
    const data = (await res.json()) as { configured?: boolean };
    return Boolean(data.configured);
  } catch {
    return false;
  }
}

export interface StreamChatOptions {
  message: string;
  mode: AiMode;
  lessonContext?: string;
  history: Array<{ role: 'user' | 'assistant'; text: string }>;
  signal?: AbortSignal;
  onDelta: (chunk: string) => void;
}

export async function streamAiChat(opts: StreamChatOptions): Promise<void> {
  const controller = new AbortController();
  let timedOut = false;

  const onCallerAbort = () => controller.abort();
  if (opts.signal) {
    if (opts.signal.aborted) {
      controller.abort();
    } else {
      opts.signal.addEventListener('abort', onCallerAbort, { once: true });
    }
  }

  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, 60000);

  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: opts.message,
        mode: opts.mode,
        lessonContext: opts.lessonContext,
        history: opts.history.slice(-10),
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      let errorMsg = 'Không thể kết nối tới Lá Chắn AI. Vui lòng thử lại.';
      try {
        const data = (await res.json()) as { message?: string };
        if (data.message) errorMsg = data.message;
      } catch {
        // ignore non-json
      }
      throw new Error(errorMsg);
    }

    if (!res.body) {
      throw new Error('Trình duyệt không hỗ trợ nhận luồng dữ liệu phản hồi.');
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let receivedAny = false;
    let receivedDone = false;

    const processFrame = (rawFrame: string) => {
      const dataLines: string[] = [];
      for (const line of rawFrame.split('\n')) {
        if (!line || line.startsWith(':')) continue;
        if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).replace(/^ /, ''));
        }
      }
      if (dataLines.length === 0) return;
      const jsonStr = dataLines.join('\n').trim();
      if (!jsonStr) return;

      let parsed: { type?: 'delta' | 'done' | 'error'; text?: string; message?: string };
      try {
        parsed = JSON.parse(jsonStr) as { type?: 'delta' | 'done' | 'error'; text?: string; message?: string };
      } catch {
        return;
      }

      if (parsed.type === 'delta' && parsed.text) {
        receivedAny = true;
        opts.onDelta(parsed.text);
      } else if (parsed.type === 'done') {
        receivedDone = true;
      } else if (parsed.type === 'error') {
        throw new Error(parsed.message || 'Đã xảy ra lỗi khi tạo phản hồi AI.');
      }
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');

      let boundary = buffer.indexOf('\n\n');
      while (boundary !== -1) {
        const rawFrame = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);
        processFrame(rawFrame);
        boundary = buffer.indexOf('\n\n');
      }
    }

    const tail = (buffer + decoder.decode()).replace(/\r\n/g, '\n').trim();
    if (tail) {
      processFrame(tail);
    }

    if (!receivedAny && !receivedDone) {
      throw new Error('Kết nối tới trợ lý AI bị ngắt trước khi nhận phản hồi. Vui lòng thử lại.');
    }
  } catch (err) {
    if (timedOut) {
      throw new Error('Trợ lý AI phản hồi lâu hơn dự kiến. Vui lòng thử gửi lại câu hỏi.');
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
    opts.signal?.removeEventListener('abort', onCallerAbort);
  }
}
