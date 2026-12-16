import { Request, Response } from 'express';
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
6. Format answers with clean Markdown, bullet points, and hyperlinks when referencing projects or sections.
7. Keep responses concise, engaging, and to the point—avoiding wall-of-text monologues unless specifically asked for deep technical elaboration.
`;

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const ipRequestMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 25;

// In-memory store replacing Firestore in local/container runtime
interface StoredLead {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  source: string;
  createdAt: string;
}

const inMemoryLeads: StoredLead[] = [];

export function checkRateLimit(req: Request): { allowed: boolean; remaining: number; retryAfterSeconds?: number } {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.socket.remoteAddress || 'unknown';

  const now = Date.now();
  let record = ipRequestMap.get(ip);

  if (ipRequestMap.size > 5000) {
    for (const [key, val] of ipRequestMap.entries()) {
      if (val.resetAt < now) {
        ipRequestMap.delete(key);
      }
    }
  }

  if (!record || record.resetAt < now) {
    record = {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    };
    ipRequestMap.set(ip, record);
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1 };
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.ceil((record.resetAt - now) / 1000);
    return { allowed: false, remaining: 0, retryAfterSeconds: retryAfter };
  }

  record.count += 1;
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - record.count };
}

export function validateChatPayload(body: unknown): {
  valid: boolean;
  error?: string;
  message?: string;
  history?: Array<{ role: 'user' | 'model'; content: string }>;
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request body' };
  }

  const record = body as Record<string, unknown>;
  const message = record['message'];
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return { valid: false, error: 'Message is required and must be a non-empty string' };
  }

  if (message.length > 1500) {
    return { valid: false, error: 'Message exceeds maximum length of 1500 characters' };
  }

  const cleanMessage = message.trim();
  const rawHistory = Array.isArray(record['history']) ? record['history'] : [];

  const safeHistory = rawHistory.slice(-10).map((item: unknown) => {
    const turn = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    return {
      role: turn['role'] === 'user' ? ('user' as const) : ('model' as const),
      content: typeof turn['content'] === 'string' ? turn['content'].slice(0, 1500) : '',
    };
  });

  return {
    valid: true,
    message: cleanMessage,
    history: safeHistory,
  };
}

const DEFAULT_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODELS = ['gemini-3.5-flash-lite'];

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
  if (isApiKeyError(err)) {
    return 'The configured Gemini API key is invalid or unauthorized. Please check or select a valid GEMINI_API_KEY in Settings > Secrets.';
  }
  const errObj = err as { status?: number; message?: string } | null;
  const rawMessage = errObj?.message || '';
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || errObj?.status === 429) {
    return 'Gemini API quota exceeded. Please try again shortly or check your API key quota in Settings > Secrets.';
  }
  return rawMessage || 'Failed to generate response from digital twin.';
}

export function handleHealthRequest(_req: Request, res: Response): void {
  res.json({
    status: 'ok',
    service: 'ezaz-digital-twin-api',
    model: DEFAULT_MODEL,
    timestamp: new Date().toISOString(),
  });
}

export async function handleChatRequest(req: Request, res: Response): Promise<void> {
  const rateLimit = checkRateLimit(req);
  if (!rateLimit.allowed) {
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
      error: 'GEMINI_API_KEY is not configured or is using a placeholder value. Please select or set a valid API key in Settings > Secrets.',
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

  const modelsToTry = [DEFAULT_MODEL, ...FALLBACK_MODELS];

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
        streamedSuccessfully = true;
        break;
      }
    } catch (err: unknown) {
      lastError = err;
      const errObj = err as { message?: string };
      console.warn(`Model ${model} failed:`, errObj?.message || err);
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
  const rateLimit = checkRateLimit(req);
  if (!rateLimit.allowed) {
    res.status(429).json({ error: 'Too many requests. Please try again in a few moments.' });
    return;
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const name = body['name'];
  const email = body['email'];
  const company = body['company'];
  const message = body['message'];

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    res.status(400).json({ error: 'Name is required' });
    return;
  }

  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'A valid email address is required' });
    return;
  }

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({ error: 'Message or inquiry details are required' });
    return;
  }

  const leadId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const stored: StoredLead = {
    id: leadId,
    name: name.trim().slice(0, 150),
    email: email.trim().toLowerCase().slice(0, 150),
    company: typeof company === 'string' ? company.trim().slice(0, 150) : '',
    message: message.trim().slice(0, 2000),
    source: 'digital-twin-chat',
    createdAt: new Date().toISOString(),
  };

  inMemoryLeads.push(stored);

  res.status(200).json({
    success: true,
    message: 'Thank you! Your message has been received by Ezaz. He will get back to you shortly.',
    leadId,
  });
}
