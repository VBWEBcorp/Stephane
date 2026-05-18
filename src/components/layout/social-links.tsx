import { Facebook, Instagram, Linkedin } from 'lucide-react'

import { cn } from '@/lib/utils'
import { siteConfig } from '@/lib/seo'

type Variant = 'inline' | 'bar' | 'dark'
type Size = 'sm' | 'md' | 'lg'

interface SocialLinksProps {
  variant?: Variant
  size?: Size
  label?: string
  className?: string
}

const ICON_SIZE: Record<Size, string> = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
}

const BTN_SIZE: Record<Size, string> = {
  sm: 'size-9',
  md: 'size-10',
  lg: 'size-12',
}

export function SocialLinks({
  variant = 'inline',
  size = 'md',
  label,
  className,
}: SocialLinksProps) {
  const items: Array<{ href: string; label: string; Icon: typeof Instagram }> = [
    { href: siteConfig.socials.instagram, label: 'Instagram', Icon: Instagram },
    { href: siteConfig.socials.facebook, label: 'Facebook', Icon: Facebook },
    { href: siteConfig.socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
  ]

  const isDark = variant === 'dark'
  const baseBtn = cn(
    'inline-flex items-center justify-center rounded-full transition-all hover:-translate-y-0.5',
    BTN_SIZE[size],
    isDark
      ? 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20'
      : 'bg-card text-foreground ring-1 ring-border hover:ring-primary/40 hover:bg-primary/8 hover:text-primary'
  )

  return (
    <div
      className={cn(
        variant === 'bar'
          ? 'flex flex-wrap items-center justify-center gap-3'
          : 'flex flex-wrap items-center gap-3',
        className
      )}
    >
      {label ? (
        <span
          className={cn(
            'font-display text-[11px] font-semibold uppercase tracking-[0.22em]',
            isDark ? 'text-white/70' : 'text-muted-foreground'
          )}
        >
          {label}
        </span>
      ) : null}
      <ul className="flex items-center gap-2.5">
        {items.map(({ href, label: l, Icon }) => (
          <li key={l}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} sur ${l}`}
              className={baseBtn}
            >
              <Icon className={ICON_SIZE[size]} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
