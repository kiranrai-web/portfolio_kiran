import { useState, useEffect } from 'react'
import emailjs from 'emailjs-com'

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    emailjs.init('pBe_odLYcpyr6QNU3')
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await emailjs.send('service_blmocmr', 'template_hxqe3tg', {
        to_email: 'raikiran2328@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      })
      setFeedback('Message sent successfully!')
      setFormData({ name: '', email: '', message: '' })
      setShowPopup(true)
    } catch (error) {
      setFeedback('Failed to send message. Please try again.')
      console.error('Email error:', error)
      setShowPopup(true)
    } finally {
      setLoading(false)
    }
  }

  const closePopup = () => {
    setShowPopup(false)
    setFeedback('')
  }

  return (
    <>
      <section
        id="contact"
        style={{ padding: '100px 48px', background: 'rgba(26,26,26,0.03)' }}
        className="section-padded"
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 48, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 12,
                  color: '#8B8B8B',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                Bring something to life
              </p>
              <h2
                className="contact-heading"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(32px, 6vw, 72px)',
                  fontWeight: 900,
                  color: '#1A1A1A',
                  letterSpacing: '-0.03em',
                  lineHeight: 0.95,
                  marginBottom: 24,
                }}
              >
                Let's make something together.
              </h2>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 13,
                  color: '#5A5750',
                  lineHeight: 1.8,
                  marginBottom: 28,
                  maxWidth: 720,
                }}
              >
                I help teams turn complex ideas into intuitive digital products. Let's collaborate on a launch-ready experience that feels polished and effortless.
              </p>
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'grid',
                  gap: 16,
                  width: 560,
                  maxWidth: '100%',
                  margin: '0 auto',
                }}
              >
                <input className="contact-input" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
                <input className="contact-input" name="email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} required />
                <textarea className="contact-input" name="message" placeholder="Tell me about your project" rows={4} value={formData.message} onChange={handleChange} required style={{ resize: 'none' }} />
                <div style={{ textAlign: 'center', marginTop: 16 }}>
                  <button type="submit" className="send-btn" disabled={loading} style={{ opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                    <span className="btn-text">{loading ? 'Sending...' : 'Send Message'}</span> <span className="btn-arrow">→</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {showPopup && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: 20,
          }}
        >
          <div
            style={{
              background: 'white',
              padding: 40,
              borderRadius: 12,
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              maxWidth: 500,
              width: '100%',
              textAlign: 'center',
              animation: 'fadeUp 0.3s ease-out',
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>
              {feedback.includes('success') ? '✓' : '✕'}
            </div>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 16,
                color: feedback.includes('success') ? '#4CAF50' : '#E57373',
                marginBottom: 24,
                fontWeight: 500,
              }}
            >
              {feedback}
            </p>
            <button
              onClick={closePopup}
              style={{
                fontFamily: "'DM Mono', monospace",
                padding: '10px 24px',
                background: '#1A1A1A',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.target.style.opacity = '0.8')}
              onMouseLeave={(e) => (e.target.style.opacity = '1')}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
