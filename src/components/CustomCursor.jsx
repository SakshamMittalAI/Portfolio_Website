import { useEffect, useState, useCallback } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)

  const handleMove = useCallback((e) => {
    setPos({ x: e.clientX, y: e.clientY })
  }, [])

  useEffect(() => {
    // Only show on devices with a fine pointer (mouse)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!hasFinePointer) return

    setVisible(true)
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [handleMove])

  if (!visible) return null

  return (
    <div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{
        transform: `translate(${pos.x - 8}px, ${pos.y - 8}px)`,
        width: '16px',
        height: '16px',
        borderRadius: '50%',
        background: '#39ff14',
        boxShadow: '0 0 12px rgba(57,255,20,0.6), 0 0 24px rgba(57,255,20,0.3)',
        transition: 'transform 0.08s ease-out',
        mixBlendMode: 'screen',
      }}
    />
  )
}
