import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import AuroraBackground from '../ui/AuroraBackground'
import SectionHeading from '../ui/SectionHeading'
import CountdownTimer from '../ui/CountdownTimer'

const plans = [
  {
    name: 'Fundamentos',
    price: 297,
    installment: '27,70',
    badge: null,
    featured: false,
    features: [
      { text: 'Acesso a 4 módulos iniciais (Mód. 0 ao 3)', included: true },
      { text: '40+ horas de conteúdo gravado', included: true },
      { text: 'Suporte via comunidade de alunos', included: true },
      { text: 'Certificado de conclusão parcial', included: true },
      { text: 'Acesso a TikTok Ads e canais avançados', included: false },
      { text: 'Mentorias ao vivo mensais', included: false },
      { text: 'Acesso ao grupo VIP de networking', included: false },
    ],
    cta: 'Começar com Fundamentos',
  },
  {
    name: 'Escala',
    price: 597,
    installment: '55,70',
    badge: null,
    featured: false,
    features: [
      { text: 'Acesso a 7 módulos (Mód. 0 ao 6)', included: true },
      { text: '70+ horas de conteúdo gravado', included: true },
      { text: 'Suporte via comunidade de alunos', included: true },
      { text: 'Certificado de conclusão completo', included: true },
      { text: 'Acesso a TikTok Ads e novos canais', included: true },
      { text: '1 mentoria ao vivo por mês', included: true },
      { text: 'Acesso ao grupo VIP de networking', included: false },
    ],
    cta: 'Escolher Plano Escala',
  },
  {
    name: 'Domínio',
    price: 997,
    originalPrice: 1497,
    installment: '93,10',
    badge: 'MAIS POPULAR 🔥',
    featured: true,
    features: [
      { text: 'Acesso completo a todos os 10 módulos', included: true },
      { text: '110+ horas de conteúdo (gravado + ao vivo)', included: true },
      { text: 'Suporte prioritário com tutores', included: true },
      { text: 'Certificado profissional reconhecido', included: true },
      { text: 'Todas as plataformas de anúncios', included: true },
      { text: '2 mentorias ao vivo por mês', included: true },
      { text: 'Grupo VIP de networking e parcerias', included: true },
      { text: 'BÔNUS: Templates de relatórios profissionais (valor: R$ 197)', included: true, isBonus: true },
      { text: 'BÔNUS: Swipe file com 100 copys vencedores (valor: R$ 97)', included: true, isBonus: true },
    ],
    cta: 'Quero o Plano Domínio',
  },
  {
    name: 'Mastermind',
    price: 1997,
    installment: '186,60',
    badge: 'ELITE ⚡',
    featured: false,
    isPremium: true,
    features: [
      { text: 'Tudo do plano Domínio', included: true },
      { text: '4 mentorias ao vivo por mês (grupo reduzido)', included: true },
      { text: '1 sessão de mentoria individual (60 min) com Rafael Viana', included: true },
      { text: 'Acesso antecipado a novos módulos e atualizações', included: true },
      { text: 'Certificado premium com assinatura digital', included: true },
      { text: 'BÔNUS EXCLUSIVO: Auditoria de conta (valor: R$ 500)', included: true, isBonus: true },
      { text: 'BÔNUS EXCLUSIVO: Kit de contratos e propostas (valor: R$ 297)', included: true, isBonus: true },
      { text: 'Acesso vitalício com todas as atualizações', included: true },
    ],
    cta: 'Entrar para o Mastermind',
  },
]

function PricingCard({ plan, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`relative rounded-3xl p-6 md:p-8 h-full flex flex-col ${
        plan.featured
          ? 'bg-bg-elevated border-2 border-purple-primary scale-105 shadow-xl shadow-purple-500/20 z-10'
          : plan.isPremium
          ? 'bg-bg-elevated border-2 border-amber-500/50'
          : 'bg-bg-surface border border-purple-primary/20'
      }`}
    >
      {plan.badge && (
        <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold ${
          plan.isPremium 
            ? 'bg-amber-500 text-black' 
            : 'bg-purple-primary text-white'
        }`}>
          {plan.badge}
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-display text-2xl font-bold text-white mb-2">{plan.name}</h3>
        <div className="flex items-baseline gap-2">
          {plan.originalPrice && (
            <span className="text-lg text-text-muted line-through">
              R$ {plan.originalPrice.toLocaleString('pt-BR')}
            </span>
          )}
          <span className={`font-mono text-4xl font-bold ${plan.isPremium ? 'text-amber-400' : 'text-white'}`}>
            R$ {plan.price.toLocaleString('pt-BR')}
          </span>
        </div>
        <p className="text-sm text-text-secondary mt-1">
          ou 12x de R$ {plan.installment} sem juros
        </p>
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            {feature.included ? (
              <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${feature.isBonus ? 'text-amber-400' : 'text-green-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            <span className={`text-sm ${feature.included ? 'text-text-secondary' : 'text-text-muted'}`}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href={`/checkout?plan=${plan.name.toLowerCase()}`}
        className={`w-full py-4 rounded-xl font-semibold text-center transition-all duration-300 ${
          plan.featured
            ? 'bg-gradient-to-r from-purple-primary to-blue-royal text-white hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105'
            : plan.isPremium
            ? 'bg-amber-500 text-black hover:bg-amber-400 hover:scale-105'
            : 'bg-bg-base border border-purple-primary/40 text-white hover:bg-purple-primary/10 hover:border-purple-primary'
        }`}
      >
        {plan.cta}
      </Link>
    </motion.div>
  )
}

export default function Pricing() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      id="oferta"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Escolha Seu Plano"
          title="Invista no Seu Futuro"
          subtitle="Todas as opções incluem garantia de 7 dias. Comece hoje e transforme sua carreira."
        />

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 mb-12"
        >
          <CountdownTimer label="Oferta com desconto encerra em:" />
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-start">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-text-secondary"
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Pagamento Seguro
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Garantia de 7 Dias
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            12x sem Juros
          </span>
        </motion.div>
      </div>

    </section>
  )
}
