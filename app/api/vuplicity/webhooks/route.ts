import { NextResponse } from 'next/server';
import { verifyVuplicityWebhookSignature } from '@vuplicitychecks/sdk';

type VuplicityWebhookEvent = {
  id: string;
  type: string;
  created: string;
  data: Record<string, unknown>;
};

export async function POST(request: Request): Promise<Response> {
  const rawBody = await request.text();

  const verification = verifyVuplicityWebhookSignature({
    payload: rawBody,
    secret: process.env.VUPLICITY_WEBHOOK_SECRET || '',
    headers: request.headers,
  });

  if (!verification.valid) {
    return NextResponse.json({ error: 'Invalid Vuplicity webhook signature' }, { status: 400 });
  }

  const event = JSON.parse(rawBody) as VuplicityWebhookEvent;

  switch (event.type) {
    case 'screening_session.created':
    case 'screening_session.opened':
    case 'screening_session.consent_completed':
    case 'background_check.started':
    case 'background_check.need_info':
    case 'screening_session.need_info':
    case 'background_check.completed':
    case 'screening_session.completed':
    case 'monitoring.enrollment_created':
    case 'monitoring.enrollment_status_changed':
    case 'monitoring.hit_detected':
      break;
    default:
      break;
  }

  return NextResponse.json({ received: true, event_type: event.type });
}
