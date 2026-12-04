import { NAME } from './data'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-stone-200 py-6 text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
      © {new Date().getFullYear()} {NAME}. Built with Next.js and deployed on Vercel.
    </footer>
  )
}
