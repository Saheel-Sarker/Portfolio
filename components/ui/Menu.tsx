'use client'
import { AnimatePresence, motion } from 'motion/react'
import { MenuIcon, MoonIcon, SunIcon, XIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useRef, useState } from 'react'

const NAV_ITEMS = [
  { name: 'Path', id: 'path' },
  { name: 'Now', id: 'now' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
]

/**
 * Which section is in the middle band of the screen. At the very bottom of the
 * page the last section wins, since it can be too short to reach the middle.
 * Clicking a link highlights it right away and holds it while the page scrolls there.
 */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  const lockUntil = useRef(0)
  const atBottom = useRef(false)

  useEffect(() => {
    const last = NAV_ITEMS[NAV_ITEMS.length - 1].id
    const obs = new IntersectionObserver(
      (entries) => {
        if (atBottom.current || Date.now() < lockUntil.current) return
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    const onScroll = () => {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
      if (Date.now() < lockUntil.current) return
      if (bottom) {
        atBottom.current = true
        setActive(last)
        return
      }
      if (atBottom.current) {
        atBottom.current = false
        // Let the observer take over again from the section in the middle band.
        const mid = window.innerHeight / 2
        const current = NAV_ITEMS.map(({ id }) => document.getElementById(id)).find((el) => {
          const r = el?.getBoundingClientRect()
          return r && r.top <= mid && r.bottom >= mid
        })
        if (current) setActive(current.id)
      }
      if (window.scrollY < window.innerHeight * 0.5) setActive(null)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const select = (id: string) => {
    lockUntil.current = Date.now() + 1000
    setActive(id)
  }
  return [active, select] as const
}

function useScrolledPast(fraction: number) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * fraction)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [fraction])
  return past
}

function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  useEffect(() => setMounted(true), [])
  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to sunrise theme' : 'Switch to night theme'}
      className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-fg transition-colors hover:bg-accent-soft hover:text-accent-text"
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted && (
          <motion.span
            key={isDark ? 'moon' : 'sun'}
            initial={{ y: 18, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -18, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex"
          >
            {isDark ? <MoonIcon className="h-[18px] w-[18px]" /> : <SunIcon className="h-[18px] w-[18px]" />}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

export function Menu() {
  const [open, setOpen] = useState(false)
  const [active, select] = useActiveSection()
  const showName = useScrolledPast(0.6)

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-30 flex justify-center px-3 sm:top-5">
      <nav className="pointer-events-auto relative">
        <div className="glass flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-2">
          <AnimatePresence initial={false}>
            {showName && (
              <motion.a
                href="#top"
                key="name"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden whitespace-nowrap"
                aria-label="Back to top"
              >
                <span className="block px-3 font-bold tracking-tight text-fg">
                  Saheel<span className="text-accent">.</span>
                </span>
              </motion.a>
            )}
          </AnimatePresence>

          {showName && <span aria-hidden className="mx-1 hidden h-5 w-px bg-line md:block" />}

          <ul className="hidden items-center md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    onClick={() => select(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-on-accent' : 'text-body hover:text-accent-text'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              )
            })}
          </ul>

          {!showName && <span className="px-3 text-sm font-medium text-body md:hidden">Menu</span>}

          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-fg hover:bg-accent-soft md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="glass absolute top-full right-0 mt-2 w-48 origin-top-right rounded-3xl p-2 md:hidden"
              style={{ background: 'color-mix(in srgb, var(--page) 94%, transparent)' }}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => {
                      select(item.id)
                      setOpen(false)
                    }}
                    className={`block rounded-2xl px-4 py-2.5 font-medium ${
                      active === item.id ? 'bg-accent text-on-accent' : 'text-fg hover:bg-accent-soft'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </div>
  )
}
