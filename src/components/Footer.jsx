import { IMAGES } from '../data/images'
import { FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer
      style={{ padding: '72px 48px 40px', borderTop: '1px solid rgba(26,26,26,0.08)' }}
      className="section-padded footer-section"
    >
      <div
        className="footer-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 32,
          alignItems: 'start',
        }}
      >
        <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, marginBottom: 18, color: '#1A1A1A' }}>
            Contact me
          </h2>
          <div
            style={{
              display: 'grid',
              gap: 14,
              fontFamily: "'DM Mono', monospace",
              fontSize: 13,
              color: '#6A6460',
              lineHeight: 1.8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
              <FaMapMarkerAlt style={{ color: '#1A1A1A', minWidth: 18 }} />
              <span>Kathmandu, Nepal</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
              <FaPhoneAlt style={{ color: '#1A1A1A', minWidth: 18 }} />
              <span>9767988987</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
              <FaWhatsapp style={{ color: '#1A1A1A', minWidth: 18 }} />
              <span>9765973585</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
              <FaEnvelope style={{ color: '#1A1A1A', minWidth: 18 }} />
              <span>raikiran2328@gmail.com</span>
            </div>
          </div>
        </div>

        <div
          className="footer-col"
          style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <img src={IMAGES.logo} alt="logo" className="footer-logo" style={{ height: 120, marginBottom: 18, objectFit: 'contain' }} />
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              color: '#6A6460',
              fontSize: 14,
              marginBottom: 18,
              maxWidth: 320,
            }}
          >
            Eager to collaborate and grow together, and excited for what we can create.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
            <a
              href="https://github.com/kiranrai-web"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#1A1A1A', fontSize: 24, transition: 'opacity 0.2s' }}
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/kiran-rai-762107254"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#1A1A1A', fontSize: 24, transition: 'opacity 0.2s' }}
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, marginBottom: 18, color: '#1A1A1A' }}>
            Let's connect
          </h2>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              color: '#6A6460',
              fontSize: 13,
              lineHeight: 1.7,
              maxWidth: 280,
            }}
          >
            Open to freelance and contract work. Reply times within 24 hours.
          </p>
          <p style={{ fontFamily: "'DM Mono', monospace", color: '#6A6460', fontSize: 13, marginTop: 12 }}>
            Timezone: GMT+5:30
          </p>
        </div>
      </div>
      <div
        style={{
          maxWidth: 1200,
          margin: '24px auto 0',
          borderTop: '1px solid rgba(26,26,26,0.08)',
          paddingTop: 18,
          textAlign: 'center',
        }}
      >
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#8B8B8B', margin: 0 }}>
          © 2025 Kiran Rai. Designed with pixels, powered by caffeine, shipped with love.
        </p>
      </div>
    </footer>
  )
}
