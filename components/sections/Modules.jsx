import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import SectionHeading from '../ui/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const modules = [
  {
    number: 0,
    title: 'Fundamentos e Mentalidade do Gestor de Tráfego',
    lessons: 8,
    hours: '~3h',
    isBonus: true,
    topics: [
      'O que é tráfego pago e como funciona o ecossistema de anúncios',
      'Diferença entre tráfego orgânico e pago',
      'Mentalidade de performance e tomada de decisão baseada em dados',
      'Como se posicionar no mercado como gestor profissional',
    ],
  },
  {
    number: 1,
    title: 'Fundamentos do Meta Ads (Facebook & Instagram)',
    lessons: 14,
    hours: '~6h',
    topics: [
      'Criação e configuração do BM e Conta de Anúncios',
      'Pixel, API de Conversões e eventos personalizados',
      'Estrutura de campanha: objetivo, conjunto e anúncio',
      'Segmentação de público: interesses, lookalike e remarketing',
    ],
  },
  {
    number: 2,
    title: 'Meta Ads Avançado: Escala e Performance',
    lessons: 12,
    hours: '~5h',
    topics: [
      'Estratégias de escalonamento vertical e horizontal',
      'CBO vs ABO: quando usar cada estrutura',
      'Leitura e interpretação de métricas avançadas (ROAS, CPM, CTR, CPA)',
      'Testes A/B estruturados para criativos e audiências',
    ],
  },
  {
    number: 3,
    title: 'Google Ads: Search, Display e Performance Max',
    lessons: 16,
    hours: '~7h',
    topics: [
      'Configuração de conta e estrutura de campanhas no Google',
      'Pesquisa e seleção de palavras-chave de alta intenção',
      'Criação de anúncios de texto responsivos (RSA)',
      'Performance Max: automação inteligente e lances por metas',
      'Remarketing dinâmico no Google Display Network',
    ],
  },
  {
    number: 4,
    title: 'TikTok Ads: A Nova Fronteira do Tráfego Pago',
    lessons: 10,
    hours: '~4h',
    topics: [
      'Criação de conta e pixel no TikTok Ads Manager',
      'Formatos de anúncios: TopView, In-Feed, Spark Ads',
      'Estratégias de criativos nativos que convertem',
      'Segmentação de público jovem e comportamental',
    ],
  },
  {
    number: 5,
    title: 'Copywriting e Criativos de Alta Conversão',
    lessons: 14,
    hours: '~6h',
    topics: [
      'Os 5 elementos de um anúncio que para o scroll',
      'Estruturas de copy comprovadas: PAS, AIDA, 4U\'s',
      'Briefing e direção de creativos (vídeo e estático)',
      'Ferramentas de IA para escalar a produção de criativos',
      'Testes de criativos: como encontrar o "winner" mais rápido',
    ],
  },
  {
    number: 6,
    title: 'Funis de Vendas e Integração com Tráfego',
    lessons: 11,
    hours: '~5h',
    topics: [
      'Mapeamento da jornada do cliente (awareness → conversão)',
      'Construção de funis: isca → lead → venda',
      'Landing pages de alta conversão',
      'E-mail marketing integrado com campanhas de retargeting',
      'WhatsApp e automações como canal de conversão',
    ],
  },
  {
    number: 7,
    title: 'Análise de Dados, BI e Otimização',
    lessons: 10,
    hours: '~4.5h',
    topics: [
      'KPIs essenciais para cada tipo de negócio',
      'Google Analytics 4 + Tag Manager: configuração completa',
      'Construção de dashboards no Looker Studio',
      'Como usar dados para tomar decisões de otimização diária',
      'Diagnóstico de campanhas: o que fazer quando não converte',
    ],
  },
  {
    number: 8,
    title: 'Gestão de Clientes e Precificação de Serviços',
    lessons: 9,
    hours: '~4h',
    topics: [
      'Como encontrar e conquistar os primeiros clientes',
      'Proposta comercial e contrato de gestão de tráfego',
      'Modelos de precificação: fee fixo, percentual de verba, performance',
      'Relatórios profissionais que encantam clientes',
      'Como lidar com objeções e reter clientes no longo prazo',
    ],
  },
  {
    number: 9,
    title: 'Projeto Final + Certificação',
    lessons: 6,
    hours: '~3h',
    topics: [
      'Gerenciamento de uma conta real com verba real (simulada)',
      'Apresentação de resultados e defesa de estratégia',
      'Avaliação final e certificado de conclusão reconhecido pelo mercado',
      'Acesso ao grupo exclusivo de alunos certificados',
    ],
  },
]

