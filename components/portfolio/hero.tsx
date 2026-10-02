import { ArrowDown } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { hero, site } from '@/lib/content'

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-32 sm:pb-36"
    >
      <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground sm:text-sm">
        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
        {hero.eyebrow}
      </p>
      <h1 className="mt-8 text-sm font-medium tracking-wide text-muted-foreground uppercase">
        {site.name}
      </h1>
      <p className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-6xl">
        {hero.headline}
      </p>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
        {hero.subheadline}
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href={hero.primaryCta.href}
          className={cn(buttonVariants(), 'h-12 rounded-full px-6 text-base')}
        >
          {hero.primaryCta.label}
          <ArrowDown aria-hidden="true" />
        </a>
        <a
          href={hero.secondaryCta.href}
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'h-12 rounded-full px-6 text-base',
          )}
        >
          {hero.secondaryCta.label}
        </a>
      </div>
    </section>
  )
}
