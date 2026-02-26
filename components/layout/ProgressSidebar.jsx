import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const sections = [
  { id: 'hero', label: 'Hero' },
  { id: 'autoridade', label: 'Autoridade' },
  { id: 'instrutores', label: 'Instrutores' },
  { id: 'modulos', label: 'Módulos' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'para-quem', label: 'Para Quem' },
  { id: 'oferta', label: 'Oferta' },
  { id: 'garantia', label: 'Garantia' },
  { id: 'faq', label: 'FAQ' },
  { id: 'cta-final', label: 'CTA Final' },
  { id: 'rodape', label: 'Rodapé' },
]

export default function ProgressSidebar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Only show on desktop
    const checkWidth = () => {
      setIsVisible(window.innerWidth >= 1024)
    }
    checkWidth()
    window.addEventListener('resize', checkWidth)

    // Intersection Observer for tracking sections
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => {
      window.removeEventListener('resize', checkWidth)
      observer.disconnect()
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center">
      {/* Vertical line */}
      <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-primary/30 to-transparent" />
      
      <div className="relative flex flex-col gap-4">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className="group relative flex items-center justify-center"
            aria-label={`Ir para ${label}`}
          >
            {/* Tooltip */}
            <span className="absolute right-full mr-3 px-2 py-1 text-xs font-medium text-white bg-bg-elevated border border-purple-primary/30 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {label}
            </span>
            
            {/* Dot */}
            <motion.div
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                activeSection === id
                  ? 'bg-purple-primary border-purple-primary scale-125'
                  : 'bg-transparent border-white/30 hover:border-white/60'
              }`}
              animate={
                activeSection === id
                  ? {
                      boxShadow: '0 0 12px rgba(124, 58, 237, 0.8)',
                    }
                  : {}
              }
            />
          </button>
        ))}
      </div>
    </div>
  )
}
