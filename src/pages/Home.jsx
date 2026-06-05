import { useState, useEffect } from 'react'
import { PROJECTS } from '../data/portfolio'
import CustomCursor from '../components/CustomCursor'
import NavBar from '../components/NavBar'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import WorkSection from '../components/WorkSection'
import TestimonialsSection from '../components/TestimonialsSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })
  const [cursorVisible, setCursorVisible] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia('(hover: none)').matches
      )
    }
    checkTouch()
    window.addEventListener('resize', checkTouch)

    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', checkTouch)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (isTouchDevice) return
    setCursorPos({ x: e.clientX, y: e.clientY })
    setCursorVisible(true)
  }

  const scrollTo = (id) => {
    const targetId = id === 'home' ? 'hero' : id
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
  }

  const bgColor = hoveredProject
    ? PROJECTS.find((project) => project.id === hoveredProject)?.color
    : '#F7F4EE'

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorVisible(false)}
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        background: bgColor,
        transition: 'background 0.6s cubic-bezier(0.4,0,0.2,1)',
        minHeight: '100vh',
        cursor: isTouchDevice ? 'auto' : 'none',
      }}
    >
      {!isTouchDevice && (
        <CustomCursor
          hoveredProject={hoveredProject}
          cursorPos={cursorPos}
          cursorVisible={cursorVisible}
        />
      )}
      <NavBar scrolled={scrolled} onNavigate={scrollTo} />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorkSection hoveredProject={hoveredProject} setHoveredProject={setHoveredProject} />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
