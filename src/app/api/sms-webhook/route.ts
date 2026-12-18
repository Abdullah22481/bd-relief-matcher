import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { parseIncomingSms } from '@/lib/smsParser';

export async function POST(req: Request) {
  return handleSmsWebhook(req);
}

export async function GET(req: Request) {
  return handleSmsWebhook(req);
}

async function handleSmsWebhook(req: Request) {
  // Security check
  const secret = process.env.SMS_WEBHOOK_SECRET;
  if (secret) {
    const url = new URL(req.url);
    const querySecret = url.searchParams.get('secret');
    const headerSecret = req.headers.get('x-webhook-secret');
    if (querySecret !== secret && headerSecret !== secret) {
      return new NextResponse('Unauthorized', { status: 401 });
    }
  }

  // Parse payload
  let rawText = '';
  let senderPhone = '';

  if (req.method === 'POST') {
    const contentType = req.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      const body = await req.json();
      rawText = body.text || body.message || body.Body || '';
      senderPhone = body.sender || body.from || body.msisdn || '';
    } else {
      const formData = await req.formData();
      rawText = formData.get('text') as string || formData.get('message') as string || formData.get('Body') as string || '';
      senderPhone = formData.get('sender') as string || formData.get('from') as string || formData.get('msisdn') as string || '';
    }
  } else {
    const url = new URL(req.url);
    rawText = url.searchParams.get('text') || url.searchParams.get('message') || url.searchParams.get('Body') || '';
    senderPhone = url.searchParams.get('sender') || url.searchParams.get('from') || url.searchParams.get('msisdn') || '';
  }

  if (!rawText || !senderPhone) {
    return new NextResponse('Missing required fields', { status: 400 });
  }

  const parsed = parseIncomingSms(rawText, senderPhone);
  const claim_pin = Math.floor(1000 + Math.random() * 9000).toString();

  // Insert into Supabase
  const { data, error } = await supabase
    .from('relief_requests')
    .insert([
      {
        type: parsed.type,
        category: parsed.category,
        lat: parsed.lat,
        lng: parsed.lng,
        title: parsed.title,
        area_name: parsed.area_name,
        contact_phone: parsed.senderPhone,
        source: 'sms',
        status: 'open',
        claim_pin: claim_pin
      }
    ]);

  if (error) {
    console.error('Supabase error:', error);
    return new NextResponse('Failed to process request', { status: 500 });
  }

  const responseText = `${parsed.type === 'need' ? 'SOS' : 'OFFER'} Live! Area: ${parsed.area_name}. Delivery PIN: ${claim_pin}. Share PIN ONLY when aid arrives.`;
  return new NextResponse(responseText, { status: 200 });
}
