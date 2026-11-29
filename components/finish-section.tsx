import { finishSectionContent } from '@/content/finish'
import { headingId } from '@/components/section'

export function FinishSection() {
  return (
    <section id="finish" aria-labelledby={headingId('finish')}>
      <div className="chequered h-12 w-full opacity-90" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <h2
          id={headingId('finish')}
          className="max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-5xl"
        >
          {finishSectionContent.heading}
        </h2>
      </div>
    </section>
  )
}
