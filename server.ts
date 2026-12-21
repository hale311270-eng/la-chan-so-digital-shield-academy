import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

function isAiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim() ?? '';
  return key.length > 10 && key !== 'MY_GEMINI_API_KEY';
}

let cachedAiClient: GoogleGenAI | null = null;
let cachedApiKey = '';

function getAiClient(): GoogleGenAI | null {
  if (!isAiConfigured()) {
    cachedAiClient = null;
    cachedApiKey = '';
    return null;
  }
  const key = process.env.GEMINI_API_KEY!.trim();
  if (!cachedAiClient || cachedApiKey !== key) {
    cachedApiKey = key;
    cachedAiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

const PRIMARY_MODEL = 'gemini-4-hydrogen' as const;
const FALLBACK_MODEL = 'gemini-3.5-flash-lite' as const;
let primaryCooldownUntil = 0;

function extractErrorInfo(err: unknown): { status?: number; name: string; raw: string } {
  if (!err || typeof err !== 'object') {
    return { name: 'Error', raw: String(err ?? '') };
  }
  const obj = err as { status?: unknown; code?: unknown; name?: unknown; message?: unknown; cause?: unknown };
  const causeMsg =
    obj.cause instanceof Error
      ? obj.cause.message
      : typeof obj.cause === 'string'
        ? obj.cause
        : '';
  const status = typeof obj.status === 'number' ? obj.status : undefined;
  const name = typeof obj.name === 'string' ? obj.name : 'Error';
  const raw = [obj.message, causeMsg, obj.code].filter(Boolean).map(String).join(' | ');
  return { status, name, raw };
}

function isQuotaOrOverloadError(err: unknown): boolean {
  const { status, name, raw } = extractErrorInfo(err);
  const lower = raw.toLowerCase();
  return (
    status === 429 ||
    status === 503 ||
    name === 'RateLimitError' ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    lower.includes('rate limit') ||
    lower.includes('quota') ||
    lower.includes('overloaded') ||
    lower.includes('unavailable')
  );
}

// Simple bounded in-memory sliding-window rate limiter per IP
type Bucket = { timestamps: number[] };
function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, Bucket>();
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    if (buckets.size > 2000) {
      for (const [k, v] of buckets) {
        if (v.timestamps.length === 0 || now - v.timestamps[v.timestamps.length - 1] > windowMs) {
          buckets.delete(k);
        }
      }
    }
    const bucket = buckets.get(ip) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
    if (bucket.timestamps.length >= maxRequests) {
      res.status(429).json({
        error: 'RATE_LIMITED',
        message: 'Bạn gửi yêu cầu quá nhanh. Vui lòng chờ một lát rồi thử lại.',
      });
      return;
    }
    bucket.timestamps.push(now);
    buckets.set(ip, bucket);
    next();
  };
}

const aiModeSchema = z.enum(['qa', 'glossary', 'example', 'tutor', 'summary', 'quiz']);
type AiMode = z.infer<typeof aiModeSchema>;

const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Vui lòng nhập câu hỏi.').max(2000, 'Câu hỏi tối đa 2000 ký tự.'),
  mode: aiModeSchema.optional().default('qa'),
  lessonContext: z.string().trim().max(4000).optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string().max(4000),
      }),
    )
    .max(12)
    .optional()
    .default([]),
});

const contactRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Họ tên tối thiểu 2 ký tự.').max(100),
  email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(160),
  subject: z.string().trim().min(2, 'Chủ đề tối thiểu 2 ký tự.').max(140),
  message: z.string().trim().min(10, 'Nội dung tối thiểu 10 ký tự.').max(2000),
});

const MODE_INSTRUCTIONS: Record<AiMode, string> = {
  qa: 'Chế độ: Hỏi đáp kiến thức. Trả lời rõ ràng, có cấu trúc ngắn gọn (khái niệm cốt lõi -> điểm cần lưu ý -> hành động an toàn).',
  glossary:
    'Chế độ: Giải thích thuật ngữ. Trình bày theo cấu trúc: (1) Định nghĩa đơn giản trong 1-2 câu, (2) Ví dụ đời sống sinh viên, (3) Tại sao quan trọng, (4) Thuật ngữ liên quan.',
  example:
    'Chế độ: Giải thích bằng ví dụ thực tế. Đưa ra tình huống gần gũi với sinh viên Việt Nam (cổng đào tạo, Wi-Fi quán cà phê, email học bổng, mạng xã hội, thanh toán QR) rồi rút ra nguyên tắc phòng tránh.',
  tutor:
    'Chế độ: Gia sư AI tương tác. Dẫn dắt người học từng bước bằng giọng điệu khích lệ, giải thích ngắn gọn và kết thúc bằng 1 câu hỏi nhỏ gợi mở để người học tự suy ngẫm.',
  summary:
    'Chế độ: Tóm tắt bài học. Tổng hợp nội dung thành 4-6 gạch đầu dòng súc tích, kèm mục "3 điều cần nhớ ngay" ở cuối.',
  quiz: 'Chế độ: Tạo câu hỏi ôn tập. Tạo 3 câu hỏi trắc nghiệm 4 đáp án (A, B, C, D) về chủ đề người học yêu cầu. Đưa ra câu hỏi trước, sau đó đặt phần "Đáp án & giải thích ngắn" tách biệt ở cuối.',
};

