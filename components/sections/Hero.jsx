import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import AuroraBackground from '../ui/AuroraBackground'
import AnimatedCounter from '../ui/AnimatedCounter'
import GradientBadge from '../ui/GradientBadge'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline word animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word')
        gsap.fromTo(
          words,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.4,
            ease: 'power3.out',
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const headlineWords = 'Você Trabalha Muito e o Dinheiro Ainda Não Aparece?'.split(' ')

  const scrollToPricing = () => {
    const element = document.getElementById('oferta')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6"
            >
              <GradientBadge
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
                  </svg>
                }
              >
                A Plataforma #1 em Tráfego Pago do Brasil
              </GradientBadge>
            </motion.div>

            <h1
              ref={headlineRef}
              className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6"
            >
              {headlineWords.map((word, index) => (
                <span key={index} className="word inline-block mr-3">
                  {word}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-lg md:text-xl text-text-secondary mb-8 max-w-xl"
            >
              Descubra o método que já transformou mais de 4.800 profissionais em gestores de tráfego requisitados — mesmo que você nunca tenha rodado um anúncio na vida.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={scrollToPricing}
                className="px-8 py-4 bg-gradient-to-r from-purple-primary to-blue-royal text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Quero Transformar Minha Carreira
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="mt-4 text-sm text-text-muted flex items-center gap-2"
            >
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
              Garantia de 7 dias ou seu dinheiro de volta
            </motion.p>
          </div>

          {/* Right Column - VSL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-purple-primary/40 shadow-2xl shadow-purple-500/20">
              {!showVideo ? (
                <div
                  className="absolute inset-0 cursor-pointer group"
                  onClick={() => setShowVideo(true)}
                >
                  <img
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800"
                    alt="Video thumbnail"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-20 h-20 bg-purple-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/50">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="Video de apresentação"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter target={4800} prefix="+" />
            </div>
            <p className="text-text-secondary">Alunos Formados</p>
          </div>
          <div className="text-center">
            <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter target={120} prefix="R$ " suffix="M+" />
            </div>
            <p className="text-text-secondary">em Verba Gerenciada pelos Alunos</p>
          </div>
          <div className="text-center">
            <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter target={94} suffix="%" />
            </div>
            <p className="text-text-secondary">Taxa de Aprovação no Mercado</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
