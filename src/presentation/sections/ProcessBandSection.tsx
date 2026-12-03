import type { ProcessStep } from '../../core/types/portfolio';

interface ProcessBandSectionProps {
  steps: ProcessStep[];
}

/**
 * Pure Obsidian Contrast Band breaking up the warm-white editorial rhythm for visual rest.
 * Presents the 01-04 Architecture Process with crisp off-white ink and 1px hairlines.
 */
export function ProcessBandSection({ steps }: ProcessBandSectionProps) {
  return (
    <section
      id="process"
      data-testid="titanium-process-band"
      className="relative z-10 border-y border-white/12 bg-[#050505] py-24 text-[#f4f4f4] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#a1a1aa] uppercase">
              02 // Engineering Process
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#f4f4f4] sm:text-5xl">
              How systems ship.{' '}
              <span className="text-[#858585]">From research to self-hosted scale.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#a1a1aa]">
            Every AI pipeline, ERP backend, and DevOps deployment follows four disciplined gates — aligning business requirements with open-source engineering.
          </p>
        </div>

        {/* Numbered 01-04 Editorial Grid */}
        <div className="mt-2 grid grid-cols-1 divide-y divide-white/12 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {steps.map((step) => (
            <article
              key={step.index}
              className="group flex flex-col justify-between py-8 transition-colors lg:px-7 lg:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-sm font-semibold text-[#f4f4f4]">
                    {step.index}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25 transition-colors group-hover:bg-[#f4f4f4]" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-[#f4f4f4]">
                  {step.title}
                </h3>
                <p className="mt-1 font-mono-tech text-xs font-medium text-[#a1a1aa]">
                  {step.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#d4d4d8]">
                  {step.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-1.5 border-t border-white/12 pt-5">
                {step.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/14 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#e4e4e7]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
