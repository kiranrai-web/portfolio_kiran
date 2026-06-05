import { useState, useEffect } from 'react'
import { NAV_ITEMS } from '../data/portfolio'
import { IMAGES } from '../data/images'

export default function NavBar({ scrolled, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNav = (item) => {
    onNavigate(item.toLowerCase())
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '14px 32px' : '20px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: scrolled ? 'rgba(247,244,238,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background 0.4s, padding 0.3s',
        }}
        className="nav-container"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            handleNav('home')
          }}
          style={{ display: 'flex', alignItems: 'center' }}
          aria-label="Home"
        >
          <img
            src={IMAGES.logo}
            alt="A.K. logo"
            className="nav-logo"
            style={{ height: 65, width: 'auto' }}
          />
        </a>

        {/* Desktop nav */}
        <div className="nav-desktop" style={{ display: 'flex', gap: 40 }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => handleNav(item)}
              className="nav-link"
              style={{ background: 'none', border: 'none' }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            padding: 8,
            cursor: 'pointer',
            zIndex: 110,
          }}
        >
          <span
            style={{
              display: 'block',
              width: 26,
              height: 2,
              background: '#1A1A1A',
              transition: 'transform 0.3s, opacity 0.3s',
              transform: menuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none',
            }}
          />
          <span
            style={{
              display: 'block',
              width: 26,
              height: 2,
              background: '#1A1A1A',
              marginTop: 6,
              transition: 'opacity 0.3s',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: 'block',
              width: 26,
              height: 2,
              background: '#1A1A1A',
              marginTop: 6,
              transition: 'transform 0.3s',
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`nav-mobile-overlay ${menuOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(247,244,238,0.98)',
          backdropFilter: 'blur(20px)',
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            onClick={() => handleNav(item)}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(28px, 7vw, 40px)',
              fontWeight: 700,
              color: '#1A1A1A',
              background: 'none',
              border: 'none',
              padding: '8px 16px',
              cursor: 'pointer',
              letterSpacing: '-0.01em',
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  )
}
