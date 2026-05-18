import { SocialLinks } from '@/components/layout/social-links'

interface SocialsBandProps {
  eyebrow?: string
  title?: string
  description?: string
}

/**
 * Bandeau "Suivez-nous" réutilisable : utilisé sur la home et sur la page À propos.
 */
export function SocialsBand({
  eyebrow = 'Sur les réseaux',
  title = 'Suivez nos voyages au quotidien',
  description = 'Photos de séjours, coulisses, témoignages de voyageurs : retrouvez Just Travel sur Instagram, Facebook et LinkedIn.',
}: SocialsBandProps) {
  return (
    <section className="border-b border-border/60 bg-[oklch(0.97_0.012_85)] dark:bg-[oklch(0.16_0.015_85)]">
      <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-5 font-display text-balance text-3xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
        <div className="mt-10 flex justify-center">
          <SocialLinks variant="bar" size="lg" />
        </div>
      </div>
    </section>
  )
}
