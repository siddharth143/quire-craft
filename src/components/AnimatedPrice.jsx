import { animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function AnimatedPrice({ value, className = '' }) {
  const [display, setDisplay] = useState(Math.round(value))
  const prev = useRef(value)

  useEffect(() => {
    const from = prev.current
    prev.current = value
    const controls = animate(from, value, {
      duration: 0.45,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [value])

  return <span className={className}>₹{display.toLocaleString('en-IN')}</span>
}
