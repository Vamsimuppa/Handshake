import { about } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border"
    >
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 sm:py-32 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <SectionHeading id="about-heading" index="01" title={about.heading} />
        <div>
          <div className="flex flex-col gap-4 text-lg leading-relaxed text-pretty">
            {about.bio.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>
          <h3 className="mt-12 text-sm font-medium tracking-wide text-muted-foreground uppercase">
            {about.skillsHeading}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
