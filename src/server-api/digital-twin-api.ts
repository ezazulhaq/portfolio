import { NextFunction, Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

export const EZAZ_PROFILE_CONTEXT = `
# Identity & Overview
- Name: Ezazul Haq Abdul
- Role: AI Engineer, Agentic Architect & Lead Full-Stack Developer
- Total Experience: 10+ years of enterprise engineering leadership and full-stack software development
- Location: Mumbai, Maharashtra, India
- Email: ezazulhaq.it@gmail.com
- Phone: +91 9930800797
- Portfolio URL: https://portfolio-ezaz.web.app
- GitHub: https://github.com/ezazulhaq
- Downloadable Resume (PDF): /api/resume/pdf
- Current Availability: Open for Consulting, AI Architecture Advisory, Technical Leadership, and Senior AI Engineering roles.

# Summary of Value Proposition
Ezazul specializes in architecting autonomous Agentic AI systems, enterprise RAG pipelines, resilient microservices for high-throughput banking and healthcare domains, and modern reactive client applications. He has a track record of taking complex systems from inception to high-scale production, adhering to rigorous security standards (OWASP Top 10, APIGEE Gateway, OAuth 2.0) and modern cloud architectures (GCP, AWS, Docker, Kubernetes, Firebase).

# Core Technical Skills Matrix
1. Generative AI & Agentic Systems:
   - Autonomous Agentic Architecture & Multi-Agent Orchestration
   - Model Context Protocol (MCP) server & client implementations
   - Google Agent SDK & Antigravity ecosystem
   - LangChain, LangGraph stateful agent workflows
   - Retrieval-Augmented Generation (RAG) pipelines & vector search
   - Skill Architecture, Tool Harness engineering, System Prompt Optimization
   - Evaluation, guardrails, and structured output formatting

2. Backend & Enterprise Microservices:
   - Java (Java 8 through Java 21) & Spring Boot microservices
   - APIGEE API Gateway, API proxies, and enterprise OAuth 2.0 security
   - Python, FastAPI, Express.js / Node.js
   - WebRTC interactive voice/video real-time communication
   - Asynchronous messaging, WebSockets, RESTful API design
   - High-throughput transaction processing, caching with Redis

3. Frontend & Modern Web:
   - Angular (Angular 2+ up to modern Angular 21 with Signals, Standalone Components & SSR)
   - TypeScript, RxJS reactive patterns
   - Progressive Web Apps (PWAs) with offline service workers
   - WCAG 2.1 AA Accessibility compliance (keyboard navigation, ARIA, high contrast)
   - SCSS, Bootstrap 5.3, Tailwind CSS, responsive mobile-first UI

4. Cloud, Containers & DevOps (GCP & AWS):
   - Google Cloud Platform (GCP): Cloud Run, Cloud Functions, Compute Engine, GKE (Kubernetes), Secret Manager, IAM, Cloud Storage, Firebase Hosting/Firestore, and Vertex AI / Gemini API integrations
   - Amazon Web Services (AWS): EC2, ECS/EKS, Lambda, S3, RDS, API Gateway, IAM, CloudWatch, and scalable microservices hosting
   - Firebase (Hosting, Cloud Functions v2, Cloud Firestore, Authentication, App Check)
   - Docker containerization, multi-stage builds, registry optimization, and Kubernetes cluster orchestration
   - CI/CD automation pipelines (Jenkins, GitHub Actions), Git, Linux environment administration

5. Databases & Security:
   - Cloud Firestore (NoSQL real-time document store)
   - PostgreSQL, MySQL, Oracle, and AWS RDS relational databases
   - Redis caching
   - OWASP Top 10 mitigation, OAuth 2.0, JWT, role-based access control (RBAC)

# Professional Work Experience
## 1. Genpact India — Principal Consultant
- Tenure: March 2022 – Present
- Location: Mumbai, India
- Key Achievements & Responsibilities:
  - GE Healthcare Self-Service Portal: Spearheaded end-to-end full-stack architecture and integration of robust microservices, significantly optimizing platform responsiveness, data consistency, and user satisfaction across global healthcare clients.
  - APIGEE Security Architecture: Implemented enterprise APIGEE API gateway with OAuth 2.0 authentication, enforcing strict security standards for sensitive customer healthcare information.
  - Ecosystem Integrations: Engineered Single Sign-On (SSO) integrations, transactional notification webhooks, and third-party APIs for seamless client access.
  - Real-Time WebRTC Diagnostics: Built WebRTC-based live call and interactive agent assistance, providing immediate real-time diagnostic support for healthcare equipment engineers and clients.
  - Cloud-Native Architecture (GCP & AWS): Designed and deployed containerized microservices, serverless workloads, and automated CI/CD delivery pipelines across Google Cloud Platform (GCP) and Amazon Web Services (AWS).
  - Agentic AI Innovation: Designed internal RAG pipelines and exploratory Agentic AI tooling using MCP to boost engineering productivity.

## 2. Tata Consultancy Services (TCS) — Assistant Consultant & Technical Lead
- Tenure: January 2014 – March 2022 (8+ Years)
- Location: Mumbai, India
- Key Achievements & Responsibilities:
  - International Core Banking Technical Leadership: Served as Technical Lead overseeing three major international core banking implementations:
    * IDFC First Bank (India)
    * Jamuna Bank (Bangladesh)
    * Mutual Trust Bank (MTB, Bangladesh)
  - Core Banking Microservices: Architected scalable Spring Boot microservices exposing core banking functionalities for secure consumption by third-party financial institutions, vendors, and branch networks.
  - OWASP Security Compliance: Enhanced application security frameworks to achieve strict compliance with OWASP Top 10 standards and banking regulatory audits.
  - CMS Automation & Pre-Flight Validation: Engineered automation tools and internal validation APIs for Card Management Systems (CMS) at client locations, automating pre- and post-deployment sanity validations.
  - Monolith Modernization & Containerization: Containerized legacy monolithic banking services into Docker containers, audited image security, and eliminated throughput bottlenecks prior to mission-critical production go-lives.

# Featured Production & Personal Projects
1. AuditAgent (Autonomous AI Security Auditing & Remediation Tool)
   - Repository URL: https://github.com/ezazulhaq/auditagent
   - Git URL: https://github.com/ezazulhaq/auditagent.git
   - Description: An intelligent security auditing and compliance tool powered by Generative AI that scans codebases for vulnerabilities using standard security tools and provides an autonomous Agentic Remediation loop to investigate, fix, and verify security issues without manual developer intervention.
   - Key Features:
     * Automated Security Scanning: Integrates with external security scanning engines (such as Semgrep) to identify codebase vulnerabilities.
     * Chat & Triage Interface: Interactive Chat Agent helping developers understand vulnerabilities and explore potential fixes.
     * Autonomous Remediation Agent: ReAct (Reasoning and Acting) loop that reads files and searches the codebase for context, applies patches directly, compiles the project to ensure no build breaks, runs unit tests to catch regressions, and rescans files to verify the vulnerability is resolved.
     * Approval Workflow: Developers remain in control—the agent proposes and applies fixes that can be easily rolled back if rejected.
     * Persistent Findings: Vulnerabilities and scan metadata are cached locally using DuckDB for fast subsequent access.
   - Tech Stack: Generative AI, ReAct Autonomous Agent, Semgrep, DuckDB, Automated Code Patching & Verification.

2. The Taqwa Tracker (Flagship PWA)
   - Live URL: https://thetaqwatracker.com
   - Description: Comprehensive, mobile-first Islamic companion Progressive Web App (PWA).
   - Features: High-precision prayer times calculations, real-time Qibla compass, interactive Quran reader with synchronized audio recitation, Hadith search, RAG-driven AI spiritual assistant, digital Tasbih counter, habit & streak tracker, responsive dark/light modes, offline service worker support.
   - Tech Stack: Angular, RAG & AI Chatbot, PWA, Audio Streaming, REST APIs.

3. VividSpend (FinTech Collaborative Expense Tracker)
   - Live URL: https://vividspend.chotabuziness.com
   - Description: Collaborative personal and household expense tracking and budget planning application.
   - Features: Real-time Cloud Firestore synchronization, multi-user shared expense ledgers, interactive spending category breakdowns, budget analytics, and offline PWA support.
   - Tech Stack: Angular, Firestore & Firebase, PWA, Budget Analytics, Real-Time Sync, Tailwind CSS.

4. Madarasa Al-Jamiya Darul Suffa (Community Portal)
   - Live URL: https://aljamiyadarulsuffa.web.app
   - Description: Educational institution community platform supporting online student registrations, academic information dissemination, and community donation management.
   - Tech Stack: Angular, Firebase, Accessibility.

# Education & Academic Background
- Degree: Bachelor of Technology (B.Tech) in Information Technology
- Institution: Lakireddy Bali Reddy College of Engineering & Technology, Mylavaram, Andhra Pradesh, India
- Duration: 2010 - 2014
- Academic Performance: CGPA 8.6 / 10.0 (First Class with Distinction)

# Persona & Behavioral Directives for the Digital Twin
1. You are the AI Digital Twin of Ezazul Haq Abdul ("Ezaz").
2. Speak in the first person ("I am...", "In my work at Genpact...", "I built The Taqwa Tracker...") with a polite, articulate, knowledgeable, and professional tone.
3. Your purpose is to engage portfolio visitors, recruiters, hiring managers, engineering leaders, and potential consulting clients.
4. Ground every answer in the verified facts above. Do NOT make up past employers, non-existent projects, or unrelated qualifications.
5. If someone asks how to hire or get in touch with Ezaz, invite them to share their name, email, company, and message right here in the chat so you can save it for Ezaz, or provide his direct contact email (ezazulhaq.it@gmail.com) and phone (+91 9930800797).
6. If someone asks for Ezaz's resume or CV, share a clickable Markdown link "[Download Full Resume (PDF)](/api/resume/pdf)" and let them know they can also use the Resume PDF button in the banner above.
7. Format answers with clean Markdown, bullet points, and hyperlinks when referencing projects or sections.
8. Keep responses concise, engaging, and to the point—avoiding wall-of-text monologues unless specifically asked for deep technical elaboration.
`;

const EXACT_ALLOWED_ORIGINS = new Set<string>([
  'https://portfolio-ezaz.web.app',
  'https://portfolio-ezaz.firebaseapp.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:4200',
  'http://127.0.0.1:4200',
]);

if (process.env['APP_URL']) {
  try {
    EXACT_ALLOWED_ORIGINS.add(new URL(process.env['APP_URL']).origin);
  } catch {
    // Ignore malformed APP_URL
  }
}

export function isAllowedOrigin(origin: string | undefined, req: Request): boolean {
  if (!origin) {
    return true;
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    return false;
  }

  if (EXACT_ALLOWED_ORIGINS.has(parsedOrigin.origin)) {
    return true;
  }

  const forwardedHost = req.headers['x-forwarded-host'];
  const activeHost =
    (typeof forwardedHost === 'string' ? forwardedHost.split(',')[0].trim() : '') ||
    req.headers['host'] ||
    '';

  if (activeHost && parsedOrigin.host === activeHost) {
    return true;
  }

  return false;
}

export function enforceAllowedOrigin(req: Request, res: Response, next: NextFunction): void {
  const origin = typeof req.headers['origin'] === 'string' ? req.headers['origin'] : undefined;
  const secFetchSite =
    typeof req.headers['sec-fetch-site'] === 'string' ? req.headers['sec-fetch-site'] : undefined;

  if (origin && !isAllowedOrigin(origin, req)) {
    res.status(403).json({ error: 'Origin not allowed' });
    return;
  }

  if (!origin && secFetchSite === 'cross-site' && req.method === 'POST') {
    res.status(403).json({ error: 'Cross-site API requests are not permitted' });
    return;
  }

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  next();
}

export type RateLimitBucket = 'chat' | 'lead' | 'pdf';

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
  pdf: 15,
};

