'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

import { bookingProcessContent } from '@/lib/site-content'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * ProcessSection — Timeline verticale en zigzag (cartes alternant gauche/droite)
 * autour d'une ligne dorée centrale qui se trace progressivement au scroll.
 *
 * Sur mobile : toutes les cartes à droite de la ligne (ligne à gauche).
 */
export function ProcessSection() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const steps = bookingProcessContent.steps

  // Tracé progressif de la ligne en fonction du scroll
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 70%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1])

  return (
    <section
      id="processus"
      className="border-b border-border/60 bg-[oklch(0.985_0.004_264)] dark:bg-[oklch(0.14_0.02_264)]"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            {bookingProcessContent.eyebrow}
          </p>
          <h2 className="mt-5 font-display text-balance text-3xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
            {bookingProcessContent.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {bookingProcessContent.description}
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative mt-16 lg:mt-20">
          {/* Ligne centrale (desktop centrée, mobile à gauche) */}
          <div
            className="pointer-events-none absolute left-6 top-0 h-full w-px bg-border sm:left-8 lg:left-1/2 lg:-translate-x-px"
            aria-hidden
          />
          {/* Ligne dorée qui se trace au scroll */}
          <motion.div
            className="pointer-events-none absolute left-6 top-0 h-full w-px origin-top bg-gradient-to-b from-primary/40 via-primary to-primary/40 sm:left-8 lg:left-1/2 lg:-translate-x-px"
            style={{ scaleY: lineScale }}
            aria-hidden
          />

          {/* Cartes étapes */}
          <ol className="relative space-y-10 sm:space-y-12 lg:space-y-16">
            {steps.map((step, i) => {
              const isRight = i % 2 === 0 // desktop : étape impaire à droite, paire à gauche

              return (
                <motion.li
                  key={step.n}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, ease, delay: 0.05 }}
                  className="relative grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-12"
                >
                  {/* Pastille sur la ligne */}
                  <span
                    className="absolute left-6 top-6 z-10 flex size-4 -translate-x-1/2 items-center justify-center rounded-full bg-primary ring-4 ring-[oklch(0.985_0.004_264)] shadow-[0_0_0_3px_oklch(0.7_0.1_85/0.18)] dark:ring-[oklch(0.14_0.02_264)] sm:left-8 lg:left-1/2"
                    aria-hidden
                  />

                  {/* Côté DESKTOP : carte à droite ou gauche selon parité */}
                  {/* Cellule de gauche */}
                  <div
                    className={`hidden lg:block ${isRight ? '' : 'lg:pr-10'}`}
                  >
                    {!isRight ? (
                      <StepCard step={step} align="right" />
                    ) : null}
                  </div>

                  {/* Cellule de droite */}
                  <div
                    className={`pl-16 sm:pl-20 lg:pl-10 ${isRight ? '' : 'lg:hidden'}`}
                  >
                    <StepCard step={step} align="left" />
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

function StepCard({
  step,
  align,
}: {
  step: { n: string; title: string; desc: string }
  align: 'left' | 'right'
}) {
  return (
    <div
      className={`group rounded-2xl bg-card p-6 ring-1 ring-border/60 shadow-[0_12px_30px_-15px_rgba(0,0,0,0.12)] transition-all hover:-translate-y-0.5 hover:ring-primary/40 hover:shadow-[0_20px_45px_-20px_oklch(0.7_0.1_85/0.35)] sm:p-7 ${
        align === 'right' ? 'lg:text-right' : ''
      }`}
    >
      <div
        className={`flex items-baseline gap-3 ${
          align === 'right' ? 'lg:justify-end' : ''
        }`}
      >
        <span className="font-serif text-4xl leading-none text-primary sm:text-5xl">
          {step.n}
        </span>
        <h3 className="font-display text-base font-bold uppercase tracking-[0.02em] text-foreground sm:text-lg">
          {step.title}
        </h3>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        {step.desc}
      </p>
    </div>
  )
}
