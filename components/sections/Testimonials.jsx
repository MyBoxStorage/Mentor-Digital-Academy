import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay, Navigation } from 'swiper/modules'
import SectionHeading from '../ui/SectionHeading'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const testimonials = [
  {
    name: 'Fernanda Lima',
    role: 'Gestora de Tráfego Freelancer',
    badge: 'Faturou R$12k no 2º Mês',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    text: 'Entrei na Mentor Digital Academy sem saber nada sobre anúncios. Em 60 dias estava faturando como gestora autônoma. O método é tão didático que parece impossível não aprender.',
  },
  {
    name: 'Carlos Eduardo',
    role: 'Dono de E-commerce de Moda',
    badge: 'Triplicou o ROAS em 45 dias',
    image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200',
    text: 'Eu já rodava anúncios, mas de forma aleatória. Depois do módulo de Meta Ads avançado, entendi onde estava errando. Em 45 dias meu ROAS foi de 1.8 para 5.4.',
  },
  {
    name: 'Juliana Mendes',
    role: 'Social Media em Transição de Carreira',
    badge: 'Primeiro Cliente em 3 Semanas',
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=200',
    text: 'Vinha do Instagram orgânico e tinha muito medo do tráfego pago. A Camila Torres (instrutora de copy) mudou completamente minha visão. Fechei meu primeiro cliente antes de terminar o curso.',
  },
  {
    name: 'Ricardo Souza',
    role: 'Gestor de Tráfego para Infoprodutos',
    badge: 'Gerencia R$300k/mês em Verba',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200',
    text: 'Não é exagero dizer que a Mentor Digital Academy é a melhor formação que já fiz na vida. O módulo de análise de dados com a Isabela foi game-changer para minha carreira.',
  },
  {
    name: 'Patrícia Alves',
    role: 'Empreendedora Digital',
    badge: 'Reduziu CAC em 60%',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200',
    text: 'Eu contratava agências que não entregavam resultado. Aprendi a gerenciar meu próprio tráfego e em 3 meses cortei o custo de aquisição pela metade. Valeu cada centavo.',
  },
  {
    name: 'Thiago Costa',
    role: 'Gestor de Tráfego PJ',
    badge: 'R$8k/mês em 4 Meses',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    text: 'Vim do mundo corporativo e queria independência financeira. O módulo de gestão de clientes me ensinou exatamente como precificar e fechar contratos. Hoje tenho 6 clientes fixos.',
  },
  {
    name: 'Bianca Rocha',
    role: 'Agência de Marketing Digital',
    badge: 'Escalou a Agência 4x',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    text: 'Implementei o método do Traffic Master Pro na minha agência inteira. Em 6 meses nosso faturamento quadruplicou. Recomendo para qualquer gestor que quer resultados reais.',
  },
  {
    name: 'Felipe Nunes',
    role: 'Consultor de Marketing B2B',
    badge: 'LinkedIn Ads com 12x de Retorno',
    image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200',
    text: 'Trabalho com B2B e estava perdido em LinkedIn Ads. A formação me deu base sólida para qualquer plataforma. Apliquei no LinkedIn e tive 12x de retorno na primeira campanha.',
  },
]

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-bg-surface border border-purple-primary/20 rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-purple-primary/30"
        />
        <div>
          <h4 className="font-display font-bold text-white">{testimonial.name}</h4>
          <p className="text-sm text-text-secondary">{testimonial.role}</p>
        </div>
      </div>
      
      <span className="inline-block self-start px-3 py-1 bg-purple-primary/10 text-purple-light text-xs font-semibold rounded-full mb-4">
        {testimonial.badge}
      </span>
      
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      
      <p className="text-text-secondary leading-relaxed flex-grow">
        "{testimonial.text}"
      </p>
    </div>
  )
}

export default function Testimonials() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      id="depoimentos"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="O Que Nossos Alunos Dizem"
          title="Mais de 4.800 Histórias de Transformação"
          subtitle="Aqui estão algumas das histórias reais de alunos que transformaram suas carreiras com o Traffic Master Pro."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides={true}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                centeredSlides: true,
              },
              768: {
                slidesPerView: 2,
                centeredSlides: false,
              },
              1024: {
                slidesPerView: 3,
                centeredSlides: false,
              },
            }}
            className="testimonials-swiper pb-16"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index} className="h-auto">
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

    </section>
  )
}
