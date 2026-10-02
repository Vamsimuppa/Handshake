import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { contact } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Contact() {
  const linkedinIsPlaceholder = contact.linkedin.href === '#'

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <SectionHeading
          id="contact-heading"
          index="03"
          title={contact.heading}
          intro={contact.intro}
        />

        <a
          href={`mailto:${contact.email}`}
          className="group mt-10 inline-flex max-w-full items-center gap-3 font-serif text-xl font-medium tracking-tight break-words text-foreground min-[400px]:text-2xl transition-colors hover:text-primary sm:text-4xl"
        >
          <Mail
            className="size-6 shrink-0 text-primary sm:size-8"
            aria-hidden="true"
          />
          <span className="underline decoration-border decoration-2 underline-offset-8 transition-colors group-hover:decoration-primary">
            {contact.email}
          </span>
        </a>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <a
            href={contact.linkedin.href}
            target={linkedinIsPlaceholder ? undefined : '_blank'}
            rel={linkedinIsPlaceholder ? undefined : 'noopener noreferrer'}
            className={cn(buttonVariants(), 'h-12 rounded-full px-6 text-base')}
          >
            {contact.linkedin.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href={contact.resume.href}
            download={contact.resume.href === '#' ? undefined : true}
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-12 rounded-full px-6 text-base',
            )}
          >
            <Download aria-hidden="true" />
            {contact.resume.label}
          </a>
        </div>
      </div>
    </section>
  )
}
