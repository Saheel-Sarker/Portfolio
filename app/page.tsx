import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'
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

function Section({
  id,
  title,
  kicker,
  reveal = true,
  children,
}: {
  id: string
  title: string
  kicker?: string
  reveal?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      {kicker && (
        <p className="mb-1 text-sm font-medium uppercase tracking-wider text-accent-text">{kicker}</p>
      )}
      <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {reveal ? <Reveal>{children}</Reveal> : children}
    </section>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-text">
      {children}
    </span>
  )
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-sm shadow-black/5 ${className}`}
    >
      {children}
    </div>
  )
}

const buttonBase =
  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
const buttonPrimary =`${buttonBase} bg-accent text-on-accent hover:bg-accent-hover`
const buttonSecondary =`${buttonBase} border border-line bg-surface text-fg hover:border-accent hover:bg-accent-soft`

export default function Home() {
  return (
    <main id="top" className="space-y-28 pb-8">
      {/* Hero */}
      <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
        <p className="text-2xl font-medium text-accent-text sm:text-3xl">Hi, I&apos;m</p>
        <h1 className="mt-2 text-6xl font-bold leading-[0.95] tracking-tighter sm:text-8xl">
          {NAME.split(' ')[0]}
          <br />
          {NAME.split(' ').slice(1).join(' ')}.
        </h1>
        <p className="mt-6 max-w-2xl text-xl font-medium text-fg sm:text-2xl">{HEADLINE}</p>
        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-body">
          {INTRO.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-subtle">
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
        <Card className="bg-surface-alt">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-lg font-semibold leading-snug">{RESEARCH.title}</h3>
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-text">
              {RESEARCH.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-subtle">{RESEARCH.subtitle}</p>
          <ul className="mt-4 space-y-2 text-body">
            {RESEARCH.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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
                <p className="text-sm text-subtle">{job.dateRange}</p>
              </div>
              <p className="text-muted">
                <span className="font-medium text-accent-text">{job.company}</span> · {job.location}
              </p>
              <ul className="mt-4 space-y-2 text-body">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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
      <Section id="projects" kicker="Things I've built" title="Projects" reveal={false}>
        <div className="space-y-10">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} zoom>
              <Card className="grid gap-6 p-4 sm:p-5 md:grid-cols-5 md:items-center">
                {project.thumbnail && (
                  <div className={`md:col-span-3 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.thumbnail}
                      alt={`Screenshot of ${project.name}`}
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
                    />
                  </div>
                )}
                <div className="min-w-0 md:col-span-2">
                  <p className="text-sm font-medium text-subtle">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight">{project.name}</h3>
                  <p className="mt-3 leading-relaxed text-body">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                        <ArrowUpRight className="h-4 w-4" /> Visit
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                        <Github className="h-4 w-4" /> Code
                      </a>
                    )}
                    {project.youtube && (
                      <a href={project.youtube} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                        <Youtube className="h-4 w-4" /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" kicker="What I work with" title="Skills">
        <div className="space-y-4">
          {SKILLS.map((group) => (
            <div key={group.label} className="sm:flex sm:gap-4">
              <p className="mb-2 w-36 shrink-0 pt-1 text-sm font-medium text-subtle sm:mb-0">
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
              <p className="text-accent-text">{e.institution}</p>
              <p className="mt-1 text-sm text-subtle">{e.dateRange}</p>
              {e.note && <p className="mt-2 text-sm text-muted">{e.note}</p>}
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" kicker="Say hello" title="Contact">
        <Card className="bg-surface-alt">
          <p className="text-lg text-body">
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
