'use client'
import { MenuIcon, MoonIcon, SunIcon, XIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { name: 'Path', href: '#path' },
  { name: 'Now', href: '#now' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === 'dark'
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent-text"
    >
      {mounted ? isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" /> : <span className="h-5 w-5" />}
    </button>
  )
}

export function Menu() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-20 w-full border-b border-line/60 bg-page/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="group inline-flex items-center gap-2.5" aria-label="Saheel Sarker, back to top">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 text-sm font-extrabold tracking-tight text-white shadow-md shadow-orange-500/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            SS
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="absolute -top-1.5 -right-1.5 h-4 w-4 transition-transform duration-500 group-hover:rotate-180"
            >
              <path d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0Z" fill="#fde68a" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-bold tracking-tight text-fg">Saheel Sarker</span>
            <span className="hidden text-xs text-subtle sm:block">Full-stack developer</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-accent-text"
            >
              {item.name}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-body"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line px-4 pb-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-2.5 text-body hover:bg-accent-soft"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