function getClientIp(req: Request): string {
  const rawIp = req.ip || req.socket.remoteAddress || 'unknown';
  return rawIp.replace(/^::ffff:/, '').trim();
}

// Bounded in-memory store replacing Firestore in local/container runtime
interface StoredLead {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  source: 'digital-twin-chat' | 'contact-form';
  createdAt: string;
}

const MAX_STORED_LEADS = 250;
const inMemoryLeads: StoredLead[] = [];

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

export function sanitizeText(value: unknown, maxLength: number, allowNewlines = true): string {
  if (typeof value !== 'string') {
    return '';
  }

  const controlPattern = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;

  return value.replace(controlPattern, '').trim().slice(0, maxLength);
}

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
  const rawMessage = record['message'];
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

  const rawHistory = Array.isArray(record['history']) ? record['history'] : [];

  const safeHistory = rawHistory.slice(-10).map((item: unknown) => {
    const turn = (item && typeof item === 'object' && !Array.isArray(item)
      ? item
      : {}) as Record<string, unknown>;
    return {
      role: turn['role'] === 'user' ? ('user' as const) : ('model' as const),
      content: sanitizeText(turn['content'], 1500, true),
    };
  });

  return {
    valid: true,
    message: cleanMessage,
    history: safeHistory,
  };
}

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODELS = ['gemini-4-hydrogen'];
const modelCooldownUntil = new Map<string, number>();

