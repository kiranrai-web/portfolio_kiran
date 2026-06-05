import { useState } from 'react'
import { TESTIMONIALS } from '../data/portfolio'
import { IMAGES } from '../data/images'

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState('next')

  const showPrevious = () => {
    setDirection('prev')
    setActiveIndex((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const showNext = () => {
    setDirection('next')
    setActiveIndex((current) => (current + 1) % TESTIMONIALS.length)
  }

  const goToIndex = (targetIndex) => {
    if (targetIndex === activeIndex) return
    setDirection(targetIndex > activeIndex ? 'next' : 'prev')
    setActiveIndex(targetIndex)
  }

  const activeTestimonial = TESTIMONIALS[activeIndex]

  return (
    <section id="testimonials" style={{ padding: '100px 48px', background: 'linear-gradient(180deg, rgba(247,244,238,0.6), rgba(247,244,238,0.35))' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 56, textAlign: 'center' }}>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: '#8A8478',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            Testimonials
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 700,
              color: '#1A1A1A',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
            }}
          >
            What people say about working together
          </h2>
        </div>

        <div className="testimonials-slider">
          <button className="testimonial-nav-button" type="button" onClick={showPrevious} aria-label="Previous review">
            ‹
          </button>

          <a href="#contact" key={activeIndex} className={`testimonial-card testimonial-slide-${direction}`}>
            <div className="testimonial-quote-mark">“</div>
            <p className="testimonial-quote">{activeTestimonial.quote}</p>
            <div className="testimonial-author">
              <img
                className="testimonial-avatar-img"
                src={IMAGES.testimonials[activeTestimonial.imageKey]}
                alt={`Photo of ${activeTestimonial.name}`}
              />
              <div>
                <p className="testimonial-name">{activeTestimonial.name}</p>
                <p className="testimonial-role">{activeTestimonial.role}</p>
              </div>
            </div>
          </a>

          <button className="testimonial-nav-button" type="button" onClick={showNext} aria-label="Next review">
            ›
          </button>
        </div>

        <div className="testimonial-dots">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`testimonial-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => goToIndex(index)}
              aria-label={`Show review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
