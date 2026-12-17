import { Request, Response } from 'express';
import * as admin from 'firebase-admin';
import { checkRateLimit, getClientIp, sanitizeText } from './security';

/**
 * Handles recording visitor / recruiter inquiries into Firestore with honeypot & rate-limit safeguards
 */
export async function handleLeadRequest(req: Request, res: Response): Promise<void> {
  const rateLimit = checkRateLimit(req, 'lead');
  if (!rateLimit.allowed) {
    if (rateLimit.retryAfterSeconds) {
      res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    }
    res.status(429).json({ error: 'Too many submissions. Please wait a minute before trying again.' });
    return;
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    res.status(400).json({ error: 'Invalid request body' });
    return;
  }

  const body = req.body as Record<string, unknown>;
  const honeypot = body.website ?? body.honeypot;
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received by Ezaz. He will get back to you shortly.',
    });
    return;
  }

  const cleanName = sanitizeText(body.name, 100, false);
  const cleanEmail = sanitizeText(body.email, 150, false).toLowerCase();
  const cleanCompany = sanitizeText(body.company, 150, false);
  const cleanSubject = sanitizeText(body.subject, 150, false);
  const cleanMessage = sanitizeText(body.message, 2000, true);
  const source = body.source === 'contact-form' ? 'contact-form' : 'digital-twin-chat';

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

  try {
    const db = admin.firestore();
    const ip = getClientIp(req);

    const docRef = await db.collection('leads').add({
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany,
      subject: cleanSubject,
      message: cleanMessage,
      source,
      userAgent: sanitizeText(req.headers['user-agent'], 255, false),
      ip: ip.replace(/:[0-9a-fA-F]+$/, ':*'),
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received by Ezaz. He will get back to you shortly.',
      leadId: docRef.id,
    });
  } catch (err) {
    console.error('Error saving lead to Firestore:', err);
    res.status(500).json({
      error: 'Failed to record your inquiry. Please feel free to email ezazulhaq.it@gmail.com directly.',
    });
  }
}
