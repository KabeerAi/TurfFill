import { DISCOVERY_QUESTIONS } from '../data/pitchContent';

export function DiscoveryQuestionsSection() {
  return (
    <section
      id="questions"
      aria-labelledby="questions-heading"
      className="scroll-mt-16 border-b border-[#E5E9E5] bg-[#FAFBFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#0E7A48]">
            Problem Discovery · Three Founding Questions
          </p>
          <h2
            id="questions-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
          >
            Why, What, and How
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E2E7E2] border-t border-b border-[#E2E7E2]">
          {DISCOVERY_QUESTIONS.map((item) => (
            <article
              key={item.label}
              className="grid grid-cols-1 gap-3 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex items-baseline gap-3 lg:col-span-3 lg:block">
                <p className="font-mono text-xs font-medium text-[#64716A] tabular-nums">
                  {item.number}
                </p>
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0E7A48] lg:mt-1">
                  {item.label}
                </h3>
              </div>

              <div className="lg:col-span-9">
                <h4 className="font-display text-lg font-bold leading-snug text-[#111815] sm:text-xl">
                  {item.question}
                </h4>
                <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-[#45524B] sm:text-base">
                  {item.insight}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
