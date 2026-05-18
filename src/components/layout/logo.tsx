import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/lib/utils'
import { siteConfig } from '@/lib/seo'

type LogoProps = {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn(
        'group inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-90',
        className
      )}
    >
      <span className="relative flex size-12 shrink-0 transition-transform duration-300 group-hover:scale-[1.03] sm:size-14">
        <Image
          src="/logo.png"
          alt={siteConfig.name}
          fill
          sizes="(min-width: 640px) 56px, 48px"
          className="object-contain"
          priority
        />
      </span>
      {showWordmark ? <span>{siteConfig.name}</span> : null}
    </Link>
  )
}
