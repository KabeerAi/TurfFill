import { FOUNDING_TEAM } from '../data/pitchContent';

export function FounderProfileSection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="scroll-mt-16 border-b border-[#E5E9E5] bg-[#FAFBFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0E7A48]">
            Founding Team · Role Classification: {FOUNDING_TEAM.classification}
          </p>
          <h2
            id="founder-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
          >
            {FOUNDING_TEAM.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#45524B] sm:text-base">
            {FOUNDING_TEAM.whyEntrepreneurs}
          </p>
        </div>

        {/* Clean 5-Member Typographic Team Grid (No Portrait Image) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FOUNDING_TEAM.members.map((member) => (
            <div
              key={member.name}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E7E2] bg-white p-5"
            >
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111815] font-mono text-xs font-semibold text-[#A3E635]"
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-bold text-[#111815]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#0E7A48]">Co-Founder</p>
                </div>
              </div>
              <p className="mt-4 border-t border-[#EEF1EE] pt-3 text-xs leading-relaxed text-[#526059]">
                {member.focus}
              </p>
            </div>
          ))}
        </div>

        {/* Entrepreneur vs Intrapreneur vs Manager Comparison */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FOUNDING_TEAM.roleComparison.map((item) => (
            <div
              key={item.role}
              className={`rounded-xl border p-5 ${
                item.active
                  ? 'border-[#0E7A48] bg-[#EEF7F2]'
                  : 'border-[#E2E7E2] bg-white'
              }`}
            >
              <p className="text-xs font-medium text-[#526059]">
                {item.active ? 'Our Role' : 'Contrasting Role'}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#111815]">
                {item.role}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3D4943]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
