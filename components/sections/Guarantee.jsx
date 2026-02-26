import { useRef, useId } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Guarantee() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const gradientId = useId()

  return (
    <section
      id="garantia"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(15,22,41,1) 0%, rgba(20,15,40,1) 100%)',
            border: '1px solid rgba(124,58,237,0.3)',
            boxShadow: '0 0 80px rgba(124,58,237,0.1)',
          }}
        >
          {/* Background glows */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.1) 0%, transparent 70%)' }} />

          <div className="relative grid md:grid-cols-2 gap-0 items-center">
            {/* Left — Seal */}
            <div className="flex flex-col items-center justify-center p-10 md:border-r border-purple-primary/20">
              <motion.div
                initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
                animate={isInView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2, type: 'spring', stiffness: 200 }}
                className="relative w-48 h-48"
              >
                {/* Outer rotating ring */}
                <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="94" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2" strokeDasharray="10 5" />
                  <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Middle ring */}
                <div className="absolute inset-3 rounded-full" style={{ border: '1px solid rgba(124,58,237,0.2)' }} />

                {/* Inner seal */}
                <div className="absolute inset-6 rounded-full flex flex-col items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.25) 0%, rgba(29,78,216,0.2) 100%)', border: '1px solid rgba(124,58,237,0.4)' }}>
                  <svg className="w-10 h-10 text-purple-light mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <span className="font-mono text-lg font-bold text-white">7</span>
                  <span className="font-mono text-xs text-purple-light font-semibold tracking-widest">DIAS</span>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-6 text-center text-text-muted text-sm font-medium uppercase tracking-widest"
              >
                Garantia Incondicional
              </motion.p>
            </div>

            {/* Right — Content */}
            <div className="p-10">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-purple-light text-xs font-semibold uppercase tracking-widest mb-3">Risco Zero</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
                  Satisfação Garantida ou Seu Dinheiro de Volta.
                </h2>
                <p className="text-text-secondary leading-relaxed mb-8">
                  Se nos próximos 7 dias após a sua inscrição você não estiver satisfeito com o conteúdo, é só nos enviar um e-mail e devolvemos 100% do seu investimento. Sem burocracia, sem perguntas, sem letras miúdas.
                </p>

                <div className="space-y-3">
                  {[
                    { icon: '✓', label: 'Garantia Incondicional de 7 dias' },
                    { icon: '✓', label: 'Devolução 100% do valor investido' },
                    { icon: '✓', label: 'Sem perguntas ou burocracia' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-green-400 font-bold text-sm" style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.25)' }}>
                        {item.icon}
                      </div>
                      <span className="text-text-secondary text-sm">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
