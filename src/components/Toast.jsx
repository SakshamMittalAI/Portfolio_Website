import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Toast({ message, onClose }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(onClose, 300)
    }, 2500)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-[100] glass-card px-5 py-3 flex items-center gap-3"
          style={{ border: '1px solid rgba(57,255,20,0.3)' }}
        >
          <span className="text-sm text-text-primary">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
