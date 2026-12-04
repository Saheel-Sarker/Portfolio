'use client'
import { motion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

/** Fades and lifts its content in once, the first time it scrolls into view. */
export function Reveal({ children, className, zoom = false }: { children: ReactNode; className?: string; zoom?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24, scale: zoom ? 0.96 : 1 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
