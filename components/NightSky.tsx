'use client'
import { motion, useTransform, type MotionValue } from 'motion/react'

// Small seeded random generator, so the server and browser draw the same sky.
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20261203)
const STARS = Array.from({ length: 140 }, () => {
  const twinkles = rand() < 0.45
  return {
    left: rand() * 100,
    top: rand() * 120,
    size: rand() < 0.15 ? 2.5 : rand() < 0.5 ? 1.5 : 1,
    opacity: 0.3 + rand() * 0.6,
    twinkles,
    duration: 2.5 + rand() * 4,
    delay: rand() * 5,
  }
})

type Constellation = {
  name: string
  stars: [number, number][]
  lines: [number, number][]
  bright?: number[]
  warm?: number[]
  className: string
  delay: number
}

// Coordinates are in a 100 x 70 box; shapes are simplified versions of the real ones.
// Scorpius's warm star is Antares.
const CONSTELLATIONS: Constellation[] = [
  {
    name: 'Big Dipper',
    stars: [[6, 30], [22, 24], [36, 28], [50, 36], [56, 56], [78, 58], [82, 38]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
    className: 'top-[20vh] left-[1vw] w-32 sm:w-44',
    delay: 0.3,
  },
  {
    name: 'Leo',
    stars: [[70, 58], [66, 44], [62, 30], [66, 18], [76, 10], [86, 16], [32, 34], [8, 44], [34, 52]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 0], [6, 8]],
    bright: [0, 7],
    className: 'top-[48vh] right-[2vw] w-32 sm:w-48',
    delay: 1.2,
  },
  {
    name: 'Scorpius',
    stars: [
      [84, 4], [92, 14], [88, 26], [78, 16], [70, 24], [63, 31], [57, 39],
      [54, 49], [50, 58], [41, 64], [29, 65], [20, 59], [17, 49], [24, 42],
    ],
    lines: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]],
    bright: [5],
    warm: [5],
    className: 'top-[80vh] left-[1vw] w-32 sm:w-48',
    delay: 2,
  },
]

function ConstellationArt({ c }: { c: Constellation }) {
  return (
    <svg viewBox="0 0 100 70" className={`absolute ${c.className}`} aria-hidden>
      {c.lines.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={c.stars[a][0]}
          y1={c.stars[a][1]}
          x2={c.stars[b][0]}
          y2={c.stars[b][1]}
          stroke="white"
          strokeOpacity={0.28}
          strokeWidth={0.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: c.delay + i * 0.2, ease: "easeInOut" }}
        />
      ))}
      {c.stars.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={c.bright?.includes(i) ? 2.2 : 1.5}
          fill={c.warm?.includes(i) ? '#ffc9a3' : 'white'}
          className="twinkle"
          style={{ animationDelay: `${i * 0.7}s`, animationDuration: '4s' }}
        />
      ))}
    </svg>
  )
}

/** Lit part of a waxing moon. k = fraction lit, 0 (new) to 1 (full). */
function moonPath(k: number) {
  const rx = Math.abs(1 - 2 * k) * 50
  const sweep = k < 0.5 ? 0 : 1
  return `M50 0 A50 50 0 0 1 50 100 A${rx.toFixed(2)} 50 0 0 ${sweep} 50 0 Z`
}

export function NightSky({ progress }: { progress: MotionValue<number> }) {
  const starsY = useTransform(progress, [0, 1], ['0vh', '-18vh'])
  const constY = useTransform(progress, [0, 1], ['0vh', '-30vh'])
  const moonY = useTransform(progress, [0, 1], ['10vh', '58vh'])
  // Thin crescent at the top of the page, full moon by the bottom.
  const lit = useTransform(progress, [0, 0.95], [0.1, 1], { clamp: true })
  const d = useTransform(lit, moonPath)

  return (
    <>
      <motion.div className="absolute inset-x-0 top-0 h-[125vh]" style={{ y: starsY }}>
        {STARS.map((s, i) => (
          <span
            key={i}
            className={`absolute block rounded-full bg-white ${s.twinkles ? 'twinkle' : ''}`}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              opacity: s.twinkles ? undefined : s.opacity,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </motion.div>

      <motion.div className="absolute inset-x-0 top-0 h-[130vh]" style={{ y: constY }}>
        {CONSTELLATIONS.map((c) => (
          <ConstellationArt key={c.name} c={c} />
        ))}
      </motion.div>

      <span className="shooting-star" style={{ top: '14vh', left: '18vw', animationDelay: '3s' }} />
      <span className="shooting-star" style={{ top: '46vh', left: '52vw', animationDelay: '10s', animationDuration: '17s' }} />

      <motion.svg
        viewBox="-10 -10 120 120"
        aria-hidden
        className="absolute right-[-56px] h-32 w-32 lg:right-[-40px] lg:h-44 lg:w-44 xl:right-[3vw]"
        style={{ y: moonY, filter: 'drop-shadow(0 0 18px rgba(247, 231, 196, 0.35))' }}
      >
        <circle cx={50} cy={50} r={50} fill="rgba(255,255,255,0.07)" />
        <motion.path d={d} fill="#f6ead0" />
      </motion.svg>
    </>
  )
}
