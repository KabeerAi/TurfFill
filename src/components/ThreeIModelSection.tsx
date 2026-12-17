import { THREE_I_PANELS } from '../data/pitchContent';

export function ThreeIModelSection() {
  return (
    <section
      id="three-i"
      aria-labelledby="three-i-heading"
      className="scroll-mt-16 border-b border-[#E5E9E5] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E7A48]">
              The 3-I Framework · Idea, Implementation & Impact
            </p>
            <h2
              id="three-i-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
            >
              From local turf pain point to measurable arena impact
            </h2>
          </div>

          <div className="rounded-xl border border-[#D4E6DC] bg-[#F1F8F4] px-5 py-4 lg:max-w-sm">
            <p className="text-xs font-semibold text-[#0E7A48]">
              Primary Measurable Impact
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#111815]">
              78% reduction in last-minute match cancellations within 90 days
            </p>
            <p className="mt-1 text-xs text-[#4B5751]">
              Tracked across our first 10 partner indoor turfs in Lahore (~PKR 420,000+ monthly venue revenue recovered).
            </p>
          </div>
        </div>

        {/* Asymmetric 3-panel grid giving prominence to Impact */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {THREE_I_PANELS.map((panel) => {
            const isImpact = panel.title === 'Impact';
            return (
              <article
                key={panel.title}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  isImpact
                    ? 'border-[#0E7A48] bg-[#111815] text-white lg:col-span-4'
                    : 'border-[#E2E6E1] bg-[#F7F8F6] text-[#111815] lg:col-span-4'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <h3
                      className={`font-display text-2xl font-bold ${
                        isImpact ? 'text-white' : 'text-[#111815]'
                      }`}
                    >
                      {panel.step} {panel.title}
                    </h3>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isImpact ? 'text-[#C6D5CD]' : 'text-[#3D4943]'
                    }`}
                  >
                    {panel.summary}
                  </p>

                  <ul
                    className={`mt-5 space-y-3 border-t pt-5 text-sm leading-relaxed ${
                      isImpact
                        ? 'border-[#27352F] text-[#E3EBE6]'
                        : 'border-[#DCE2DA] text-[#2F3B35]'
                    }`}
                  >
                    {panel.details.map((detail) => (
                      <li key={detail} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isImpact ? 'bg-[#A3E635]' : 'bg-[#0E7A48]'
                          }`}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 border-t pt-4 ${
                    isImpact ? 'border-[#27352F]' : 'border-[#DCE2DA]'
                  }`}
                >
                  <p
                    className={`text-xs font-medium ${
                      isImpact ? 'text-[#A3E635]' : 'text-[#0E7A48]'
                    }`}
                  >
                    {panel.highlightLabel}
                  </p>
                  <p
                    className={`mt-1 font-display text-base font-bold ${
                      isImpact ? 'text-white' : 'text-[#111815]'
                    }`}
                  >
                    {panel.highlightValue}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
