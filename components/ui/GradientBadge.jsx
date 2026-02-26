import { motion } from 'framer-motion'

export default function GradientBadge({ children, className = '', icon = null }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(29, 78, 216, 0.1) 100%)',
        borderColor: 'rgba(124, 58, 237, 0.3)',
      }}
    >
      {icon && <span className="text-lg">{icon}</span>}
      <span className="text-sm font-medium text-white">{children}</span>
    </motion.div>
  )
}
