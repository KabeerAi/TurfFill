import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  calculateRevenueProjection,
  formatPKR,
  OWNER_SUBSCRIPTION_MONTHLY_PKR,
  SPOT_FILL_SURCHARGE_PKR,
} from '../utils/turfLogic';

export function RevenueModelSection() {
  const [partnerTurfs, setPartnerTurfs] = useState<number>(10);
  const [monthlyFilledSeats, setMonthlyFilledSeats] = useState<number>(300);

  const projection = useMemo(
    () =>
      calculateRevenueProjection({
        partnerTurfs,
        monthlyFilledSeats,
      }),
    [partnerTurfs, monthlyFilledSeats],
  );

  return (
    <section
      id="revenue"
      aria-labelledby="revenue-heading"
      className="scroll-mt-16 border-b border-[#E5E9E5] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#0E7A48]">
            Business Model · How TurfFill Earns Money
          </p>
          <h2
            id="revenue-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
          >
            Two simple revenue streams. Match fees stay cash at turf.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5751] sm:text-base">
            Every player pays their equal match share physically at the turf. TurfFill earns{' '}
            <strong className="font-semibold text-[#111815]">
              PKR {SPOT_FILL_SURCHARGE_PKR} online in-app
            </strong>{' '}
            whenever a nearby stranger claims an empty seat, plus{' '}
            <strong className="font-semibold text-[#111815]">
              {formatPKR(OWNER_SUBSCRIPTION_MONTHLY_PKR)}/month
            </strong>{' '}
            per partner turf.
          </p>
        </div>

        {/* Dead-Simple 3-Step Visual Money Flow Diagram (Works identically on Desktop & Mobile) */}
        <div
          role="region"
          aria-label="How TurfFill earns money diagram"
          className="mt-10 rounded-2xl border border-[#E2E7E2] bg-[#FAFBFA] p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E9E5] pb-4">
            <h3 className="font-display text-base font-bold text-[#111815] sm:text-lg">
              Example: One 10-Player Match (PKR 6,000/hr · 1 Empty Seat Filled)
            </h3>
            <p className="font-mono text-xs text-[#526059]">
              Online app fee vs. cash at turf
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-4">
            {/* Step 1 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#DCE2DC] bg-white p-5">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0E7A48]">
                  STEP 1 · AT THE TURF (CASH)
                </p>
                <h4 className="mt-1.5 font-display text-lg font-bold text-[#111815]">
                  All 10 Players Pay Equal Share
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#45524B]">
                  <li>
                    <strong className="text-[#111815]">9 original players:</strong> pay{' '}
                    <span className="font-mono tabular-nums">PKR 600</span> each at the turf
                  </li>
                  <li>
                    <strong className="text-[#111815]">1 nearby player:</strong> pays{' '}
                    <span className="font-mono tabular-nums">PKR 600</span> at the turf
                  </li>
                </ul>
              </div>
              <p className="mt-4 border-t border-[#EEF1EE] pt-3 font-mono text-xs font-semibold text-[#111815] tabular-nums">
                Total Cash at Turf: PKR 6,000
              </p>
            </div>

            {/* Arrow 1 -> 2 */}
            <div className="flex items-center justify-center text-[#0E7A48]" aria-hidden="true">
              <ArrowDown className="h-5 w-5 lg:hidden" />
              <ArrowRight className="hidden h-5 w-5 lg:block" />
            </div>

            {/* Step 2 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#DCE2DC] bg-white p-5">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0E7A48]">
                  STEP 2 · TURF OWNER
                </p>
                <h4 className="mt-1.5 font-display text-lg font-bold text-[#111815]">
                  Owner Keeps 100% Slot Fee
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#45524B]">
                  The turf owner keeps their full{' '}
                  <strong className="font-mono text-[#111815] tabular-nums">PKR 6,000</strong>{' '}
                  slot fee (minus any advance already sent). They never collect or remit the PKR 100
                  fill fee.
                </p>
              </div>
              <p className="mt-4 border-t border-[#EEF1EE] pt-3 font-mono text-xs font-semibold text-[#111815] tabular-nums">
                Owner Keeps: PKR 6,000 (100%)
              </p>
            </div>

            {/* Arrow 2 -> 3 */}
            <div className="flex items-center justify-center text-[#0E7A48]" aria-hidden="true">
              <ArrowDown className="h-5 w-5 lg:hidden" />
              <ArrowRight className="hidden h-5 w-5 lg:block" />
            </div>

            {/* Step 3 */}
            <div className="flex flex-col justify-between rounded-xl bg-[#111815] p-5 text-white">
              <div>
                <p className="font-mono text-xs font-semibold text-[#A3E635]">
                  STEP 3 · TURFFILL APP REVENUE
                </p>
                <h4 className="mt-1.5 font-display text-lg font-bold text-white">
                  How TurfFill Gets Paid
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#D5E0DA]">
                  <li>
                    <span className="font-mono font-semibold text-[#A3E635] tabular-nums">
                      1. PKR 100 online
                    </span>{' '}
                    paid directly to TurfFill app by each nearby stranger claiming a seat
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-[#A3E635] tabular-nums">
                      2. PKR 3,500/mo
                    </span>{' '}
                    per listed turf (chat + Space tools)
                  </li>
                </ul>
              </div>
              <p className="mt-4 border-t border-[#26352E] pt-3 font-mono text-xs font-semibold text-[#A3E635] tabular-nums">
                PKR 0 online fee for original players
              </p>
            </div>
          </div>
        </div>

        {/* Crystal-Clear 2-Input Revenue Estimator */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E2E7E2] bg-[#FAFBFA] p-6 lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[#111815] sm:text-xl">
              Simple Monthly Revenue Calculator
            </h3>
            <p className="mt-1 text-sm text-[#526059]">
              Move the sliders to see TurfFill&apos;s exact monthly math.
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <label htmlFor="partner-turfs-slider" className="font-semibold text-[#111815]">
                    Partner Turfs (PKR 3,500 / mo each)
                  </label>
                  <span className="font-mono font-semibold text-[#0E7A48] tabular-nums">
                    {partnerTurfs} turfs = {formatPKR(projection.turfPlanRevenuePkr)}
                  </span>
                </div>
                <input
                  id="partner-turfs-slider"
                  type="range"
                  min={5}
                  max={50}
                  step={5}
                  value={partnerTurfs}
                  onChange={(e) => setPartnerTurfs(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#0E7A48]"
                />
                <div className="mt-1 flex justify-between font-mono text-xs text-[#64716A] tabular-nums">
                  <span>5 turfs</span>
                  <span>25 turfs</span>
                  <span>50 turfs</span>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <label htmlFor="filled-seats-slider" className="font-semibold text-[#111815]">
                    Empty Seats Filled / Month (PKR 100 online to app)
                  </label>
                  <span className="font-mono font-semibold text-[#0E7A48] tabular-nums">
                    {monthlyFilledSeats} seats = {formatPKR(projection.spotFillRevenuePkr)}
                  </span>
                </div>
                <input
                  id="filled-seats-slider"
                  type="range"
                  min={50}
                  max={1500}
                  step={50}
                  value={monthlyFilledSeats}
                  onChange={(e) => setMonthlyFilledSeats(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#0E7A48]"
                />
                <div className="mt-1 flex justify-between font-mono text-xs text-[#64716A] tabular-nums">
                  <span>50 seats</span>
                  <span>750 seats</span>
                  <span>1,500 seats</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#111815] p-6 text-white lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#A3E635]">
                Estimated TurfFill Revenue
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[#24322B] pb-2.5">
                  <dt className="text-[#C6D5CD]">
                    {partnerTurfs} Turfs × PKR 3,500
                  </dt>
                  <dd className="font-mono font-medium text-white tabular-nums">
                    {formatPKR(projection.turfPlanRevenuePkr)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-[#24322B] pb-2.5">
                  <dt className="text-[#C6D5CD]">
                    {monthlyFilledSeats} Filled Seats × PKR 100
                  </dt>
                  <dd className="font-mono font-medium text-[#A3E635] tabular-nums">
                    {formatPKR(projection.spotFillRevenuePkr)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-[#2A3B33] pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#B6C3BC]">Monthly Revenue</span>
                <span
                  data-testid="projected-monthly-revenue"
                  className="font-mono text-2xl font-bold text-[#A3E635] tabular-nums"
                >
                  {formatPKR(projection.totalMonthlyRevenuePkr)}
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between text-xs text-[#9CB0A6]">
                <span>Yearly Revenue (× 12)</span>
                <span
                  data-testid="projected-annual-revenue"
                  className="font-mono font-semibold text-white tabular-nums"
                >
                  {formatPKR(projection.projectedAnnualRevenuePkr)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
