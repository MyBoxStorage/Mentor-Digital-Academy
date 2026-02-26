import { useState, useEffect } from 'react'

export default function CountdownTimer({ label = "Oferta especial encerra em:" }) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
        }
        if (minutes < 0) {
          minutes = 59
          hours--
        }
        if (hours < 0) {
          hours = 23
          minutes = 59
          seconds = 59
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatNumber = (num) => num.toString().padStart(2, '0')

  const TimeUnit = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="relative bg-bg-surface border border-purple-primary/30 rounded-lg px-3 py-2 md:px-4 md:py-3 min-w-[60px] md:min-w-[80px]">
        <span className="font-mono text-2xl md:text-4xl font-bold text-white">
          {formatNumber(value)}
        </span>
        <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-purple-primary/10 to-transparent pointer-events-none" />
      </div>
      <span className="text-xs text-text-secondary mt-2 uppercase tracking-wider">{label}</span>
    </div>
  )

  const Separator = () => (
    <div className="flex flex-col justify-center pb-6">
      <span className="font-mono text-2xl md:text-4xl font-bold text-purple-primary">:</span>
    </div>
  )

  return (
    <div className="flex flex-col items-center">
      {label && (
        <p className="text-sm md:text-base text-text-secondary mb-4 flex items-center gap-2">
          <svg className="w-4 h-4 text-purple-light flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg> {label}
        </p>
      )}
      <div className="flex items-start gap-2 md:gap-4">
        <TimeUnit value={timeLeft.hours} label="Horas" />
        <Separator />
        <TimeUnit value={timeLeft.minutes} label="Minutos" />
        <Separator />
        <TimeUnit value={timeLeft.seconds} label="Segundos" />
      </div>
    </div>
  )
}
