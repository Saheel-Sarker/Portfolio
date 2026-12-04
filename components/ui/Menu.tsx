'use client'
import { MenuIcon, MoonIcon, SunIcon, XIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { name: 'Now', href: '#now' },
  { name: 'Experience', href: '#experience' },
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
      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-orange-100 hover:text-orange-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-amber-300"
    >
      {mounted ? isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" /> : <span className="h-5 w-5" />}
    </button>
  )
}

export function Menu() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-20 w-full border-b border-orange-100/80 bg-cream/85 backdrop-blur dark:border-stone-800 dark:bg-night/85">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="font-semibold tracking-tight text-ink dark:text-stone-100">
          Saheel Sarker
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-stone-600 transition-colors hover:bg-orange-100 hover:text-orange-800 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-amber-300"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-700 dark:text-stone-200"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-orange-100 px-4 pb-4 md:hidden dark:border-stone-800">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-2.5 text-stone-700 hover:bg-orange-100 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