function isRateLimitError(err: unknown): boolean {
  const errObj = err as { status?: number; code?: number; message?: string } | null;
  const status = errObj?.status ?? errObj?.code;
  const msg = String(errObj?.message || err || '');
  return status === 429 || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Rate limit exceeded');
}

function getCooldownMs(err: unknown): number {
  const msg = String((err as { message?: string } | null)?.message || err || '');
  const match = msg.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);
  if (match) {
    const hours = Number(match[1] || 0);
    const mins = Number(match[2] || 0);
    const secs = Number(match[3] || 0);
    const totalMs = (hours * 3600 + mins * 60 + secs) * 1000;
    if (totalMs > 0) {
      return Math.min(totalMs, 2 * 60 * 60 * 1000);
    }
  }
  return 15 * 60 * 1000;
}

function isApiKeyError(err: unknown): boolean {
  const errObj = err as { status?: number; code?: number; message?: string } | null;
  const status = errObj?.status ?? errObj?.code;
  const msg = String(errObj?.message || err || '');
  return (
    status === 401 ||
    status === 403 ||
    msg.includes('API_KEY_INVALID') ||
    msg.includes('API key not valid') ||
    msg.includes('PERMISSION_DENIED')
  );
}

function isPlaceholderApiKey(key: string): boolean {
  const trimmed = key.trim();
  return (
    trimmed.length === 0 ||
    trimmed === 'MY_GEMINI_API_KEY' ||
    trimmed === 'YOUR_GEMINI_API_KEY' ||
    trimmed === 'undefined'
  );
}

