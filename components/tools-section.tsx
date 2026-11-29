import { confidenceLevels, toolsSectionContent, toolCategories } from '@/content/tools'
import { Section, SectionHeader } from '@/components/section'

export function ToolsSection() {
  return (
    <Section id="tech">
      <SectionHeader
        sectionId="tech"
        eyebrow={toolsSectionContent.eyebrow}
        title={toolsSectionContent.heading}
      >
        {toolsSectionContent.introduction}
      </SectionHeader>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {toolCategories.map((category, index) => {
          const items = category.groups.flatMap((group) => group.items)

          return (
            <li key={category.name}>
              <article className="group flex h-full flex-col rounded-lg border bg-card p-6 transition-colors hover:border-primary/50 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs tabular-nums text-accent">
                    {String(index + 1).padStart(2, '0')} / {String(toolCategories.length).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{category.descriptor}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{category.name}</h3>
                <dl className="mt-6 divide-y">
                  {Object.entries(confidenceLevels).map(([confidence, level]) => {
                    const ratedItems = items.filter((item) => item.confidence === confidence)

                    return (
                      <div
                        key={confidence}
                        className="grid gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5"
                      >
                        <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                          <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${level.className}`} />
                          {level.label}
                        </dt>
                        <dd>
                          {ratedItems.length > 0 ? (
                            <ul className="flex flex-wrap gap-2" aria-label={`${category.name} ${level.label} technologies`}>
                              {ratedItems.map((item, itemIndex) => (
                                <li
                                  key={`${item.name}-${itemIndex}`}
                                  className="rounded-sm border bg-background px-3 py-2 font-mono text-xs text-muted-foreground"
                                >
                                  {item.name}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <span className="text-sm text-muted-foreground">None listed</span>
                          )}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
              </article>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
