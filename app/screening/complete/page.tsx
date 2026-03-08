export default function ScreeningCompletePage() {
  return (
    <main style={{ padding: '4rem 1.5rem' }}>
      <div style={{ maxWidth: '42rem', margin: '0 auto' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.75rem' }}>Complete</p>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Screening flow complete</h1>
        <p style={{ lineHeight: 1.6 }}>
          The hosted Vuplicity flow redirected back to your app. Use webhook events to update internal candidate state
          and to decide what the next in-product step should be.
        </p>
      </div>
    </main>
  );
}