function ModuleCard({ module, index, isLeft }) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative flex items-center gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'} lg:${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Node */}
      <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-bg-elevated border-2 border-purple-primary flex items-center justify-center z-10 hidden lg:flex">
        <span className="font-mono font-bold text-white">{module.number}</span>
      </div>

      {/* Card */}
      <div className={`w-full lg:w-[calc(50%-24px)] bg-bg-elevated border border-purple-primary/20 rounded-2xl p-6 hover:border-purple-primary/40 transition-all ${module.isBonus ? 'ring-2 ring-purple-primary/30' : ''}`}>
        {module.isBonus && (
          <span className="inline-block px-3 py-1 bg-purple-primary/20 text-purple-light text-xs font-semibold rounded-full mb-3">
            BÔNUS
          </span>
        )}
        <div className="flex items-center gap-3 mb-3">
          <span className="lg:hidden w-8 h-8 rounded-full bg-purple-primary/20 flex items-center justify-center font-mono font-bold text-sm text-white">
            {module.number}
          </span>
          <h3 className="font-display text-xl font-bold text-white">
            Módulo {module.number}: {module.title}
          </h3>
        </div>
        <div className="flex gap-4 mb-4 text-sm text-text-secondary">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {module.lessons} aulas
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {module.hours}
          </span>
        </div>
        <ul className="space-y-2">
          {module.topics.map((topic, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
              <span className="text-purple-primary mt-1">•</span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Modules() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (lineRef.current && isInView) {
      const tween = gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 2,
          ease: 'power2.out',
          transformOrigin: 'top',
        }
      )
      return () => tween.kill()
    }
  }, [isInView])

  return (
    <section
      id="modulos"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Currículo Completo"
          title="Traffic Master Pro"
          subtitle="A Formação Mais Completa em Tráfego Pago do Brasil. 110 aulas | ~47 horas de conteúdo | Híbrido (gravado + aulas ao vivo mensais)"
        />

        {/* Timeline */}
        <div className="mt-16 relative">
          {/* Central Line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-primary via-blue-royal to-purple-primary hidden lg:block"
            style={{ transform: 'translateX(-50%)' }}
          />

          {/* Modules */}
          <div className="space-y-2">
            {modules.map((module, index) => (
              <ModuleCard
                key={module.number}
                module={module}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>

        {/* Total Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-6 md:gap-12 bg-bg-surface border border-purple-primary/20 rounded-2xl px-8 py-6">
            <div>
              <div className="font-mono text-3xl font-bold text-white">110</div>
              <div className="text-sm text-text-secondary">Aulas</div>
            </div>
            <div className="w-px bg-purple-primary/20" />
            <div>
              <div className="font-mono text-3xl font-bold text-white">~47h</div>
              <div className="text-sm text-text-secondary">de Conteúdo</div>
            </div>
            <div className="w-px bg-purple-primary/20" />
            <div>
              <div className="font-mono text-3xl font-bold text-white">10</div>
              <div className="text-sm text-text-secondary">Módulos</div>
            </div>
            <div className="w-px bg-purple-primary/20" />
            <div>
              <div className="font-mono text-3xl font-bold text-purple-light">Certificado</div>
              <div className="text-sm text-text-secondary">Reconhecido</div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  )
}
