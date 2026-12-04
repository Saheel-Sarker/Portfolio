'use client'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Briefcase, ChevronDown, GraduationCap } from 'lucide-react'
import { useRef, useState } from 'react'
import type { PathStop } from '@/app/data'

function Stop({ stop, index }: { stop: PathStop; index: number }) {
  const [open, setOpen] = useState(false)
  const Icon = stop.kind === 'work' ? Briefcase : GraduationCap
  const [first, ...rest] = stop.points
  return (
    <div className="relative pb-14 last:pb-0">
      <motion.span
        className="absolute top-1 -left-[46px] flex h-8 w-8 items-center justify-center rounded-full bg-accent text-on-accent shadow-md ring-4 ring-page sm:-left-[54px]"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -30% 0px' }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      >
        <Icon className="h-4 w-4" />
      </motion.span>
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '0px 0px -25% 0px' }}
        transition={{ duration: 0.5, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
        className="glass rounded-3xl p-5 sm:p-6"
      >
        <p className="text-sm font-medium text-accent-text">{stop.dateRange}</p>
        <h3 className="mt-1 text-xl font-bold tracking-tight">{stop.title}</h3>
        <p className="text-muted">
          {stop.org}
          {stop.location ? ` · ${stop.location}` : ''}
        </p>
        {first && <p className="mt-3 text-body">{first}</p>}
        <AnimatePresence initial={false}>
          {open && rest.length > 0 && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              {rest.map((p) => (
                <li key={p} className="mt-2 flex gap-2 text-body">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{p}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        {stop.stack && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {stop.stack.map((s) => (
              <span key={s} className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-text">
                {s}
              </span>
            ))}
          </div>
        )}
        {rest.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:underline"
          >
            {open ? 'Show less' : `Show ${rest.length} more`}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </motion.div>
    </div>
  )
}

export function PathTimeline({ stops }: { stops: PathStop[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const d = 'M20 0 C 28 60, 12 140, 20 200 S 28 340, 20 400 S 12 540, 20 600 S 28 740, 20 800 S 12 940, 20 1000'

  return (
    <div ref={ref} className="relative pl-12 sm:pl-16">
      <svg
        className="absolute top-0 left-0 h-full w-10"
        viewBox="0 0 40 1000"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d={d} fill="none" stroke="var(--line)" strokeWidth={3} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        <motion.path
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={3}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{ pathLength: reduce ? 1 : progress }}
        />
      </svg>
      {stops.map((s, i) => (
        <Stop key={s.id} stop={s} index={i} />
      ))}
    </div>
  )
}
