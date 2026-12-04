'use client'
import { motion } from 'motion/react'
import { Fragment } from 'react'

type Step = { step: string; text: string }

export function ResearchPipeline({ steps }: { steps: Step[] }) {
  return (
    <motion.ol
      className="flex flex-col items-stretch md:flex-row"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -20% 0px' }}
      variants={{ show: { transition: { staggerChildren: 0.25 } } }}
    >
      {steps.map((s, i) => (
        <Fragment key={s.step}>
          <motion.li
            className="glass flex-1 rounded-2xl p-4"
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 22 } },
            }}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-on-accent">
              {i + 1}
            </span>
            <p className="mt-2 font-bold">{s.step}</p>
            <p className="mt-1 text-sm leading-relaxed text-body">{s.text}</p>
          </motion.li>
          {i < steps.length - 1 && (
            <li aria-hidden className="relative mx-auto h-8 w-0.5 bg-accent/25 md:mx-0 md:my-auto md:h-0.5 md:w-8">
              <span className="flow-y absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent md:hidden" />
              <span className="flow-x absolute top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-accent md:block" />
            </li>
          )}
        </Fragment>
      ))}
    </motion.ol>
  )
}
