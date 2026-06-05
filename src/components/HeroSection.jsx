import { IMAGES } from '../data/images'

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '120px 48px 80px',
      }}
      className="hero-section"
    >
      <div
        style={{
          maxWidth: 1200,
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 60,
          alignItems: 'flex-end',
        }}
        className="hero-grid"
      >
        <div>
          <p className="hero-num animate-in d1" style={{ marginBottom: 24 }}>
            — Designer & developer, based in the wild
          </p>
          <h1
            className="animate-in d2"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(40px, 9vw, 120px)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.03em',
              color: '#1A1A1A',
              marginBottom: 48,
            }}
          >
            Hi, I'm
            <br />
            <span style={{ fontStyle: 'italic', fontWeight: 400, fontSize: '0.9em' }}>Kiran Rai</span>
          </h1>
          <div
            className="animate-in d3"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24,
              marginTop: 32,
            }}
          >
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 13,
                color: '#6A6460',
                maxWidth: 420,
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              I craft digital experiences that balance beauty with function — from pixel-perfect interfaces to robust design systems. Currently open for select freelance projects.
            </p>
            <div
              className="hero-cta-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                flexWrap: 'wrap',
                justifyContent: 'flex-end',
              }}
            >
              <a
                href="/resume.pdf"
                download
                className="send-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px 30px',
                  background: '#1A1A1A',
                  color: '#F7F4EE',
                  borderRadius: 999,
                  textDecoration: 'none',
                }}
              >
                Download CV
              </a>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  color: '#8A8478',
                  letterSpacing: '0.1em',
                  textAlign: 'right',
                }}
              >
                <div>
                  <span className="scroll-arrow">↓</span> Scroll to explore
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="animate-in d4 hero-image-wrap"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
          }}
        >
          <img
            src={IMAGES.hero.illustration}
            alt="Hero illustration"
            className="hero-image"
            style={{
              maxWidth: '80%',
              height: 'auto',
              borderRadius: 12,
              objectFit: 'cover',
            }}
          />
        </div>
      </div>
    </section>
  )
}
