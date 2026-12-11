'use client'

import { motion } from 'framer-motion'
import { useReducedMotionSafe } from '@/lib/use-reduced-motion-safe'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Fade and rise on mount. Hover lift stays on the inner .portal-card so it
 * does not fight this transform. Reduced motion snaps to the visible state.
 */
export function Rise({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li'
}) {
  const reduced = useReducedMotionSafe()
  const Comp = as === 'li' ? motion.li : motion.div
  return (
    <Comp
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0 } : { duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}