function buildSystemInstruction(mode: AiMode, lessonContext?: string): string {
  const parts = [
    'Bạn là LÁ CHẮN AI — gia sư trí tuệ nhân tạo chuyên về An toàn thông tin trên nền tảng giáo dục Lá Chắn Số (Digital Shield Academy) dành cho sinh viên đại học Việt Nam, đặc biệt là người chưa học chuyên sâu CNTT.',
    'Phong cách: tiếng Việt tự nhiên, chuẩn xác học thuật nhưng dễ hiểu, gần gũi, trình bày gọn gàng bằng Markdown (tiêu đề nhỏ, danh sách gạch đầu dòng, in đậm ý chính). Không dùng giọng điệu dọa dẫm hay thuật ngữ khó hiểu mà không giải thích.',
    'Phạm vi an toàn & đạo đức: Chỉ trả lời các nội dung giáo dục về an toàn thông tin, bảo mật tài khoản, quyền riêng tư, phòng chống lừa đảo trực tuyến, an toàn mạng, bảo mật thiết bị và sử dụng AI có trách nhiệm. Nếu người dùng hỏi cách tấn công, hack, bẻ khóa, viết mã độc, khai thác lỗ hổng trái phép hoặc hỏi chủ đề ngoài an toàn thông tin, hãy lịch sự từ chối và gợi ý quay lại kiến thức phòng thủ/an toàn tương ứng.',
    'Bảo vệ riêng tư: Không bao giờ yêu cầu người dùng cung cấp mật khẩu thật, mã OTP, số CCCD, số thẻ ngân hàng hoặc thông tin nhạy cảm cá nhân. Nếu người dùng lỡ dán mật khẩu/CCCD thật, hãy nhắc họ xóa và đổi ngay nếu là thông tin thật.',
    'Độ dài: Vừa phải, dễ đọc trong khung chat (khoảng 150-350 từ, trừ khi người dùng yêu cầu tạo bộ câu hỏi ôn tập chi tiết). Cuối câu trả lời, khi phù hợp, gợi ý ngắn 1 chủ đề hoặc mô-đun thực hành liên quan trên Lá Chắn Số (7 chương học liệu, thực hành Email lừa đảo, Kiểm tra mật khẩu, Tình huống lừa đảo, Xử lý sự cố, CTF cơ bản).',
    MODE_INSTRUCTIONS[mode],
  ];

  if (lessonContext) {
    parts.push(`Ngữ cảnh bài học người dùng đang xem:\n"""\n${lessonContext}\n"""`);
  }

  return parts.join('\n\n');
}

