import { useEffect, useRef } from 'react'
import '../styles/globals.css'

function GlobalAurora() {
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

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const targetMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }

    const onMouseMove = (e) => {
      targetMouse.x = e.clientX
      targetMouse.y = e.clientY
    }
    window.addEventListener('mousemove', onMouseMove)

    const blobs = [
      { x: 0.1,  y: 0.1,  radius: 0.5,  color: 'rgba(124, 58, 237, 0.2)',  speed: 0.0003,  phase: 0,   influence: 0.3  },
      { x: 0.8,  y: 0.2,  radius: 0.45, color: 'rgba(29,  78, 216, 0.18)', speed: 0.0004,  phase: 2,   influence: 0.25 },
      { x: 0.5,  y: 0.5,  radius: 0.4,  color: 'rgba(124, 58, 237, 0.15)', speed: 0.00025, phase: 5,   influence: 0.35 },
      { x: 0.2,  y: 0.7,  radius: 0.4,  color: 'rgba(14, 165, 233, 0.15)', speed: 0.0005,  phase: 4,   influence: 0.2  },
      { x: 0.85, y: 0.75, radius: 0.38, color: 'rgba(29,  78, 216, 0.18)', speed: 0.0002,  phase: 1,   influence: 0.28 },
      { x: 0.4,  y: 0.2,  radius: 0.35, color: 'rgba(159, 103, 255, 0.15)',speed: 0.00035, phase: 3,   influence: 0.3  },
      { x: 0.7,  y: 0.6,  radius: 0.38, color: 'rgba(124, 58, 237, 0.13)', speed: 0.00045, phase: 6,   influence: 0.25 },
      { x: 0.15, y: 0.45, radius: 0.35, color: 'rgba(14, 165, 233, 0.13)', speed: 0.0003,  phase: 2.5, influence: 0.3  },
      { x: 0.6,  y: 0.85, radius: 0.38, color: 'rgba(29,  78, 216, 0.15)', speed: 0.00038, phase: 1.5, influence: 0.28 },
    ]

    const animate = () => {
      time += 1
      mouse.x += (targetMouse.x - mouse.x) * 0.06
      mouse.y += (targetMouse.y - mouse.y) * 0.06
      const mouseInfluenceX = (mouse.x / canvas.width) - 0.5
      const mouseInfluenceY = (mouse.y / canvas.height) - 0.5
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      blobs.forEach((blob) => {
        const centerX = canvas.width  * (blob.x + Math.sin(time * blob.speed + blob.phase) * 0.12 + mouseInfluenceX * blob.influence)
        const centerY = canvas.height * (blob.y + Math.cos(time * blob.speed * 0.7 + blob.phase) * 0.12 + mouseInfluenceY * blob.influence)
        const radius = Math.min(canvas.width, canvas.height) * blob.radius

        const gradient = ctx.createRadialGradient(
          centerX, centerY, 0,
          centerX, centerY, radius
        )
        gradient.addColorStop(0, blob.color)
        gradient.addColorStop(1, 'rgba(0,0,0,0)')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        filter: 'blur(100px)',
        pointerEvents: 'none',
      }}
    />
  )
}

function GrainOverlay() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = 256
    canvas.height = 256
    let animationId

    const renderGrain = () => {
      const imageData = ctx.createImageData(256, 256)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255
        data[i] = value
        data[i + 1] = value
        data[i + 2] = value
        data[i + 3] = 255
      }
      ctx.putImageData(imageData, 0, 0)
      animationId = requestAnimationFrame(renderGrain)
    }

    renderGrain()
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 9998,
        pointerEvents: 'none',
        opacity: 0.08,
        mixBlendMode: 'soft-light',
        imageRendering: 'pixelated',
      }}
    />
  )
}

export default function App({ Component, pageProps }) {
  return (
    <div style={{ position: 'relative', background: '#0A0F1E', minHeight: '100vh' }}>
      <GlobalAurora />
      <GrainOverlay />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Component {...pageProps} />
      </div>
    </div>
  )
}
