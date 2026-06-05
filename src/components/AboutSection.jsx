import { SKILLS } from '../data/portfolio'

const TIMELINE = [
  {
    year: 'Nov, 2025 - Present',
    title: 'Freelencer',
    company: 'Self-employed',
    description: 'Adapted design and development work according to each client’s requirements, brand style, and target audience.',
  },
  {
    year: 'Sep, 2024 - Feb 2025',
    title: 'IoT Trainee internship',
    company: 'IT Children Park',
    description: 'Completed internship as an IoT Trainee, gaining practical experience with basic IoT concepts, sensors, and simple hardware projects.',
  },
  {
    year: 'Jan 2023 - May 2024',
    title: 'WordPress Assistant & Canva Designer',
    company: 'Kyrios IT Solutions',
    description: 'Assisted in WordPress development (prototype websites, content updates, and client projects) and designed social media posts for Kyrios IT Solutions and its using Canva to support branding and engagement.',
  },
]

const SKILL_BARS = [
  { skill: 'HTML5, CSS3, JavaScript', value: 80 },
  { skill: 'React.js', value: 70 },
  { skill: 'Tailwind CSS', value: 65 },
  { skill: 'Canva', value: 90 },
  { skill: 'Figma', value: 45 },
  { skill: 'Wordpress', value: 65 },
  { skill: 'Responsive Design', value: 70 },
  { skill: 'Office Package', value: 65 },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{ padding: '100px 48px', background: 'rgba(26,26,26,0.03)' }}
      className="section-padded"
    >
      <div
        className="about-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'start',
        }}
      >
        <div className="about-card" style={{ background: '#111111', padding: 40, borderRadius: 24 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 4vw, 56px)',
              fontWeight: 700,
              color: '#F7F4EE',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: 32,
            }}
          >
            My Journey
          </h2>
          <div style={{ display: 'grid', gap: 28, position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                left: 5,
                top: 8,
                bottom: 8,
                width: 2,
                background: 'rgba(247,244,238,0.2)',
              }}
            />
            {TIMELINE.map((item) => (
              <div key={item.year} style={{ position: 'relative', paddingLeft: 32 }}>
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 4,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: '#F7F4EE',
                  }}
                />
                <p
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 11,
                    color: '#F7F4EE',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                  }}
                >
                  {item.year}
                </p>
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#F7F4EE',
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    color: '#dcd9d3',
                    lineHeight: 1.8,
                    fontWeight: 300,
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-skills" style={{ paddingTop: 40 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 4vw, 56px)',
              fontWeight: 700,
              color: '#1A1A1A',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: 32,
            }}
          >
            How I work
          </h2>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 12,
              color: '#5A5750',
              lineHeight: 1.75,
              fontWeight: 300,
              marginBottom: 32,
            }}
          >
            Good design lives in the details — and I care about all of them. Whether I'm building out a WordPress site, crafting a frontend component, designing a layout, or putting together visual assets in Canva, I approach each project with the same curiosity and rigour.
          </p>
          <div style={{ display: 'grid', gap: 18 }}>
            {SKILL_BARS.map((item) => (
              <div key={item.skill}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    color: '#8A8478',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    gap: 8,
                  }}
                >
                  <span>{item.skill}</span>
                  <span>{item.value}%</span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: 8,
                    borderRadius: 999,
                    background: 'rgba(26,26,26,0.08)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${item.value}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: '#1A1A1A',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