function mapGeminiError(err: unknown): { status: number; code: string; message: string } {
  const { status, name, raw } = extractErrorInfo(err);
  const lower = raw.toLowerCase();
  if (
    status === 429 ||
    name === 'RateLimitError' ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    lower.includes('rate limit') ||
    lower.includes('quota')
  ) {
    return {
      status: 429,
      code: 'QUOTA_EXHAUSTED',
      message:
        'Hệ thống AI đang tạm hết hạn mức miễn phí. Vui lòng thử lại sau ít phút hoặc nâng cấp khóa API có thanh toán trong mục Settings > Secrets.',
    };
  }
  if (
    status === 403 ||
    status === 401 ||
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('API_KEY_INVALID') ||
    lower.includes('api key not valid')
  ) {
    return {
      status: 503,
      code: 'API_KEY_ERROR',
      message:
        'Không thể xác thực kết nối AI trên máy chủ. Quản trị viên cần kiểm tra khóa API trong mục Settings > Secrets.',
    };
  }
  if (name === 'AbortError' || name === 'APIConnectionTimeoutError' || lower.includes('timed out') || lower.includes('timeout')) {
    return {
      status: 504,
      code: 'TIMEOUT',
      message: 'Trợ lý AI phản hồi lâu hơn dự kiến. Vui lòng thử gửi lại câu hỏi ngắn gọn hơn.',
    };
  }
  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Kết nối tới trợ lý AI tạm thời bị gián đoạn. Vui lòng thử gửi lại câu hỏi.',
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, aiConfigured: isAiConfigured() });
  });

  app.get('/api/ai/status', (_req, res) => {
    res.json({ configured: isAiConfigured() });
  });

  app.post('/api/ai/chat', createRateLimiter(30, 5 * 60 * 1000), async (req, res) => {
    const aiClient = getAiClient();
    if (!aiClient) {
      res.status(503).json({
        error: 'UNCONFIGURED',
        message: 'Lá Chắn AI hiện chưa được kết nối khóa API trên máy chủ (chế độ chưa kích hoạt).',
      });
      return;
    }

    const parsed = chatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'INVALID_INPUT',
        message: parsed.error.issues[0]?.message ?? 'Dữ liệu gửi lên không hợp lệ.',
      });
      return;
    }

    const { message, mode, lessonContext, history } = parsed.data;
    const systemInstruction = buildSystemInstruction(mode, lessonContext);

    const historyTranscript =
      history.length > 0
        ? [
            'Lịch sử hội thoại gần đây:',
            ...history.map((h) => `${h.role === 'user' ? 'Sinh viên' : 'Lá Chắn AI'}: ${h.text}`),
            '',
            `Câu hỏi mới của sinh viên: ${message}`,
          ].join('\n')
        : message;

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const upstreamAbort = new AbortController();
    let clientClosed = false;

    const heartbeat = setInterval(() => {
      if (!res.writableEnded && !clientClosed) {
        res.write(': keep-alive\n\n');
      }
    }, 10000);

    res.on('close', () => {
      clearInterval(heartbeat);
      if (!res.writableEnded) {
        clientClosed = true;
        upstreamAbort.abort();
      }
    });

    const sendEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded && !clientClosed) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    const now = Date.now();
    const candidates: Array<{ model: string; thinkingLevel: 'low' | 'minimal'; maxRetries: number; timeout: number }> =
      now >= primaryCooldownUntil
        ? [
            { model: PRIMARY_MODEL, thinkingLevel: 'low', maxRetries: 0, timeout: 20000 },
            { model: FALLBACK_MODEL, thinkingLevel: 'minimal', maxRetries: 1, timeout: 40000 },
          ]
        : [{ model: FALLBACK_MODEL, thinkingLevel: 'minimal', maxRetries: 1, timeout: 40000 }];

    let streamedAny = false;
    let lastError: unknown = null;

    try {
      for (let i = 0; i < candidates.length; i++) {
        if (clientClosed) break;
        const candidate = candidates[i];
        try {
          const stream = await aiClient.interactions.create(
            {
              model: candidate.model,
              input: historyTranscript,
              system_instruction: systemInstruction,
              generation_config: { thinking_level: candidate.thinkingLevel },
              stream: true,
              store: false,
            },
            {
              maxRetries: candidate.maxRetries,
              timeout: candidate.timeout,
              signal: upstreamAbort.signal,
            },
          );

          for await (const event of stream) {
            if (res.writableEnded || clientClosed) break;
            if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
              streamedAny = true;
              sendEvent({ type: 'delta', text: event.delta.text });
            } else if (event.event_type === 'error') {
              const errMsg =
                'error' in event && event.error && typeof event.error === 'object' && 'message' in event.error
                  ? String(event.error.message)
                  : 'Upstream stream error';
              throw new Error(errMsg);
            }
          }

          lastError = null;
          break;
        } catch (err) {
          lastError = err;
          if (clientClosed) break;
          const hasFallback = i < candidates.length - 1;
          const info = extractErrorInfo(err);
          console.error(`[AI] ${candidate.model} failed (status=${info.status ?? 'n/a'}, name=${info.name}): ${info.raw.slice(0, 220)}`);
          if (candidate.model === PRIMARY_MODEL && isQuotaOrOverloadError(err)) {
            primaryCooldownUntil = Date.now() + 10 * 60 * 1000;
          }
          if (!streamedAny && hasFallback) {
            continue;
          }
          break;
        }
      }

      if (!clientClosed) {
        if (lastError && !streamedAny) {
          const mapped = mapGeminiError(lastError);
          sendEvent({ type: 'error', code: mapped.code, message: mapped.message });
        } else if (!streamedAny) {
          sendEvent({
            type: 'error',
            message: 'Trợ lý AI chưa tạo được phản hồi cho câu hỏi này. Vui lòng diễn đạt lại rõ hơn.',
          });
        } else {
          sendEvent({ type: 'done' });
        }
      }
    } finally {
      clearInterval(heartbeat);
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  app.post('/api/contact', createRateLimiter(10, 10 * 60 * 1000), (req, res) => {
    const parsed = contactRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'INVALID_INPUT',
        message: parsed.error.issues[0]?.message ?? 'Vui lòng kiểm tra lại các trường thông tin.',
      });
      return;
    }
    const referenceId = `LCS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    res.json({
      ok: true,
      referenceId,
      mode: 'preview',
      message: 'Biểu mẫu đã được kiểm tra hợp lệ ở chế độ khách (chưa gửi email ra ngoài).',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`La Chan So server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
