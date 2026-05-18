'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check, ChevronRight, Clock, Home, Users, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { CtaSection } from '@/components/sections/cta-section'
import type { Destination } from '@/lib/destinations'

const ease = [0.22, 1, 0.36, 1] as const

interface Props {
  destination: Destination
  related: Destination[]
}

export function DestinationDetail({ destination: d, related }: Props) {
  return (
    <>
      {/* Hero plein écran avec nom script overlay (style site original) */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <Image
            src={d.heroImage}
            alt={d.name}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Fil d'Ariane" className="pt-24 sm:pt-28">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/70">
              <li className="flex items-center gap-1.5">
                <Link
                  href="/"
                  className="flex items-center gap-1 transition-colors hover:text-white"
                >
                  <Home className="size-3" aria-hidden />
                  <span>Accueil</span>
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="size-3 text-white/40" aria-hidden />
                <Link href="/services" className="transition-colors hover:text-white">
                  Séjours en petit groupe
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="size-3 text-white/40" aria-hidden />
                <span aria-current="page" className="font-medium text-white/90">
                  {d.name}
                </span>
              </li>
            </ol>
          </nav>

          {/* Titre script */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="py-20 text-center sm:py-28 lg:py-36"
          >
            <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-[oklch(0.85_0.08_85)]">
              {d.group}
            </p>
            <h1 className="mt-4 font-serif text-6xl leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-7xl lg:text-[9rem]">
              {d.name}
            </h1>
            {d.subtitle ? (
              <p className="mt-2 font-display text-base font-medium uppercase tracking-[0.25em] text-white/90 sm:text-lg">
                {d.subtitle}
              </p>
            ) : null}

            {/* Méta */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/90 sm:gap-x-8">
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" aria-hidden /> {d.duration}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-white/40 sm:inline" aria-hidden />
              <span className="inline-flex items-center gap-2">
                <Users className="size-4" aria-hidden /> {d.groupComposition}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bandeau prix sticky-like */}
      <section className="border-y border-border/60 bg-[oklch(0.97_0.012_85)] dark:bg-[oklch(0.16_0.015_85)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {d.priceFrom}
            </div>
            {d.priceNote ? (
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{d.priceNote}</p>
            ) : null}
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:bg-foreground/90 active:translate-y-px"
          >
            Réserver ce séjour
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Activités + Inclus / Non inclus */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Activités */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease }}
            >
              <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Au programme
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-4xl">
                Activités principales
              </h2>

              <ul className="mt-8 space-y-3">
                {d.activities.map((act) => (
                  <li
                    key={act}
                    className="flex items-start gap-3 rounded-xl bg-card px-4 py-3 ring-1 ring-border/60"
                  >
                    <span
                      className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary"
                      aria-hidden
                    >
                      <Check className="size-3.5" />
                    </span>
                    <span className="text-sm text-foreground/90 sm:text-base">{act}</span>
                  </li>
                ))}
              </ul>

              {d.itineraries && d.itineraries.length > 0 ? (
                <div className="mt-8 rounded-2xl bg-primary/5 p-5 ring-1 ring-primary/20 sm:p-6">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                    Itinéraires proposés
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-foreground/90">
                    {d.itineraries.map((it, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-display font-bold text-primary">{i + 1}.</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </motion.div>

            {/* Inclus / Non inclus */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
            >
              <div className="rounded-2xl bg-card p-6 ring-1 ring-border/60 sm:p-8">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  Inclus dans le séjour
                </p>
                <ul className="mt-5 space-y-3">
                  {d.included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground/90 sm:text-base">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-border/60 bg-muted/30 p-6 sm:p-8">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Non inclus
                </p>
                <ul className="mt-4 space-y-2">
                  {d.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <X className="mt-0.5 size-4 shrink-0" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Notes finales */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {d.financialAidNote ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease }}
                className="rounded-2xl bg-gradient-to-br from-primary/12 to-primary/5 p-6 ring-1 ring-primary/20 sm:p-8"
              >
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                  💡 Aides financières
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                  {d.financialAidNote}
                </p>
              </motion.div>
            ) : null}

            {d.importantNote ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.08, ease }}
                className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8"
              >
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  À savoir
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {d.importantNote}
                </p>
              </motion.div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Suggestions, autres destinations du même groupe */}
      {related.length > 0 ? (
        <section className="border-t border-border/60 bg-[oklch(0.97_0.012_85)] dark:bg-[oklch(0.16_0.015_85)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Pour aller plus loin
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-4xl">
              Autres destinations {d.group}
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {related.map((r) => (
                <Link key={r.slug} href={`/destinations/${r.slug}`} className="group flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)] ring-1 ring-border/60">
                    <Image
                      src={r.cardImage}
                      alt={r.name}
                      fill
                      sizes="(min-width:1024px) 33vw, 50vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/15" aria-hidden />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-serif text-5xl leading-none text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-6xl">
                        {r.name}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-foreground/80">
                    {r.duration} · {r.priceFrom}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaSection />
    </>
  )
}
