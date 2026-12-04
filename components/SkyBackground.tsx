'use client'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

// Sky colours at the top, 35%, 70% and bottom of the page: dawn → golden → rose → dusk.
const LIGHT = {
  top: ['#fff4e8', '#fff1d6', '#ffe9e6', '#f3e9fb'],
  bottom: ['#ffe1cc', '#ffe0a8', '#fdd3dc', '#ddd2f7'],
  sun: ['#ffb37f', '#ffc24f', '#ff9e86', '#f2a6c4'],
  cloud: 'rgba(255,255,255,0.7)',
}
const DARK = {
  top: ['#17132a', '#1b1631', '#1f1733', '#140f26'],
  bottom: ['#2a2040', '#30234a', '#36214a', '#221a3d'],
  sun: ['#f7e7c4', '#f9e3b0', '#f5d6c8', '#e9d6f2'],
  cloud: 'rgba(255,255,255,0.05)',
}
const STOPS = [0, 0.35, 0.7, 1]

// Fixed, seeded star positions so server and client render the same thing.
const STARS = Array.from({ length: 36 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2) % 1
  return { left: `${r(1) * 100}%`, top: `${r(2) * 100}%`, size: 1 + Math.round(r(3) * 2), delay: `${r(4) * 4}s` }
})

function Cloud({ className, color }: { className: string; color: string }) {
  return (
    <svg viewBox="0 0 200 80" className={className} aria-hidden>
      <path
        fill={color}
        d="M30 70c-16 0-26-10-26-22s11-21 24-21c3-15 17-25 33-25 14 0 26 8 31 20 4-2 9-3 14-3 18 0 32 12 33 27 13 1 23 10 23 22 0 1 0 2-1 2H30z"
      />
    </svg>
  )
}

export function SkyBackground() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()
  const reduce = useReducedMotion()
  useEffect(() => setMounted(true), [])

  const { scrollYProgress } = useScroll()
  const still = useMotionValue(0)
  const p = reduce ? still : scrollYProgress

  const pal = mounted && resolvedTheme === 'dark' ? DARK : LIGHT
  const top = useTransform(p, STOPS, pal.top)
  const bottom = useTransform(p, STOPS, pal.bottom)
  const sun = useTransform(p, STOPS, pal.sun)
  const background = useMotionTemplate`linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`

  const sunY = useTransform(p, [0, 1], ['10vh', '58vh'])
  const cloudA = useTransform(p, [0, 1], ['0vh', '-40vh'])
  const cloudB = useTransform(p, [0, 1], ['0vh', '-70vh'])
  const cloudC = useTransform(p, [0, 1], ['0vh', '-25vh'])
  const isDark = pal === DARK

  return (
    <motion.div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ background }}>
      {isDark &&
        STARS.map((s, i) => (
          <span
            key={i}
            className="twinkle absolute rounded-full bg-white"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
          />
        ))}
      <motion.div
        className="absolute right-[-56px] h-28 w-28 rounded-full lg:right-[-40px] lg:h-40 lg:w-40 xl:right-[3vw]"
        style={{ y: sunY, backgroundColor: sun, opacity: isDark ? 0.55 : 0.6 }}
      />
      <motion.div className="absolute top-[18vh] left-[-60px] w-56 sm:w-72" style={{ y: cloudA }}>
        <Cloud className="drift w-full" color={pal.cloud} />
      </motion.div>
      <motion.div className="absolute top-[70vh] right-[-40px] w-64 sm:right-[4vw] sm:w-96" style={{ y: cloudB }}>
        <Cloud className="drift-slow w-full" color={pal.cloud} />
      </motion.div>
      <motion.div className="absolute top-[110vh] left-[10vw] w-40 sm:w-56" style={{ y: cloudC }}>
        <Cloud className="drift w-full" color={pal.cloud} />
      </motion.div>
    </motion.div>
  )
}
