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
  const duration = prefersReducedMotion ? 0 : 0.76
  const transitionEase = [0.22, 1, 0.36, 1] as const
  const hiddenState = cardMotion
    ? { opacity: 0, y: 34, scale: 0.97 }
    : { opacity: 0, y: 26 }
  const visibleState = { opacity: 1, y: 0, scale: 1 }

  const revealStyle = {
    ...style,
  } as CSSProperties

  return (
    <motion.div
      animate={revealed ? visibleState : hiddenState}
      className={className}
      data-revealed={revealed}
      initial={prefersReducedMotion ? false : hiddenState}
      onFocusCapture={(event: FocusEvent<HTMLDivElement>) => {
        setFocused(true)
        onFocusCapture?.(event)
      }}
      ref={elementRef}
      style={revealStyle}
      transition={{ duration, delay: Math.max(0, Math.min(delay, 240)) / 1000, ease: transitionEase }}
      whileHover={cardMotion && !prefersReducedMotion ? { y: -6, scale: 1.015 } : undefined}
      whileTap={cardMotion && !prefersReducedMotion ? { scale: 0.985 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
