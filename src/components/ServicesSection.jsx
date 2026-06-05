import { SERVICES } from '../data/portfolio'
import { FaReact } from 'react-icons/fa'
import { SiWordpress, SiCanva } from 'react-icons/si'
import { MdDesignServices } from 'react-icons/md'

const ICON_MAP = {
  frontend: FaReact,
  wordpress: SiWordpress,
  webdesign: MdDesignServices,
  canva: SiCanva,
}

export default function ServicesSection() {
  return (
    <section id="services" style={{ padding: '100px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 56, textAlign: 'center' }}>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: '#8A8478',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Services
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontWeight: 700,
              color: '#1A1A1A',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
            }}
          >
            My Focus Areas
          </h2>
        </div>

        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', alignItems: 'stretch' }}>
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.key]
            return (
              <div
                key={service.title}
                style={{
                  border: '1px solid rgba(26,26,26,0.12)',
                  borderRadius: 24,
                  padding: '28px',
                  background: '#ffffff',
                  boxShadow: '0 24px 80px rgba(26,26,26,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                {Icon && <Icon size={36} style={{ color: '#1A1A1A' }} />}
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#1A1A1A',
                    margin: 0,
                    marginTop: 6,
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    color: '#5A5750',
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
