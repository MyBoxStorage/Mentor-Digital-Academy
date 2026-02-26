import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const faqs = [
  {
    question: 'Preciso ter experiência prévia com marketing digital?',
    answer: 'Não. O Traffic Master Pro foi desenhado para atender do absoluto iniciante ao profissional que quer se especializar. Temos uma trilha progressiva que começa pelos fundamentos e avança até estratégias avançadas.',
  },
  {
    question: 'Como o curso é entregue e por quanto tempo tenho acesso?',
    answer: 'O conteúdo gravado fica disponível na plataforma por 12 meses no plano Fundamentos e Escala, e por tempo indeterminado nos planos Domínio e Mastermind. As aulas ao vivo são gravadas e disponibilizadas dentro de 24h.',
  },
  {
    question: 'Em quanto tempo posso começar a trabalhar como gestor de tráfego?',
    answer: 'Depende da sua dedicação. Alunos que estudam pelo menos 1h por dia costumam estar prontos para os primeiros clientes entre 45 e 90 dias. Temos casos de alunos que fecharam o primeiro cliente ainda no 1º mês.',
  },
  {
    question: 'As aulas ao vivo são obrigatórias?',
    answer: 'Não. As aulas ao vivo são complementos do conteúdo gravado. Caso não possa participar ao vivo, todas as sessões são gravadas e disponibilizadas na plataforma.',
  },
  {
    question: 'O certificado é reconhecido pelo mercado?',
    answer: 'Sim. O certificado do Traffic Master Pro é amplamente reconhecido por agências e anunciantes. Além disso, você pode listá-lo no LinkedIn como qualificação profissional.',
  },
  {
    question: 'Posso parcelar meu investimento?',
    answer: 'Sim, todos os planos podem ser parcelados em até 12x sem juros no cartão de crédito. Também aceitamos PIX, boleto bancário e transferência.',
  },
  {
    question: 'E se eu não gostar? Posso pedir reembolso?',
    answer: 'Com certeza. Oferecemos garantia incondicional de 7 dias. Basta enviar um e-mail para suporte@mentordigitalacademy.com.br dentro do prazo e seu dinheiro será devolvido integralmente.',
  },
  {
    question: 'Terei suporte durante o curso?',
    answer: 'Sim. Todos os planos incluem acesso à comunidade de alunos com suporte de tutores. Nos planos Domínio e Mastermind o suporte é prioritário, com resposta em até 4 horas úteis.',
  },
]

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <div className={`border-l-2 transition-colors ${isOpen ? 'border-purple-primary' : 'border-purple-primary/20'}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-bg-surface/50 transition-colors"
      >
        <span className="font-display text-lg font-semibold text-white">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <svg className="w-6 h-6 text-purple-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-text-secondary leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState(null)

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Dúvidas Frequentes"
          title="Tire Suas Dúvidas"
          subtitle="Aqui estão as respostas para as perguntas mais comuns sobre o Traffic Master Pro."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
              className="bg-bg-surface border border-purple-primary/20 rounded-xl overflow-hidden"
            >
              <FAQItem
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}
