import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import VanillaTilt from 'vanilla-tilt'
import SectionHeading from '../ui/SectionHeading'

const leadInstructor = {
  name: 'Rafael Viana',
  title: 'Fundador & Head de Estratégia',
  description: 'Com mais de 12 anos no mercado digital e mais de R$80M em verba de clientes gerenciada, Rafael é reconhecido como um dos maiores especialistas em tráfego pago do Brasil. Já palestrou em eventos como RD Summit e Social Media Week, e seus métodos são ensinados para equipes de marketing das maiores marcas do país.',
  credentials: ['12+ Anos de Mercado', 'R$80M+ Gerenciados', 'Palestrante Nacional'],
  image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
}

const instructors = [
  {
    name: 'Marina Ferreira',
    title: 'Especialista em Meta Ads',
    description: 'Referência em campanhas de performance para e-commerce, com foco em ROAS e escalonamento de verba.',
    credentials: ['Meta Blueprint Certified', 'R$20M+ em campanhas'],
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
  },
  {
    name: 'Lucas Andrade',
    title: 'Head de Google Ads & SEA',
    description: 'Especialista em Search, Display e Performance Max. Gerencia contas de clientes nacionais e internacionais.',
    credentials: ['Google Partner Premier', '10+ Anos de Mercado'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
  },
  {
    name: 'Camila Torres',
    title: 'Mentora de Copywriting & Criativos',
    description: 'Copywriter especializada em anúncios de alta conversão. Responsável pelo módulo de criativos que multiplicam o CTR.',
    credentials: ['500+ Campanhas Criadas', 'Ex-WPP Group'],
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
  },
  {
    name: 'Diego Monteiro',
    title: 'Especialista em TikTok Ads & Novos Canais',
    description: 'Pioneiro em TikTok Ads no Brasil, com estratégias de conteúdo pago que viralizaram para marcas nacionais.',
    credentials: ['TikTok Ads Expert', 'Criador de Conteúdo 500k+'],
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
  },
  {
    name: 'Isabela Ramos',
    title: 'Analista de Dados & BI para Tráfego',
    description: 'Transforma dados de campanhas em decisões inteligentes. Ensina análise de métricas, dashboards e otimização baseada em dados.',
    credentials: ['Meta-Analytics Certified', 'Ex-Nubank'],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300',
  },
  {
    name: 'Bruno Castelo',
    title: 'Especialista em Funis de Vendas & CRO',
    description: 'Especialista em construção de funis de alta conversão integrados com campanhas de tráfego pago.',
    credentials: ['CRO Specialist', '200+ Funis Implementados'],
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300',
  },
  {
    name: 'Ana Luz',
    title: 'Mentora de Mindset & Empreendedorismo Digital',
    description: 'Guia os alunos na transição de carreira e na construção de uma mentalidade empreendedora para o mercado digital.',
    credentials: ['Coach Certificada ICF', '3.000+ Mentorias Realizadas'],
    image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300',
  },
]

function InstructorCard({ instructor, index, featured = false }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.2,
      })
    }

    return () => {
      if (cardRef.current && cardRef.current.vanillaTilt) {
        cardRef.current.vanillaTilt.destroy()
      }
    }
  }, [])

  if (featured) {
    return (
      <div
        ref={cardRef}
        className="relative bg-bg-elevated border border-purple-primary/30 rounded-3xl overflow-hidden hover:border-purple-primary/60 transition-all duration-500"
        style={{ boxShadow: '0 0 60px rgba(124,58,237,0.15)' }}
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-primary/10 via-transparent to-blue-royal/10 pointer-events-none" />

        <div className="grid lg:grid-cols-2">
          {/* Image column */}
          <div className="relative h-64 lg:h-full min-h-[320px]">
            <img
              src={instructor.image}
              alt={instructor.name}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-bg-elevated hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-elevated via-transparent to-transparent lg:hidden" />
          </div>

          {/* Content column */}
          <div className="relative p-6 lg:p-8 flex flex-col justify-center">
            {/* Featured badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-primary/20 border border-purple-primary/40 rounded-full text-xs text-purple-light font-semibold uppercase tracking-widest mb-6 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-light animate-pulse" />
              Fundador & Head de Estratégia
            </div>

            <h3 className="font-display text-4xl lg:text-5xl font-bold text-white mb-2">
              {instructor.name}
            </h3>

            <p className="text-text-secondary leading-relaxed mb-8 text-base">
              {instructor.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {instructor.credentials.map((cred, i) => (
                <span
                  key={i}
                  className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 font-medium"
                >
                  {cred}
                </span>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div>
                <div className="font-mono text-2xl font-bold text-white">12+</div>
                <div className="text-xs text-text-muted mt-1">Anos de Mercado</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-white">R$80M</div>
                <div className="text-xs text-text-muted mt-1">Em Verba Gerenciada</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-white">50+</div>
                <div className="text-xs text-text-muted mt-1">Eventos como Palestrante</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={cardRef}
      className="relative bg-bg-surface border border-purple-primary/20 rounded-2xl p-5 hover:border-purple-primary/50 hover:bg-bg-elevated transition-all duration-300 group"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.2)' }}
    >
      {/* Top row: avatar + name + title */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-shrink-0">
          <img
            src={instructor.image}
            alt={instructor.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-purple-primary/40 group-hover:border-purple-primary/80 transition-all"
          />
          <div className="absolute inset-0 rounded-full bg-purple-primary/10 group-hover:bg-transparent transition-all" />
        </div>
        <div className="min-w-0">
          <h4 className="font-display text-lg font-bold text-white leading-tight">
            {instructor.name}
          </h4>
          <p className="text-purple-light text-xs font-medium mt-0.5 leading-tight">
            {instructor.title}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
        {instructor.description}
      </p>

      {/* Credentials */}
      <div className="flex flex-wrap gap-1.5">
        {instructor.credentials.map((cred, i) => (
          <span
            key={i}
            className="px-2.5 py-1 bg-purple-primary/10 border border-purple-primary/20 rounded-full text-xs text-purple-light font-medium"
          >
            {cred}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Instructors() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      id="instrutores"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Nosso Time de Especialistas"
          title="Aprenda com Quem Realmente Faz Acontecer"
          subtitle="Nossos instrutores são profissionais ativos no mercado, gerenciando milhões em verba publicitária todos os meses."
        />

        {/* Lead Instructor */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <InstructorCard instructor={leadInstructor} featured />
        </motion.div>

        {/* Supporting Instructors Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 [&>*:last-child:nth-child(3n+1)]:col-start-2"
        >
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.08 }}
              className="h-full"
            >
              <InstructorCard instructor={instructor} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}
