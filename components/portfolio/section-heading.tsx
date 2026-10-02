export function SectionHeading({
  id,
  index,
  title,
  intro,
}: {
  id: string
  index: string
  title: string
  intro?: string
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-sm text-primary">{index}</p>
      <h2
        id={id}
        className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {intro}
        </p>
      ) : null}
    </div>
  )
}
