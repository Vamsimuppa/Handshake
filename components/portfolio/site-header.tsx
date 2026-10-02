import { nav, site } from '@/lib/content'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          <span className="sm:hidden" aria-hidden="true">
            {site.shortName}
          </span>
          <span className="max-sm:sr-only">{site.name}</span>
        </a>
        <nav aria-label="Main">
          <ul className="flex items-center gap-4 text-sm text-muted-foreground sm:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
