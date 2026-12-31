import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { isGmailConfigured, sendContactEmailViaGmail } from '@/lib/email';
import { contactFormSchema } from '@/lib/validations';

// In-memory rate limit & duplicate submission guard
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 60 * 1000; // 60 seconds

const ipRequests = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function isDuplicateSubmission(signature: string): boolean {
  const now = Date.now();
  for (const [key, time] of recentSubmissions.entries()) {
    if (now - time > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
  const previous = recentSubmissions.get(signature);
  if (previous && now - previous < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(signature, now);
  return false;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic spam protection: honeypot field must remain empty
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: 'Message received.' },
        { status: 200 }
      );
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            'Too many messages sent recently. Please wait a few minutes or email princejangid4664@gmail.com directly.',
        },
        { status: 429 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Please check the highlighted fields and try again.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    const signature = crypto
      .createHash('sha256')
      .update(`${email.toLowerCase()}|${subject}|${message}`)
      .digest('hex');

    if (isDuplicateSubmission(signature)) {
      return NextResponse.json(
        {
          error:
            'This message was just submitted. Please wait a moment before sending again.',
        },
        { status: 409 }
      );
    }

    if (!isGmailConfigured()) {
      return NextResponse.json(
        {
          error:
            'Gmail SMTP is not configured yet. Please add GMAIL_USER and GMAIL_APP_PASSWORD in .env.local, or email princejangid4664@gmail.com directly.',
        },
        { status: 503 }
      );
    }

    const submittedAt = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(new Date());

    const result = await sendContactEmailViaGmail({
      name,
      email,
      subject,
      message,
      submittedAt,
    });

    if (!result.sent) {
      return NextResponse.json(
        {
          error:
            'Unable to send your email right now. Please try again or email princejangid4664@gmail.com directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          'Thank you! Your message has been delivered directly to Prince’s Gmail inbox.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
