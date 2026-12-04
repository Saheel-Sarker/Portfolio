import { NAME } from './data'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-6 text-sm text-subtle">
      © {new Date().getFullYear()} {NAME}. Built with Next.js and deployed on Vercel.
    </footer>
  )
}
