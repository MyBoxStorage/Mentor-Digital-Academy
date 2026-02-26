import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import AuroraBackground from '../ui/AuroraBackground'
import CountdownTimer from '../ui/CountdownTimer'

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const scrollToPricing = () => {
    const element = document.getElementById('oferta')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="cta-final"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <CountdownTimer label="Oferta especial encerra em:" />
          </motion.div>

          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block text-sm font-semibold tracking-wider uppercase mb-4"
            style={{ color: 'var(--purple-light)' }}
          >
            Sua decisão. Seu futuro.
          </motion.span>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6"
          >
            Cada dia que você espera é um dia que seu concorrente avança.
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10"
          >
            Mais de 4.800 pessoas já decidiram. A única diferença entre você e elas é que elas clicaram no botão.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
          >
            <button
              onClick={scrollToPricing}
              className="px-8 py-4 bg-gradient-to-r from-purple-primary to-blue-royal text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Quero me inscrever agora
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button
              onClick={scrollToPricing}
              className="px-8 py-4 bg-transparent border border-purple-primary/40 text-white font-semibold rounded-xl hover:bg-purple-primary/10 hover:border-purple-primary transition-all duration-300"
            >
              Ver todos os planos
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 text-sm"
          >
            <span className="flex items-center gap-2 text-text-secondary">
              <span className="text-lg">🔒</span>
              Pagamento Seguro
            </span>
            <span className="flex items-center gap-2 text-text-secondary">
              <span className="text-lg">✅</span>
              Garantia de 7 Dias
            </span>
            <span className="flex items-center gap-2 text-text-secondary">
              <span className="text-lg">🏆</span>
              +4.800 Alunos
            </span>
            <span className="flex items-center gap-2 text-text-secondary">
              <span className="text-lg">📞</span>
              Suporte Dedicado
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
