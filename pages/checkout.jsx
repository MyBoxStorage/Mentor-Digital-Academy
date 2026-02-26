import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import Link from 'next/link'
import AuroraBackground from '../components/ui/AuroraBackground'

const portfolioSites = [
  { name: 'Bravos Brasil', description: 'E-commerce de Moda Patriótica' },
  { name: 'Elleva Marketing', description: 'Agência de Marketing Premium' },
  { name: 'Cabral & Souza Antiguidades', description: 'Galeria de Arte' },
]

export default function Checkout() {
  const router = useRouter()
  const [plan, setPlan] = useState('dominio')
  const [cardType, setCardType] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cpf: '',
    phone: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    installments: '12',
  })

  useEffect(() => {
    if (router.query.plan) {
      setPlan(router.query.plan)
    }
  }, [router.query])

  const detectCardType = (number) => {
    const clean = number.replace(/\D/g, '')
    if (clean.startsWith('4')) return 'visa'
    if (/^5[1-5]/.test(clean)) return 'mastercard'
    if (/^3[47]/.test(clean)) return 'amex'
    if (/^6(?:011|5)/.test(clean)) return 'discover'
    return null
  }

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 16) value = value.slice(0, 16)
    
    // Format with spaces
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ')
    
    setFormData({ ...formData, cardNumber: formatted })
    setCardType(detectCardType(value))
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const planDetails = {
    fundamentos: { name: 'Fundamentos', price: 297, installment: '27,70' },
    escala: { name: 'Escala', price: 597, installment: '55,70' },
    dominio: { name: 'Domínio', price: 997, originalPrice: 1497, installment: '93,10' },
    mastermind: { name: 'Mastermind', price: 1997, installment: '186,60' },
  }

  const currentPlan = planDetails[plan] || planDetails.dominio

  const CardIcon = () => {
    if (cardType === 'visa') {
      return (
        <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="4" fill="#1A1F71"/>
          <path d="M19.5 32L15 16H19L21.5 26.5L25 16H29L24.5 32H19.5Z" fill="white"/>
          <path d="M32.5 16C31 16 29.5 16.5 28.5 17.5L29.5 20.5C30.5 19.5 31.5 19 33 19C34.5 19 35.5 19.5 35.5 20.5C35.5 21.5 34.5 22 33 22.5C30.5 23.5 29 24.5 29 27C29 29.5 31 32 35 32C37 32 38.5 31.5 39.5 30.5L38.5 27.5C37.5 28.5 36.5 29 35 29C33.5 29 32.5 28.5 32.5 27.5C32.5 26.5 33.5 26 35 25.5C37.5 24.5 39 23.5 39 21C39 18.5 37 16 32.5 16Z" fill="white"/>
        </svg>
      )
    }
    if (cardType === 'mastercard') {
      return (
        <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="4" fill="#F5F5F5"/>
          <circle cx="19" cy="24" r="10" fill="#EB001B"/>
          <circle cx="29" cy="24" r="10" fill="#F79E1B"/>
          <path d="M24 16C21.5 17.5 20 20.5 20 24C20 27.5 21.5 30.5 24 32C26.5 30.5 28 27.5 28 24C28 20.5 26.5 17.5 24 16Z" fill="#FF5F00"/>
        </svg>
      )
    }
    if (cardType === 'amex') {
      return (
        <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="4" fill="#016FD0"/>
          <path d="M10 18H14L16 21L18 18H38V21H34L30 18H26L24 21L22 18H10V18Z" fill="white"/>
          <path d="M10 24H38V27H10V24Z" fill="white"/>
          <path d="M10 30H22L24 27L26 30H30L34 27H38V30H10Z" fill="white"/>
        </svg>
      )
    }
    return (
      <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    )
  }

  return (
    <div className="min-h-screen relative">
      <AuroraBackground intensity={0.2} />
      
      {/* Header */}
      <header className="relative z-10 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-white hover:text-purple-light transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Voltar para o site</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
              Finalize sua inscrição
            </h1>
            <p className="text-text-secondary">
              Traffic Master Pro - Plano {currentPlan.name}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-bg-surface border border-purple-primary/20 rounded-2xl p-6 md:p-8">
                <h2 className="font-display text-xl font-bold text-white mb-6">
                  Dados pessoais
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-text-secondary mb-2">Nome completo</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-text-secondary mb-2">E-mail</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-text-secondary mb-2">CPF</label>
                      <input
                        type="text"
                        name="cpf"
                        value={formData.cpf}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                        placeholder="000.000.000-00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-text-secondary mb-2">Telefone</label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-purple-primary/20">
                    <h2 className="font-display text-xl font-bold text-white mb-6">
                      Dados do cartão
                    </h2>

                    <div>
                      <label className="block text-sm text-text-secondary mb-2">Número do cartão</label>
                      <div className="relative">
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleCardNumberChange}
                          className="w-full px-4 py-3 pr-14 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                          placeholder="0000 0000 0000 0000"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <CardIcon />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm text-text-secondary mb-2">Nome no cartão</label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                        placeholder="Como aparece no cartão"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm text-text-secondary mb-2">Validade</label>
                        <input
                          type="text"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                          placeholder="MM/AA"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-text-secondary mb-2">CVV</label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white placeholder-text-muted focus:border-purple-primary focus:outline-none transition-colors"
                          placeholder="123"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm text-text-secondary mb-2">Parcelas</label>
                      <select
                        name="installments"
                        value={formData.installments}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-bg-base border border-purple-primary/30 rounded-xl text-white focus:border-purple-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                      >
                        {[...Array(12)].map((_, i) => (
                          <option key={i + 1} value={String(i + 1)}>
                            {i + 1}x de R$ {currentPlan.installment} sem juros
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demo Notice Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-6 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-primary to-blue-royal rounded-2xl blur opacity-30" />
                <div className="relative bg-bg-elevated border border-purple-primary/40 rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-purple-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" /></svg>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white mb-2">
                        PÁGINA DE DEMONSTRAÇÃO — PORTFÓLIO GLOBAL LANDING
                      </h3>
                      <p className="text-text-secondary text-sm mb-4">
                        Esta é uma landing page fictícia criada para demonstrar as capacidades da Global Landing. 
                        Nenhuma compra pode ser realizada aqui.
                      </p>
                      <p className="text-text-secondary text-sm mb-4">
                        <svg className="w-5 h-5 text-purple-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>{' '}
                        <strong className="text-white">Quer ver outros projetos do nosso portfólio?</strong>
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {portfolioSites.map((site, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-purple-primary/10 border border-purple-primary/30 rounded-full text-xs text-purple-light"
                          >
                            {site.name}
                          </span>
                        ))}
                      </div>
                      <p className="text-text-secondary text-sm mb-4">
                        Gostou do nível de qualidade? Tenha um site feito sob medida para o seu negócio.
                      </p>
                      <a
                        href="https://globallanding.com.br"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-primary to-blue-royal text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                      >
                        <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>{' '}
                        Quero meu site profissional
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Order Summary Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="bg-bg-surface border border-purple-primary/20 rounded-2xl p-6 md:p-8 sticky top-8">
                <h2 className="font-display text-xl font-bold text-white mb-6">
                  Resumo do pedido
                </h2>

                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-purple-primary/20">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-primary to-blue-royal rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white">Traffic Master Pro</h3>
                    <p className="text-purple-light">Plano {currentPlan.name}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-text-secondary">
                    <span>Preço original</span>
                    {currentPlan.originalPrice ? (
                      <span className="line-through">R$ {currentPlan.originalPrice.toLocaleString('pt-BR')}</span>
                    ) : (
                      <span>R$ {currentPlan.price.toLocaleString('pt-BR')}</span>
                    )}
                  </div>
                  {currentPlan.originalPrice && (
                    <div className="flex justify-between text-text-secondary">
                      <span>Desconto</span>
                      <span className="text-green-400">- R$ {(currentPlan.originalPrice - currentPlan.price).toLocaleString('pt-BR')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold text-white pt-3 border-t border-purple-primary/20">
                    <span>Total</span>
                    <span>R$ {currentPlan.price.toLocaleString('pt-BR')}</span>
                  </div>
                  <p className="text-sm text-text-secondary text-right">
                    ou 12x de R$ {currentPlan.installment} sem juros
                  </p>
                </div>

                <div className="space-y-2 mb-6">
                  <p className="text-sm text-text-secondary">Inclui:</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Acesso completo aos módulos
                    </li>
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Certificado de conclusão
                    </li>
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Bônus exclusivos
                    </li>
                  </ul>
                </div>

                {/* Guarantee Badge */}
                <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-white">Garantia de 7 dias</p>
                    <p className="text-sm text-text-secondary">Risco zero na sua compra</p>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 flex justify-center gap-4">
                  <div className="flex items-center gap-2 text-text-muted">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span className="text-xs">SSL Seguro</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-muted">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-xs">Pagamento Verificado</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