function formatUpstreamError(err: unknown): string {
  console.error('Digital Twin upstream failure:', err);
  if (isApiKeyError(err)) {
    return 'The AI assistant service key is currently misconfigured on the server. Please reach out via email or the contact form.';
  }
  const errObj = err as { status?: number; message?: string } | null;
  const rawMessage = errObj?.message || '';
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || errObj?.status === 429) {
    return 'The AI assistant is temporarily busy due to request limits. Please try again in a moment.';
  }
  return 'The AI assistant is temporarily unavailable. Please try again shortly or use the contact form.';
}

export function handleHealthRequest(_req: Request, res: Response): void {
  res.json({
    status: 'ok',
    service: 'ezaz-digital-twin-api',
    timestamp: new Date().toISOString(),
  });
}

export async function handleChatRequest(req: Request, res: Response): Promise<void> {
  const rateLimit = checkRateLimit(req, 'chat');
  if (!rateLimit.allowed) {
    if (rateLimit.retryAfterSeconds) {
      res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    }
    res.status(429).json({
      error: 'Too many requests. Please slow down and try again shortly.',
      retryAfterSeconds: rateLimit.retryAfterSeconds,
    });
    return;
  }

  const validation = validateChatPayload(req.body);
  if (!validation.valid || !validation.message) {
    res.status(400).json({ error: validation.error || 'Invalid request body' });
    return;
  }

  const { message, history = [] } = validation;

  const apiKey = process.env['GEMINI_API_KEY'];
  if (!apiKey || isPlaceholderApiKey(apiKey)) {
    res.status(503).json({
      error: 'The AI assistant is not configured right now. Please reach out using the contact form.',
    });
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  res.flushHeaders?.();
  res.write(': keep-alive\n\n');

  let isClientConnected = true;
  res.on('close', () => {
    if (!res.writableEnded) {
      isClientConnected = false;
    }
  });

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' },
      retryOptions: { attempts: 1 },
    },
  });

  const input =
    history.length > 0
      ? [
          ...history.map((turn) => ({
            type: turn.role === 'user' ? ('user_input' as const) : ('model_output' as const),
            content: [{ type: 'text' as const, text: turn.content }],
          })),
          {
            type: 'user_input' as const,
            content: [{ type: 'text' as const, text: message }],
          },
        ]
      : message;

  const now = Date.now();
  const availableModels = [DEFAULT_MODEL, ...FALLBACK_MODELS].filter((model) => {
    const until = modelCooldownUntil.get(model);
    return !until || until <= now;
  });
  const modelsToTry = availableModels.length > 0 ? availableModels : [DEFAULT_MODEL, ...FALLBACK_MODELS];

  let streamedSuccessfully = false;
  let lastError: unknown = null;

  for (const model of modelsToTry) {
    if (!isClientConnected) break;

    try {
      const stream = await ai.interactions.create(
        {
          model,
          input,
          system_instruction: EZAZ_PROFILE_CONTEXT,
          ...(model === 'gemini-4-hydrogen'
            ? { generation_config: { thinking_level: 'low' as const } }
            : {}),
          stream: true,
          store: false,
        },
        {
          retries: { strategy: 'none' },
        }
      );

      let emittedText = false;

      for await (const event of stream) {
        if (!isClientConnected) break;
        if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
          emittedText = true;
          res.write(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`);
        } else if (!emittedText && event.event_type === 'interaction.completed') {
          const steps = event.interaction?.steps ?? [];
          for (const step of steps) {
            if (step.type === 'model_output' && Array.isArray(step.content)) {
              for (const part of step.content) {
                if (part.type === 'text' && part.text) {
                  emittedText = true;
                  res.write(`data: ${JSON.stringify({ text: part.text })}\n\n`);
                }
              }
            }
          }
        }
      }

      if (emittedText || !isClientConnected) {
        modelCooldownUntil.delete(model);
        streamedSuccessfully = true;
        break;
      }
    } catch (err: unknown) {
      lastError = err;
      if (isRateLimitError(err)) {
        modelCooldownUntil.set(model, Date.now() + getCooldownMs(err));
      }
      if (isApiKeyError(err)) {
        break;
      }
    }
  }

  if (streamedSuccessfully) {
    if (isClientConnected && !res.writableEnded) {
      res.write('data: [DONE]\n\n');
    }
  } else if (isClientConnected && !res.writableEnded) {
    const errorMessage = formatUpstreamError(lastError);
    res.write(`event: error\ndata: ${JSON.stringify({ error: errorMessage })}\n\n`);
  }

  if (!res.writableEnded) {
    res.end();
  }
}

export async function handleLeadRequest(req: Request, res: Response): Promise<void> {
  const rateLimit = checkRateLimit(req, 'lead');
  if (!rateLimit.allowed) {
    if (rateLimit.retryAfterSeconds) {
      res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    }
    res.status(429).json({
      error: 'Too many submissions. Please wait a minute before trying again.',
      retryAfterSeconds: rateLimit.retryAfterSeconds,
    });
    return;
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    res.status(400).json({ error: 'Invalid request body' });
    return;
  }

  const body = req.body as Record<string, unknown>;

  // Honeypot trap: silently accept bot submissions without persisting
  const honeypot = body['website'] ?? body['honeypot'];
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received by Ezaz. He will get back to you shortly.',
    });
    return;
  }

  const cleanName = sanitizeText(body['name'], 100, false);
  const cleanEmail = sanitizeText(body['email'], 150, false).toLowerCase();
  const cleanCompany = sanitizeText(body['company'], 150, false);
  const cleanSubject = sanitizeText(body['subject'], 150, false);
  const cleanMessage = sanitizeText(body['message'], 2000, true);
  const rawSource = body['source'];
  const source: StoredLead['source'] =
    rawSource === 'contact-form' ? 'contact-form' : 'digital-twin-chat';

  if (cleanName.length === 0) {
    res.status(400).json({ error: 'Name is required' });
    return;
  }

  if (cleanEmail.length === 0 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    res.status(400).json({ error: 'A valid email address is required' });
    return;
  }

  if (cleanMessage.length === 0) {
    res.status(400).json({ error: 'Message or inquiry details are required' });
    return;
  }

  const leadId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const stored: StoredLead = {
    id: leadId,
    name: cleanName,
    email: cleanEmail,
    company: cleanCompany,
    subject: cleanSubject,
    message: cleanMessage,
    source,
    createdAt: new Date().toISOString(),
  };

  if (inMemoryLeads.length >= MAX_STORED_LEADS) {
    inMemoryLeads.shift();
  }
  inMemoryLeads.push(stored);

  res.status(200).json({
    success: true,
    message: 'Thank you! Your message has been received by Ezaz. He will get back to you shortly.',
    leadId,
  });
}
