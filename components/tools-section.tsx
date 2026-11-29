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

      <div className="mt-10 divide-y border-y">
        {Object.entries(confidenceLevels).map(([confidence, level]) => (
          <section
            key={confidence}
            aria-labelledby={`confidence-${confidence}`}
            className="grid gap-5 py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
          >
            <h3
              id={`confidence-${confidence}`}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted-foreground"
            >
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${level.className}`} />
              {level.label}
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {toolCategories.map((category) => {
                const ratedItems = category.groups
                  .flatMap((group) => group.items)
                  .filter((item) => item.confidence === confidence)

                if (ratedItems.length === 0) return null

                return (
                  <section key={category.name} aria-label={`${category.name} ${level.label} technologies`}>
                    <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {category.name}
                    </h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {ratedItems.map((item, itemIndex) => (
                        <li
                          key={`${item.name}-${itemIndex}`}
                          className="rounded-sm border bg-background px-3 py-2 font-mono text-xs text-muted-foreground"
                        >
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </section>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </Section>
  )
}
