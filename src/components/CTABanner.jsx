export default function CTABanner() {
  return (
    <section style={{ padding: '100px 48px' }} className="section-padded">
      <div
        className="cta-card"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '70px 40px',
          borderRadius: 32,
          background: '#1A1A1A',
          color: '#F7F4EE',
        }}
      >
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
            color: '#8B8B8B',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          Bring something to life
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(32px, 4vw, 76px)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.02,
            marginBottom: 24,
          }}
        >
          Ready to build a memorable product?
        </h2>
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 13,
            color: '#C4C0B6',
            lineHeight: 1.8,
            maxWidth: 760,
            marginBottom: 32,
          }}
        >
          I help teams turn complex ideas into intuitive digital products. Let's collaborate on a launch-ready experience that feels polished and effortless.
        </p>
        <a
          href="#contact"
          className="send-btn"
          style={{ background: '#F7F4EE', color: '#1A1A1A' }}
        >
          Start the conversation
        </a>
      </div>
    </section>
  )
}
