import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { projects, type Project } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border bg-secondary/50"
    >
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <SectionHeading
          id="projects-heading"
          index="02"
          title={projects.heading}
          intro={projects.intro}
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.items.map((project, i) => (
            <li key={project.title}>
              <ProjectCard project={project} number={i + 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  const isPlaceholder = project.link === '#'

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5 sm:p-7">
      <p className="font-mono text-xs text-muted-foreground">
        {String(number).padStart(2, '0')}
      </p>
      <h3 className="mt-3 font-serif text-xl font-medium tracking-tight">
        {project.title}
      </h3>

      <dl className="mt-6 flex flex-1 flex-col gap-5 text-sm leading-relaxed">
        <div>
          <dt className="font-medium text-primary">Problem</dt>
          <dd className="mt-1 text-foreground">{project.problem}</dd>
        </div>
        <div>
          <dt className="font-medium text-primary">What I built</dt>
          <dd className="mt-1 text-muted-foreground">{project.built}</dd>
        </div>
        <div>
          <dt className="sr-only">Tools used</dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5" aria-label="Tools used">
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <a
        href={project.link}
        target={isPlaceholder ? undefined : '_blank'}
        rel={isPlaceholder ? undefined : 'noopener noreferrer'}
        className={cn(
          buttonVariants({ variant: 'outline' }),
          'mt-8 h-11 w-full rounded-full text-sm hover:border-primary hover:text-primary',
        )}
      >
        {project.linkLabel}
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only">: {project.title}</span>
      </a>
    </article>
  )
}
