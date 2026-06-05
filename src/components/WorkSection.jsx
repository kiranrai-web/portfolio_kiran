import { PROJECTS, GITHUB_URL } from '../data/portfolio'
import { IMAGES } from '../data/images'

export default function WorkSection({ hoveredProject, setHoveredProject }) {
  const visibleProjects = PROJECTS.slice(0, 4)

  return (
    <section
      id="project"
      style={{
        padding: '120px 48px',
        background: 'rgba(26,26,26,0.03)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 72,
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: "'DM Mono', monospace",
                fontSize: 11,
                color: '#8A8478',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 1,
                  background: '#8A8478',
                  display: 'inline-block',
                }}
              />
              Selected work
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(40px, 6vw, 72px)',
                fontWeight: 700,
                color: '#1A1A1A',
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              My <em style={{ fontStyle: 'italic', fontWeight: 400 }}>projects</em>
            </h2>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 13,
                color: '#6A6460',
                lineHeight: 1.7,
                marginTop: 18,
                maxWidth: 480,
                fontWeight: 300,
              }}
            >
              A curated selection of recent work — from design systems to product interfaces, each one crafted with intention.
            </p>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: '#8A8478',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              paddingBottom: 8,
            }}
          >
            <span>Featured · 04</span>
            <span style={{ width: 1, height: 14, background: 'rgba(26,26,26,0.2)' }} />
            <span>2023 – 2026</span>
          </div>
        </div>

        {/* Project list */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid rgba(26,26,26,0.12)',
          }}
        >
          {visibleProjects.map((project, idx) => {
            const projectUrl =
              project.link && project.link.trim() !== ''
                ? project.link
                : `/projects/${project.id}`
            return (
              <a
                key={project.id}
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-row"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 80px) minmax(0, 1fr) 280px auto',
                  gap: 32,
                  alignItems: 'center',
                  padding: '32px 8px',
                  borderBottom: '1px solid rgba(26,26,26,0.12)',
                  position: 'relative',
                  transition:
                    'padding 0.35s cubic-bezier(0.4,0,0.2,1), background 0.35s ease',
                }}
              >
                {/* Number + index */}
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    color: '#8A8478',
                    letterSpacing: '0.1em',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <span style={{ fontWeight: 500 }}>{project.number}</span>
                  <span
                    style={{
                      width: 24,
                      height: 1,
                      background: 'rgba(26,26,26,0.25)',
                      transition: 'width 0.35s ease, background 0.35s ease',
                    }}
                    className="project-divider"
                  />
                </div>

                {/* Title + description */}
                <div style={{ minWidth: 0 }}>
                  <h3
                    className="project-title"
                    style={{
                      fontSize: 'clamp(26px, 3.4vw, 42px)',
                      margin: 0,
                      marginBottom: 10,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 12.5,
                      color: '#6A6460',
                      lineHeight: 1.65,
                      maxWidth: 520,
                      fontWeight: 300,
                      margin: 0,
                    }}
                  >
                    {project.shortDescription || project.description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 6,
                      marginTop: 14,
                    }}
                  >
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image preview */}
                <div
                  className="project-image-wrap"
                  style={{
                    width: '100%',
                    height: 160,
                    overflow: 'hidden',
                    borderRadius: 14,
                    background: project.color,
                    position: 'relative',
                    boxShadow: '0 8px 24px rgba(26,26,26,0.06)',
                  }}
                >
                  <img
                    src={IMAGES.projects[project.imageKey]}
                    alt={project.title}
                    className="project-image"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1)',
                    }}
                  />
                  <div
                    className="project-image-tint"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: project.color,
                      mixBlendMode: 'multiply',
                      opacity: 0.25,
                      transition: 'opacity 0.4s ease',
                    }}
                  />
                </div>

                {/* Meta + arrow */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: 14,
                    minWidth: 110,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: '#8A8478',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {project.year}
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 10,
                      color: '#A09A90',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {project.category}
                  </span>
                  <span
                    className="project-arrow"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 44,
                      height: 44,
                      borderRadius: 999,
                      border: '1px solid rgba(26,26,26,0.2)',
                      marginTop: 6,
                      transition:
                        'background 0.3s ease, color 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
                    }}
                    aria-hidden="true"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      style={{ transition: 'transform 0.3s ease' }}
                      className="project-arrow-svg"
                    >
                      <path
                        d="M1 13L13 1M13 1H4M13 1V10"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </a>
            )
          })}

          {/* GitHub CTA row — visually distinct, replaces the 5th project */}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="github-cta-row"
            onMouseEnter={() => setHoveredProject('github')}
            onMouseLeave={() => setHoveredProject(null)}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 80px) minmax(0, 1fr) 280px auto',
              gap: 32,
              alignItems: 'center',
              padding: '32px 8px',
              borderBottom: '1px solid rgba(26,26,26,0.12)',
              position: 'relative',
              background:
                'linear-gradient(90deg, rgba(26,26,26,0.04) 0%, rgba(26,26,26,0) 70%)',
              transition:
                'padding 0.35s cubic-bezier(0.4,0,0.2,1), background 0.35s ease',
            }}
          >
            {/* Index arrow */}
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 16,
                color: '#8A8478',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span style={{ fontWeight: 500 }}>↳</span>
              <span
                style={{
                  width: 24,
                  height: 1,
                  background: 'rgba(26,26,26,0.25)',
                  transition: 'width 0.35s ease, background 0.35s ease',
                }}
                className="github-divider"
              />
            </div>

            {/* Title + description */}
            <div style={{ minWidth: 0 }}>
              <h3
                className="github-cta-title"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(26px, 3.4vw, 42px)',
                  fontWeight: 700,
                  margin: 0,
                  marginBottom: 10,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: '#1A1A1A',
                  transition: 'font-style 0.25s ease',
                }}
              >
                See my GitHub for{' '}
                <em style={{ fontStyle: 'italic', fontWeight: 400 }}>more</em>
              </h3>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 12.5,
                  color: '#6A6460',
                  lineHeight: 1.65,
                  maxWidth: 520,
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                Explore the full archive of experiments, side projects, and open source work on my GitHub profile.
              </p>
            </div>

            {/* GitHub icon card */}
            <div
              className="github-icon-wrap"
              style={{
                width: '100%',
                height: 160,
                borderRadius: 14,
                background: '#1A1A1A',
                color: '#F7F4EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(26,26,26,0.10)',
                transition: 'transform 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              <svg
                width="56"
                height="56"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                style={{ transition: 'transform 0.4s ease' }}
                className="github-icon-svg"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 60%)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Meta + arrow */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: 14,
                minWidth: 110,
              }}
            >
              <span
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  color: '#8A8478',
                  letterSpacing: '0.1em',
                }}
              >
                Always
              </span>
              <span
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 10,
                  color: '#A09A90',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Updated
              </span>
              <span
                className="github-arrow"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  border: '1px solid rgba(26,26,26,0.2)',
                  marginTop: 6,
                  transition:
                    'background 0.3s ease, color 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
                }}
                aria-hidden="true"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  style={{ transition: 'transform 0.3s ease' }}
                  className="github-arrow-svg"
                >
                  <path
                    d="M1 13L13 1M13 1H4M13 1V10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
