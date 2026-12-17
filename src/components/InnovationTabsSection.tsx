import { useState } from 'react';
import { Check } from 'lucide-react';
import { INNOVATION_TYPES, type InnovationTypeKey } from '../data/pitchContent';

const TAB_ORDER: InnovationTypeKey[] = [
  'incremental',
  'radical',
  'disruptive',
  'architectural',
];

export function InnovationTabsSection() {
  const [activeKey, setActiveKey] = useState<InnovationTypeKey>('architectural');

  const orderedTabs = TAB_ORDER.map(
    (key) => INNOVATION_TYPES.find((item) => item.key === key)!,
  );
  const activeType =
    orderedTabs.find((item) => item.key === activeKey) ?? orderedTabs[3];

  return (
    <section
      id="innovation"
      aria-labelledby="innovation-heading"
      className="scroll-mt-16 border-b border-[#E5E9E5] bg-[#FAFBFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0E7A48]">
            Innovation Classification · Four Types Matrix
          </p>
          <h2
            id="innovation-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
          >
            Where TurfFill fits across the four innovation types
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5751] sm:text-base">
            TurfFill sits under <strong className="font-semibold text-[#111815]">Architectural Innovation</strong>{' '}
            — wiring existing chat, invite links, and GPS alerts into a new Space-fill loop.
          </p>
        </div>

        {/* Tabbed Selector */}
        <div
          role="tablist"
          aria-label="Four innovation types"
          className="mt-8 grid grid-cols-2 gap-2 rounded-xl border border-[#DCE2DA] bg-[#ECEFEA] p-1.5 sm:grid-cols-4"
        >
          {orderedTabs.map((tab) => {
            const isSelected = tab.key === activeKey;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveKey(tab.key)}
                className={`flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A48] ${
                  isSelected
                    ? 'bg-white text-[#111815] shadow-xs'
                    : 'text-[#4B5751] hover:text-[#111815]'
                }`}
              >
                <span>{tab.title}</span>
                {tab.isTurfFillCategory && (
                  <Check
                    className="h-4 w-4 text-[#0E7A48] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div
          id={`panel-${activeType.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeType.key}`}
          className="mt-6 rounded-2xl border border-[#DCE2DA] bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0E7A48]">
                {activeType.isTurfFillCategory
                  ? 'Selected Classification · TurfFill Belongs Here'
                  : 'Comparison Category · Not TurfFill’s Primary Type'}
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold text-[#111815] sm:text-3xl">
                {activeType.title} Innovation
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#3D4943]">
                {activeType.shortDefinition}
              </p>

              <div className="mt-6 border-t border-[#E6EBE5] pt-5">
                <h4 className="font-display text-base font-bold text-[#111815]">
                  {activeType.isTurfFillCategory
                    ? 'Why TurfFill is Architectural Innovation'
                    : `Why TurfFill is not classified as ${activeType.title}`}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4943] sm:text-base">
                  {activeType.turfFillAnalysis}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E6EBE5] bg-[#F7F8F6] p-5 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#4B5751]">
                  Structural Breakdown
                </p>
                <dl className="mt-4 space-y-4">
                  {activeType.componentSummary.map((row) => (
                    <div
                      key={row.label}
                      className="border-b border-[#E2E6E1] pb-3 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-xs font-medium text-[#5A6760]">{row.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#111815]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 border-t border-[#E2E6E1] pt-4">
                <p className="text-xs font-medium text-[#5A6760]">Benchmark Example</p>
                <p className="mt-1 text-sm text-[#2F3B35]">{activeType.marketExample}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
