import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const forYouList = [
  'Você quer entrar no mercado digital mas não sabe por onde começar',
  'Já tentou aprender tráfego sozinho mas se perdeu no meio do caminho',
  'Quer trabalhar como freelancer ou abrir sua própria agência',
  'Tem um negócio e quer parar de depender de agências caras',
  'Busca uma renda extra ou quer trocar seu emprego CLT por liberdade financeira',
  'Quer uma formação séria, prática e reconhecida pelo mercado',
  'Está disposto a se dedicar e aplicar o que aprende',
]

const notForYouList = [
  'Você busca um esquema de enriquecimento rápido sem esforço',
  'Não está disposto a dedicar pelo menos 1h por dia ao aprendizado',
  'Acha que pode pular os fundamentos e ir direto para o avançado',
  'Não tem interesse em servir clientes ou em crescer um negócio real',
  'Prefere continuar na zona de conforto sem sair do que já conhece',
]

export default function ForWho() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      id="para-quem"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Este Curso É Para Você?"
          title="Seja Honesto Consigo Mesmo Antes de Continuar"
        />

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {/* FOR YOU */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(15,22,41,1) 0%, rgba(20,40,30,0.8) 100%)', border: '1px solid rgba(34,197,94,0.25)', boxShadow: '0 0 60px rgba(34,197,94,0.06)' }}
          >
            {/* Header */}
            <div className="px-8 pt-8 pb-6 border-b border-green-500/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)' }}>
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-green-400 text-xs font-semibold uppercase tracking-widest mb-0.5">Perfil ideal</p>
                  <h3 className="font-display text-xl font-bold text-white">Este curso É para você</h3>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="px-8 py-6 space-y-3">
              {forYouList.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'rgba(34,197,94,0.15)' }}>
                    <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)' }} />
          </motion.div>

          {/* NOT FOR YOU */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="relative rounded-3xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(15,22,41,1) 0%, rgba(40,15,15,0.8) 100%)', border: '1px solid rgba(239,68,68,0.2)', boxShadow: '0 0 60px rgba(239,68,68,0.05)' }}
          >
            {/* Header */}
            <div className="px-8 pt-8 pb-6 border-b border-red-500/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}>
                  <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <p className="text-red-400 text-xs font-semibold uppercase tracking-widest mb-0.5">Não recomendado</p>
                  <h3 className="font-display text-xl font-bold text-white">Este curso NÃO é para você</h3>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="px-8 py-6 space-y-3">
              {notForYouList.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'rgba(239,68,68,0.12)' }}>
                    <svg className="w-3 h-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span className="text-text-secondary text-sm leading-relaxed group-hover:text-white/70 transition-colors">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.07) 0%, transparent 70%)' }} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
