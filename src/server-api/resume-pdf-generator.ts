import PDFDocument from 'pdfkit';
import { Request, Response } from 'express';
import { EZAZ_RESUME_DATA, RESUME_DOWNLOAD_FILENAME } from '../shared/resume-data';
import { checkRateLimit } from './digital-twin-api';

const COLORS = {
  ink: '#0F172A',
  body: '#334155',
  muted: '#64748B',
  accent: '#0284C7',
  divider: '#CBD5E1',
  subtleBg: '#F8FAFC',
};

const PAGE_MARGIN_X = 44;
const PAGE_MARGIN_TOP = 42;
const PAGE_MARGIN_BOTTOM = 44;

function ensureSpace(doc: PDFKit.PDFDocument, requiredHeight: number): void {
  const bottomLimit = doc.page.height - PAGE_MARGIN_BOTTOM;
  if (doc.y + requiredHeight > bottomLimit) {
    doc.addPage();
    doc.y = PAGE_MARGIN_TOP;
  }
}

function drawSectionHeading(doc: PDFKit.PDFDocument, title: string): void {
  ensureSpace(doc, 46);
  doc.moveDown(0.55);
  const contentWidth = doc.page.width - PAGE_MARGIN_X * 2;
  doc
    .font('Helvetica-Bold')
    .fontSize(11)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), PAGE_MARGIN_X, doc.y, {
      characterSpacing: 0.7,
    });
  const ruleY = doc.y + 3;
  doc
    .moveTo(PAGE_MARGIN_X, ruleY)
    .lineTo(PAGE_MARGIN_X + contentWidth, ruleY)
    .lineWidth(0.9)
    .strokeColor(COLORS.divider)
    .stroke();
  doc.y = ruleY + 8;
}

function drawBulletList(doc: PDFKit.PDFDocument, bullets: string[], contentWidth: number): void {
  for (const bullet of bullets) {
    const textHeight = doc.heightOfString(bullet, {
      width: contentWidth - 14,
      lineGap: 2,
    });
    ensureSpace(doc, textHeight + 6);
    const startY = doc.y;
    doc
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .fillColor(COLORS.accent)
      .text('•', PAGE_MARGIN_X + 2, startY);

    const colonIdx = bullet.indexOf(':');
    if (colonIdx > 0 && colonIdx < 48) {
      const lead = bullet.slice(0, colonIdx + 1);
      const rest = bullet.slice(colonIdx + 1);
      doc
        .font('Helvetica-Bold')
        .fontSize(9.3)
        .fillColor(COLORS.ink)
        .text(lead, PAGE_MARGIN_X + 14, startY, {
          width: contentWidth - 14,
          continued: true,
          lineGap: 2,
        })
        .font('Helvetica')
        .fillColor(COLORS.body)
        .text(rest, {
          width: contentWidth - 14,
          lineGap: 2,
        });
    } else {
      doc
        .font('Helvetica')
        .fontSize(9.3)
        .fillColor(COLORS.body)
        .text(bullet, PAGE_MARGIN_X + 14, startY, {
          width: contentWidth - 14,
          lineGap: 2,
        });
    }
    doc.y += 3.5;
  }
}

