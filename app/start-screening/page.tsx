const formStyle = {
  display: 'grid',
  gap: '0.85rem',
  maxWidth: '36rem',
} as const;

const inputStyle = {
  width: '100%',
  border: '1px solid #c8c1b0',
  borderRadius: '0.75rem',
  padding: '0.8rem 0.9rem',
  fontSize: '1rem',
} as const;

export default function StartScreeningPage() {
  return (
    <main style={{ padding: '4rem 1.5rem' }}>
      <div
        style={{
          maxWidth: '54rem',
          margin: '0 auto',
          background: '#fffdf8',
          borderRadius: '1.5rem',
          padding: '2rem',
          boxShadow: '0 24px 80px rgba(16, 32, 22, 0.08)',
        }}
      >
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.75rem' }}>Quickstart</p>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Create a hosted screening session</h1>
        <p style={{ maxWidth: '44rem', lineHeight: 1.6 }}>
          This form posts candidate details to your server. The server creates the hosted screening session with the
          Vuplicity SDK and redirects the candidate into Vuplicity&apos;s consent and intake flow.
        </p>

        <form action="/api/start-screening" method="post" style={{ ...formStyle, marginTop: '2rem' }}>
          <label>
            First name
            <input style={inputStyle} name="first_name" defaultValue="Jane" required />
          </label>
          <label>
            Last name
            <input style={inputStyle} name="last_name" defaultValue="Doe" required />
          </label>
          <label>
            Email
            <input style={inputStyle} name="email" type="email" defaultValue="jane@example.com" required />
          </label>
          <label>
            Position
            <input style={inputStyle} name="position" defaultValue="Operations Analyst" />
          </label>
          <label>
            Package
            <select style={inputStyle} name="package" defaultValue="essential">
              <option value="basic">basic</option>
              <option value="essential">essential</option>
              <option value="complete">complete</option>
            </select>
          </label>
          <label style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
            <input name="include_monitoring" type="checkbox" value="true" defaultChecked />
            Enable monitoring after completion
          </label>
          <button
            type="submit"
            style={{
              width: 'fit-content',
              border: 'none',
              borderRadius: '999px',
              background: '#113c2f',
              color: '#fff',
              padding: '0.9rem 1.2rem',
              fontSize: '1rem',
              cursor: 'pointer',
            }}
          >
            Create hosted screening session
          </button>
        </form>
      </div>
    </main>
  );
}
