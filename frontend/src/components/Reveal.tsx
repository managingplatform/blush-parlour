import { useRef, useState, type CSSProperties, type FocusEvent, type HTMLAttributes } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number
  cardMotion?: boolean
}

function Reveal({ children, cardMotion = false, className = '', delay = 0, onFocusCapture, style, ...props }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(false)
  const isInView = useInView(elementRef, { amount: 0.12, once: true })
  const motionPreference = useReducedMotion()
  const prefersReducedMotion = motionPreference ?? (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const observerSupported = typeof IntersectionObserver !== 'undefined'
  const revealed = prefersReducedMotion || !observerSupported || isInView || focused
  const duration = prefersReducedMotion ? 0 : 0.6
  const transitionEase = [0.22, 1, 0.36, 1] as const

  const revealStyle = {
    ...style,
  } as CSSProperties

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={className}
      initial={revealed ? false : { opacity: 0, y: 16 }}
      onFocusCapture={(event: FocusEvent<HTMLDivElement>) => {
        setFocused(true)
        onFocusCapture?.(event)
      }}
      ref={elementRef}
      style={revealStyle}
      transition={{ duration, delay: Math.max(0, Math.min(delay, 240)) / 1000, ease: transitionEase }}
      whileHover={cardMotion && !prefersReducedMotion ? { y: -3, scale: 1.005 } : undefined}
      whileTap={cardMotion && !prefersReducedMotion ? { scale: 0.99 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
