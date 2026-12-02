import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

const clean = (s, max = 2000) => String(s ?? '').trim().slice(0, max);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    eventType: clean(body.eventType, 60),
    date: clean(body.date, 20),
    guests: clean(body.guests, 6),
    message: clean(body.message, 4000),
  };

  const problems = [];
  if (data.name.length < 2) problems.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) problems.push('email');
  if (!data.eventType) problems.push('eventType');
  if (data.message.length < 10) problems.push('message');
  if (problems.length) return NextResponse.json({ error: 'Validation failed', fields: problems }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const text = Object.entries(data).map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Kyvo Website <onboarding@resend.dev>',
        to: [site.email],
        reply_to: data.email,
        subject: `New enquiry: ${data.eventType} from ${data.name}`,
        text,
      }),
    });
    if (!res.ok) return NextResponse.json({ error: 'Email delivery failed' }, { status: 502 });
  } else {
    // No email provider configured: log so enquiries are visible in server logs during development.
    console.log('[contact] New enquiry', data);
  }

  return NextResponse.json({ ok: true });
}
