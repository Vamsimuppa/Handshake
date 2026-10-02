import { footer, site } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {'© '}
          {new Date().getFullYear()} {site.name}
        </p>
        <p>{footer.note}</p>
      </div>
    </footer>
  )
}
