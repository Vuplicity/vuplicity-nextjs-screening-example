# Vuplicity Next.js Screening Example

Public Next.js App Router example for Vuplicity hosted screening sessions.

This example shows the minimal integration contract:

1. Create a hosted screening session on the server.
2. Redirect the candidate to `session_url`.
3. Verify signed webhook lifecycle events.
4. Handle completion and monitoring follow-up in your own app.

## Docs

- Developer quickstart: https://developers.vuplicity.com/developers
- Webhook lifecycle guide: https://developers.vuplicity.com/developers/webhook-lifecycle
- Node SDK: https://www.npmjs.com/package/@vuplicitychecks/sdk

## Routes

- `GET /` redirects to `/start-screening`
- `GET /start-screening` renders a sample intake form
- `POST /api/start-screening` creates the hosted session
- `POST /api/vuplicity/webhooks` verifies and accepts webhook deliveries
- `GET /screening/complete` is the hosted-flow return page

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000/start-screening`.

## Environment

Copy `.env.example` to `.env.local`:

```bash
VUPLICITY_API_KEY=your_api_key
VUPLICITY_WEBHOOK_SECRET=your_webhook_secret
VUPLICITY_API_BASE_URL=https://api.vuplicity.com/api/v1
APP_BASE_URL=http://localhost:3000
```

## Notes

- Keep `VUPLICITY_API_KEY` on the server.
- Candidate PII should post to your own backend route, not live in a query string.
- `include_monitoring` is enabled so the monitoring lifecycle is visible in webhooks.
