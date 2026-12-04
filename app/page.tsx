import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import type { ReactNode } from 'react'
import {
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  GITHUB,
  HEADLINE,
  INTRO,
  LINKEDIN,
  LOCATION,
  NAME,
  PHONE,
  PHONE_DISPLAY,
  PROJECTS,
  RESEARCH,
  RESUME,
  SKILLS,
} from './data'

function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      {kicker && (
        <p className="mb-1 text-sm font-medium uppercase tracking-wider text-orange-600 dark:text-amber-400">{kicker}</p>
      )}
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-orange-100/70 px-2.5 py-1 text-xs font-medium text-orange-900 dark:bg-stone-800 dark:text-amber-200">
      {children}
    </span>
  )
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`min-w-0 rounded-2xl border border-orange-100 bg-white/80 p-5 shadow-sm shadow-orange-900/5 dark:border-stone-800 dark:bg-night-soft dark:shadow-none ${className}`}
    >
      {children}
    </div>
  )
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-orange-100 hover:text-orange-700 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-amber-300"
    >
      {children}
    </a>
  )
}

const buttonBase =
  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500'
const buttonPrimary = `${buttonBase} bg-orange-600 text-white hover:bg-orange-700 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300`
const buttonSecondary = `${buttonBase} border border-orange-200 bg-white/70 text-stone-800 hover:border-orange-300 hover:bg-orange-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800`

export default function Home() {
  return (
    <main id="top" className="space-y-24 pb-8">
      {/* Hero */}
      <section className="relative isolate pt-14 sm:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-24 -z-10 h-72 w-72 rounded-full bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200 opacity-70 blur-3xl dark:from-amber-500/20 dark:via-orange-500/15 dark:to-rose-500/10"
        />
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Open to full-stack and AI-focused roles
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Hi, I&apos;m {NAME.split(' ')[0]}.
        </h1>
        <p className="mt-3 text-lg font-medium text-orange-700 dark:text-amber-300">{HEADLINE}</p>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone-700 dark:text-stone-300">
          {INTRO.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400">
          <MapPin className="h-4 w-4" /> {LOCATION} · open to remote or relocation
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={RESUME} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
            <FileText className="h-4 w-4" /> Resume
          </a>
          <a href={`mailto:${EMAIL}`} className={buttonSecondary}>
            <Mail className="h-4 w-4" /> Email me
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </section>

      {/* Now */}
      <Section id="now" kicker="What I'm working on" title="Now">
        <Card className="bg-gradient-to-br from-white to-amber-50/80 dark:from-night-soft dark:to-night-soft">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-lg font-semibold leading-snug">{RESEARCH.title}</h3>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
              {RESEARCH.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{RESEARCH.subtitle}</p>
          <ul className="mt-4 space-y-2 text-stone-700 dark:text-stone-300">
            {RESEARCH.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {RESEARCH.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Card>
      </Section>

      {/* Experience */}
      <Section id="experience" kicker="Where I've worked" title="Experience">
        <div className="space-y-6">
          {EXPERIENCE.map((job) => (
            <Card key={job.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="text-sm text-stone-500 dark:text-stone-400">{job.dateRange}</p>
              </div>
              <p className="text-stone-600 dark:text-stone-400">
                <span className="font-medium text-orange-700 dark:text-amber-300">{job.company}</span> · {job.location}
              </p>
              <ul className="mt-4 space-y-2 text-stone-700 dark:text-stone-300">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" kicker="Things I've built" title="Projects">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <Card key={project.id} className="flex min-w-0 flex-col p-3">
              {project.thumbnail && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.thumbnail}
                  alt={`Screenshot of ${project.name}`}
                  loading="lazy"
                  className="aspect-video w-full rounded-xl border border-orange-100 object-cover object-top dark:border-stone-800"
                />
              )}
              <div className="flex flex-1 flex-col px-2 pt-3 pb-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold">{project.name}</h3>
                  <div className="flex">
                    {project.github && (
                      <IconLink href={project.github} label={`${project.name} on GitHub`}>
                        <Github className="h-4 w-4" />
                      </IconLink>
                    )}
                    {project.youtube && (
                      <IconLink href={project.youtube} label={`${project.name} demo video`}>
                        <Youtube className="h-4 w-4" />
                      </IconLink>
                    )}
                    {project.link && (
                      <IconLink href={project.link} label={`Open ${project.name}`}>
                        <ArrowUpRight className="h-4 w-4" />
                      </IconLink>
                    )}
                  </div>
                </div>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" kicker="What I work with" title="Skills">
        <div className="space-y-4">
          {SKILLS.map((group) => (
            <div key={group.label} className="sm:flex sm:gap-4">
              <p className="mb-2 w-36 shrink-0 pt-1 text-sm font-medium text-stone-500 sm:mb-0 dark:text-stone-400">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" kicker="Where I've studied" title="Education">
        <div className="grid gap-4 sm:grid-cols-2">
          {EDUCATION.map((e) => (
            <Card key={e.degree}>
              <h3 className="font-semibold">{e.degree}</h3>
              <p className="text-orange-700 dark:text-amber-300">{e.institution}</p>
              <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{e.dateRange}</p>
              {e.note && <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{e.note}</p>}
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" kicker="Say hello" title="Contact">
        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-night-soft dark:to-night-soft">
          <p className="text-lg text-stone-700 dark:text-stone-300">
            I&apos;m looking for my next role and I&apos;d love to hear from you, whether it&apos;s about a job, my
            research, or something you saw here. Email is the best way to reach me.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className={buttonPrimary}>
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
            <a href={`tel:${PHONE}`} className={buttonSecondary}>
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </Card>
      </Section>
    </main>
  )
}
