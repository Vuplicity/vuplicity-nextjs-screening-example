import { NextResponse } from 'next/server';
import { createHostedScreeningSessionPayload, getAppBaseUrl } from '../../../lib/session-payload';
import { getVuplicityClient } from '../../../lib/vuplicity';

export async function POST(request: Request): Promise<Response> {
  const formData = await request.formData();

  const session = await getVuplicityClient().screening.createSession(
    createHostedScreeningSessionPayload({
      appBaseUrl: getAppBaseUrl(),
      candidate: {
        first_name: String(formData.get('first_name') || 'Jane'),
        last_name: String(formData.get('last_name') || 'Doe'),
        email: String(formData.get('email') || 'jane@example.com'),
        position: String(formData.get('position') || 'Operations Analyst'),
      },
      packageName: String(formData.get('package') || 'essential'),
      includeMonitoring: formData.get('include_monitoring') === 'true',
    }),
  );

  return NextResponse.redirect(session.session_url, { status: 302 });
}
