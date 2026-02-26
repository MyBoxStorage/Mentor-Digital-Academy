import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DemoBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Check if banner was dismissed in this session
    const dismissed = sessionStorage.getItem('demoBannerDismissed')
    if (dismissed) {
      setIsVisible(false)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('demoBannerDismissed', 'true')
    }
  }

  if (!isClient) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-[9999]"
        >
          <div 
            className="relative px-4 py-3 text-white text-sm text-center"
            style={{
              background: 'linear-gradient(90deg, #7C3AED, #1D4ED8, #7C3AED)',
              backgroundSize: '200% 100%',
              animation: 'gradient-shift 8s ease infinite',
            }}
          >
            <div className="flex items-center justify-center gap-2 max-w-7xl mx-auto">
              <svg className="w-4 h-4 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
              <span className="font-medium">
                Esta é uma página de demonstração do portfólio da Global Landing — conteúdo fictício para fins ilustrativos.
              </span>
              <button
                onClick={handleDismiss}
                className="ml-4 p-1 hover:bg-white/20 rounded-full transition-colors"
                aria-label="Fechar banner"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
