'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { SocialLinks } from '@/components/layout/social-links'
import { ValuesMarquee } from '@/components/sections/values-marquee'
import { Button } from '@/components/ui/button'
import { useContent } from '@/hooks/use-content'
import { heroContent as defaults } from '@/lib/site-content'

const ease = [0.22, 1, 0.36, 1] as const
const INTERVAL = 5000

// Split sur les phrases ('.'): la dernière devient l'accent italique-script,
// les autres deviennent le bloc bold uppercase.
function splitTitle(title: string): { lead: string; accent: string } {
  const sentences = title
    .trim()
    .split('.')
    .map((s) => s.trim())
    .filter(Boolean)
  if (sentences.length >= 2) {
    return {
      lead: sentences.slice(0, -1).join('. ') + '.',
      accent: sentences[sentences.length - 1] + '.',
    }
  }
  const words = title.trim().split(/\s+/)
  if (words.length <= 2) return { lead: '', accent: title }
  return {
    lead: words.slice(0, -1).join(' '),
    accent: words[words.length - 1],
  }
}

export function HeroSection() {
  const { data } = useContent('home', { hero: defaults })
  const hero = data.hero ?? defaults
  const images: string[] = hero.images ?? defaults.images
  const tagline: string | undefined = (hero as { tagline?: string }).tagline
  const [current, setCurrent] = useState(0)
  const { lead, accent } = splitTitle(hero.title)

  useEffect(() => {
    if (images.length <= 1) return
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [images.length])

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      {/* Background : carousel d'images plein écran */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease }}
            className="absolute inset-0"
          >
            <Image
              src={images[current]}
              alt=""
              fill
              sizes="100vw"
              priority={current === 0}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Overlay sombre pour lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <p className="font-display text-[11px] font-semibold tracking-[0.28em] uppercase text-[oklch(0.85_0.08_85)]">
            {hero.eyebrow}
          </p>

          {/* Titre : bloc bold uppercase + accent Carattere script doré */}
          <h1 className="mt-5 font-display text-balance text-white">
            {lead ? (
              <>
                <span className="block text-[clamp(2.25rem,6vw,4.25rem)] font-bold uppercase leading-[1.05] tracking-[-0.01em]">
                  {lead}
                </span>
                <span className="mt-2 block font-serif font-normal leading-[1] text-[oklch(0.82_0.1_85)] text-[clamp(2.75rem,7vw,5.5rem)]">
                  {accent}
                </span>
              </>
            ) : (
              <span className="block text-[clamp(2.25rem,6vw,4.25rem)] font-bold uppercase leading-[1.05]">
                {accent}
              </span>
            )}
          </h1>

          <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
            {hero.description}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {/* CTA primary premium */}
            <Link
              href="/contact"
              className="group/cta relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl px-5 text-sm font-medium text-primary-foreground shadow-[0_8px_24px_-8px_oklch(0.62_0.11_85/0.5)] transition-all hover:shadow-[0_12px_32px_-8px_oklch(0.62_0.11_85/0.6)] active:translate-y-px"
            >
              <span
                className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[oklch(0.58_0.11_80)] dark:from-primary dark:via-primary dark:to-[oklch(0.78_0.1_80)]"
                aria-hidden
              />
              <span
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                aria-hidden
              />
              <span
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
                aria-hidden
              />
              <span className="relative">{hero.button1}</span>
              <ArrowRight
                className="relative size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5"
                aria-hidden
              />
            </Link>

            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-xl border-white/25 bg-white/10 px-5 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
              asChild
            >
              <Link href="/services">{hero.button2}</Link>
            </Button>
          </div>

          {/* Réseaux sociaux */}
          <div className="mt-9">
            <SocialLinks variant="dark" size="sm" label="Suivez-nous" />
          </div>
        </motion.div>

        {/* Indicateurs carousel */}
        {images.length > 1 && (
          <div className="mt-14 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Image ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`h-[2px] rounded-full transition-all duration-500 ${
                  i === current
                    ? 'w-10 bg-[oklch(0.82_0.1_85)]'
                    : 'w-5 bg-white/35 hover:bg-white/55'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Marquee des valeurs (4 piliers) */}
      <div className="relative">
        <ValuesMarquee variant="dark" />
      </div>

      {/* Bandeau doré — tagline brand */}
      {tagline ? (
        <div className="bg-[oklch(0.78_0.1_85)] py-4">
          <p className="text-center font-display text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-white">
            {tagline}
          </p>
        </div>
      ) : null}
    </section>
  )
}
