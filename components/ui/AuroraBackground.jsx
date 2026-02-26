import { useEffect, useRef } from 'react'

export default function AuroraBackground({ intensity = 1, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    // Aurora blob parameters
    const blobs = [
      { x: 0.15, y: 0.25, radius: 0.65, color: 'rgba(124, 58, 237, 0.55)', speed: 0.0003, phase: 0 },
      { x: 0.75, y: 0.45, radius: 0.6, color: 'rgba(29, 78, 216, 0.45)', speed: 0.0004, phase: 2 },
      { x: 0.45, y: 0.75, radius: 0.55, color: 'rgba(14, 165, 233, 0.35)', speed: 0.0005, phase: 4 },
      { x: 0.85, y: 0.15, radius: 0.45, color: 'rgba(124, 58, 237, 0.3)', speed: 0.0002, phase: 1 },
    ]

    const animate = () => {
      time += 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create gradient background
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw aurora blobs
      blobs.forEach((blob) => {
        const centerX = canvas.width * (blob.x + Math.sin(time * blob.speed + blob.phase) * 0.1)
        const centerY = canvas.height * (blob.y + Math.cos(time * blob.speed * 0.7 + blob.phase) * 0.1)
        const radius = Math.min(canvas.width, canvas.height) * blob.radius

        const blobGradient = ctx.createRadialGradient(
          centerX, centerY, 0,
          centerX, centerY, radius
        )
        blobGradient.addColorStop(0, blob.color)
        blobGradient.addColorStop(1, 'rgba(0, 0, 0, 0)')

        ctx.fillStyle = blobGradient
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ opacity: intensity }}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ filter: 'blur(80px)' }}
      />
      <div className="noise-overlay" />
    </div>
  )
}
