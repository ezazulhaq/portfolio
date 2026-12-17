import { Request } from 'express';

const ALLOWED_ORIGINS = new Set<string>([
  'https://portfolio-ezaz.web.app',
  'https://portfolio-ezaz.firebaseapp.com',
  'http://localhost:3000',
  'http://localhost:4200',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:4200',
]);

if (process.env.APP_URL) {
  try {
    ALLOWED_ORIGINS.add(new URL(process.env.APP_URL).origin);
  } catch {
    // Ignore malformed APP_URL
  }
}

export type RateLimitBucket = 'chat' | 'lead';

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const ipRequestMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_RATE_LIMIT_ENTRIES = 5000;

const BUCKET_LIMITS: Record<RateLimitBucket, number> = {
  chat: 20,
  lead: 5,
};

/**
 * Exact origin validation without broad wildcard subdomain matching.
 */
export function checkCorsOrigin(origin: string | undefined): boolean {
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    return ALLOWED_ORIGINS.has(parsed.origin);
  } catch {
    return false;
  }
}

export function getClientIp(req: Request): string {
  const rawIp = req.ip || req.socket.remoteAddress || 'unknown';
  return rawIp.replace(/^::ffff:/, '').trim();
}

export function sanitizeText(value: unknown, maxLength: number, allowNewlines = true): string {
  if (typeof value !== 'string') {
    return '';
  }

  const controlPattern = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;

  return value.replace(controlPattern, '').trim().slice(0, maxLength);
}

/**
 * In-memory per-route sliding rate limiter using verified proxy-derived client IP
 */
export function checkRateLimit(
  req: Request,
  bucket: RateLimitBucket = 'chat'
): { allowed: boolean; remaining: number; retryAfterSeconds?: number } {
  const ip = getClientIp(req);
  const maxRequests = BUCKET_LIMITS[bucket];
  const key = `${bucket}:${ip}`;

  const now = Date.now();
  let record = ipRequestMap.get(key);

  if (ipRequestMap.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [entryKey, val] of ipRequestMap.entries()) {
      if (val.resetAt < now) {
        ipRequestMap.delete(entryKey);
      }
    }
    while (ipRequestMap.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = ipRequestMap.keys().next().value;
      if (!oldestKey) break;
      ipRequestMap.delete(oldestKey);
    }
  }

  if (!record || record.resetAt < now) {
    record = {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    };
    ipRequestMap.set(key, record);
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (record.count >= maxRequests) {
    const retryAfter = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSeconds: retryAfter };
  }

  record.count += 1;
  return { allowed: true, remaining: maxRequests - record.count };
}

/**
 * Sanitize and validate incoming chat messages
 */
export function validateChatPayload(body: unknown): {
  valid: boolean;
  error?: string;
  message?: string;
  history?: Array<{ role: 'user' | 'model'; content: string }>;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Invalid request body' };
  }

  const record = body as Record<string, unknown>;
  const rawMessage = record.message;
  if (typeof rawMessage !== 'string') {
    return { valid: false, error: 'Message is required and must be a non-empty string' };
  }

  const cleanMessage = sanitizeText(rawMessage, 1500, true);
  if (cleanMessage.length === 0) {
    return { valid: false, error: 'Message is required and must be a non-empty string' };
  }

  if (rawMessage.length > 1500) {
    return { valid: false, error: 'Message exceeds maximum length of 1500 characters' };
  }

  const rawHistory = Array.isArray(record.history) ? record.history : [];

  const safeHistory = rawHistory.slice(-10).map((item: unknown) => {
    const turn = (item && typeof item === 'object' && !Array.isArray(item)
      ? item
      : {}) as Record<string, unknown>;
    return {
      role: turn.role === 'user' ? ('user' as const) : ('model' as const),
      content: sanitizeText(turn.content, 1500, true),
    };
  });

  return {
    valid: true,
    message: cleanMessage,
    history: safeHistory,
  };
}