export function buildResumePdfBuffer(): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const data = EZAZ_RESUME_DATA;
    const doc = new PDFDocument({
      size: 'A4',
      margins: {
        top: PAGE_MARGIN_TOP,
        bottom: PAGE_MARGIN_BOTTOM,
        left: PAGE_MARGIN_X,
        right: PAGE_MARGIN_X,
      },
      info: {
        Title: `${data.name} - Resume`,
        Author: data.name,
        Subject: data.title,
        Keywords: 'Agentic AI, RAG, MCP, Java, Spring Boot, Angular, GCP, AWS, AuditAgent',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', (err) => reject(err));

    const contentWidth = doc.page.width - PAGE_MARGIN_X * 2;

    // Header Block
    doc
      .font('Helvetica-Bold')
      .fontSize(21)
      .fillColor(COLORS.ink)
      .text(data.name, PAGE_MARGIN_X, PAGE_MARGIN_TOP);

    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(COLORS.accent)
      .text(`${data.title}  ·  ${data.experienceYears}`, PAGE_MARGIN_X, doc.y + 2);

    // Contact Strip (unboxed text with clean middot separators & hyperlinks)
    const contactY = doc.y + 5;
    doc
      .font('Helvetica')
      .fontSize(8.8)
      .fillColor(COLORS.muted)
      .text(`${data.location}   ·   `, PAGE_MARGIN_X, contactY, { continued: true })
      .fillColor(COLORS.accent)
      .text(data.email, { link: `mailto:${data.email}`, underline: false, continued: true })
      .fillColor(COLORS.muted)
      .text('   ·   ', { link: undefined, continued: true })
      .fillColor(COLORS.body)
      .text(data.phone, { link: `tel:${data.phone.replace(/\s+/g, '')}`, continued: true })
      .fillColor(COLORS.muted)
      .text('   ·   ', { link: undefined, continued: true })
      .fillColor(COLORS.accent)
      .text('Portfolio', { link: data.website, continued: true })
      .fillColor(COLORS.muted)
      .text('   ·   ', { link: undefined, continued: true })
      .fillColor(COLORS.accent)
      .text('GitHub', { link: data.github, continued: true })
      .fillColor(COLORS.muted)
      .text('   ·   ', { link: undefined, continued: true })
      .fillColor(COLORS.accent)
      .text('LinkedIn', { link: data.linkedin });

    const headerRuleY = doc.y + 8;
    doc
      .moveTo(PAGE_MARGIN_X, headerRuleY)
      .lineTo(PAGE_MARGIN_X + contentWidth, headerRuleY)
      .lineWidth(1.5)
      .strokeColor(COLORS.accent)
      .stroke();
    doc.y = headerRuleY + 8;

    // Executive Summary
    drawSectionHeading(doc, 'Professional Summary');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLORS.body)
      .text(data.summary, PAGE_MARGIN_X, doc.y, {
        width: contentWidth,
        lineGap: 2.5,
      });

    // Core Technical Skills
    drawSectionHeading(doc, 'Core Technical Skills');
    for (const group of data.skillGroups) {
      const skillsLine = group.items.join(' · ');
      const estHeight = doc.heightOfString(`${group.category}: ${skillsLine}`, {
        width: contentWidth,
        lineGap: 2,
      });
      ensureSpace(doc, estHeight + 5);
      doc
        .font('Helvetica-Bold')
        .fontSize(9.2)
        .fillColor(COLORS.ink)
        .text(`${group.category}: `, PAGE_MARGIN_X, doc.y, {
          width: contentWidth,
          continued: true,
          lineGap: 2,
        })
        .font('Helvetica')
        .fillColor(COLORS.body)
        .text(skillsLine, {
          width: contentWidth,
          lineGap: 2,
        });
      doc.y += 3;
    }

    // Professional Experience
    drawSectionHeading(doc, 'Professional Experience');
    for (const exp of data.experience) {
      ensureSpace(doc, 64);
      const titleY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(10.5)
        .fillColor(COLORS.ink)
        .text(exp.role, PAGE_MARGIN_X, titleY);

      doc
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor(COLORS.accent)
        .text(exp.period, PAGE_MARGIN_X, titleY + 1, {
          width: contentWidth,
          align: 'right',
        });

      doc
        .font('Helvetica-Oblique')
        .fontSize(9.2)
        .fillColor(COLORS.muted)
        .text(`${exp.company} · ${exp.location}`, PAGE_MARGIN_X, doc.y + 1);

      doc
        .font('Helvetica')
        .fontSize(8.4)
        .fillColor(COLORS.muted)
        .text(`Stack: ${exp.techStack.join(' · ')}`, PAGE_MARGIN_X, doc.y + 2, {
          width: contentWidth,
        });

      doc.y += 5;
      drawBulletList(doc, exp.highlights, contentWidth);
      doc.y += 4;
    }

    // Featured Projects
    drawSectionHeading(doc, 'Featured & Personal Projects');
    for (const proj of data.projects) {
      ensureSpace(doc, 58);
      const projY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(10.2)
        .fillColor(COLORS.ink)
        .text(`${proj.name} `, PAGE_MARGIN_X, projY, { continued: true })
        .font('Helvetica')
        .fontSize(9)
        .fillColor(COLORS.muted)
        .text(`(${proj.category})`);

      doc
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor(COLORS.accent)
        .text(proj.url.replace(/^https?:\/\//, ''), PAGE_MARGIN_X, projY + 1, {
          width: contentWidth,
          align: 'right',
          link: proj.url,
        });

      doc
        .font('Helvetica')
        .fontSize(8.4)
        .fillColor(COLORS.muted)
        .text(`Technologies: ${proj.techStack.join(' · ')}`, PAGE_MARGIN_X, doc.y + 2, {
          width: contentWidth,
        });

      doc.y += 4;
      drawBulletList(doc, proj.bullets, contentWidth);
      doc.y += 3;
    }

    // Education
    drawSectionHeading(doc, 'Education');
    for (const edu of data.education) {
      ensureSpace(doc, 46);
      const eduY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(10.2)
        .fillColor(COLORS.ink)
        .text(edu.degree, PAGE_MARGIN_X, eduY);

      doc
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor(COLORS.accent)
        .text(edu.period, PAGE_MARGIN_X, eduY + 1, {
          width: contentWidth,
          align: 'right',
        });

      doc
        .font('Helvetica')
        .fontSize(9.2)
        .fillColor(COLORS.body)
        .text(`${edu.institution} · ${edu.location}`, PAGE_MARGIN_X, doc.y + 2);

      doc
        .font('Helvetica-Bold')
        .fontSize(8.8)
        .fillColor(COLORS.muted)
        .text(`${edu.score} · ${edu.honors}`, PAGE_MARGIN_X, doc.y + 2);
    }

    doc.end();
  });
}

let cachedPdfPromise: Promise<Buffer> | null = null;

async function getCachedResumePdfBuffer(): Promise<Buffer> {
  if (!cachedPdfPromise) {
    cachedPdfPromise = buildResumePdfBuffer().catch((err) => {
      cachedPdfPromise = null;
      throw err;
    });
  }
  return cachedPdfPromise;
}

export async function handleResumePdfRequest(req: Request, res: Response): Promise<void> {
  const rateLimit = checkRateLimit(req, 'pdf');
  if (!rateLimit.allowed) {
    if (rateLimit.retryAfterSeconds) {
      res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    }
    res.status(429).json({
      error: 'Too many resume download requests. Please try again in a moment.',
      retryAfterSeconds: rateLimit.retryAfterSeconds,
    });
    return;
  }

  try {
    const pdfBuffer = await getCachedResumePdfBuffer();
    res.status(200);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${RESUME_DOWNLOAD_FILENAME}"`);
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(pdfBuffer);
  } catch (err) {
    console.error('Failed to generate resume PDF:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Unable to generate resume PDF right now.' });
    }
  }
}
