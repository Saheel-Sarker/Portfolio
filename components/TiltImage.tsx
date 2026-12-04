'use client'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { MouseEvent } from 'react'

export function TiltImage({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <div style={{ perspective: 900 }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ rotateX, rotateY }}
        whileHover={reduce ? undefined : { scale: 1.02 }}
        className="aspect-[16/10] w-full rounded-2xl object-cover object-top shadow-xl shadow-black/10"
      />
    </div>
  )
}
