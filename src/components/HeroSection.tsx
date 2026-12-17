import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ASSETS, USER_ROLES } from '../data/pitchContent';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="bg-[#FAFBFA] pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Clean 2-column split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-[#526059]">
                TurfFill · Investor Pitch · Local Indoor Turf Network
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] font-extrabold leading-[1.04] tracking-tight text-[#111815]">
                Book indoor turfs by chat. Auto-fill empty seats nearby.
              </h1>

              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#45524B] sm:text-lg">
                Message turf owners directly to book a slot. They open a{' '}
                <strong className="font-semibold text-[#111815]">Space</strong> with a free link
                for your team — if someone leaves, nearby players (5–15 km) pay{' '}
                <strong className="font-semibold text-[#111815]">PKR 100 online</strong> to
                TurfFill to claim the seat and settle their equal match share at the turf.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#waitlist"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0E7A48] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0A5F38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A48]"
                >
                  Join Early Access
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#simulator"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D4DCD5] bg-white px-5 py-3 text-sm font-semibold text-[#111815] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F2F5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A48]"
                >
                  Try Interactive Demo
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#E5E9E5] pt-5 text-xs font-medium text-[#526059] sm:text-sm">
              <span>PKR 0 Online for Original Team</span>
              <span className="text-[#B3BEB6]" aria-hidden="true">·</span>
              <span>PKR 100 Online App Fill Fee</span>
              <span className="text-[#B3BEB6]" aria-hidden="true">·</span>
              <span>Match Split Cash at Turf</span>
            </div>
          </div>

          {/* Dominant 16:9 Arena Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#E2E7E2] bg-[#111815] sm:min-h-[370px]">
              {!heroImgFailed ? (
                <img
                  src={ASSETS.heroTurf}
                  alt="Evening 5-a-side indoor futsal match played under overhead stadium floodlights on synthetic emerald turf"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#111815] via-[#152B21] to-[#0E4A2E] p-8 text-center text-white">
                  <MapPin className="h-10 w-10 text-[#A3E635]" aria-hidden="true" />
                  <p className="mt-3 font-display text-2xl font-bold">TurfFill</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
                <p className="font-mono text-xs font-medium text-[#A3E635] tabular-nums">
                  MATCH FEES PAID AT TURF · PKR 100 FILL FEE TO APP
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Original team joins free online; optional advance goes straight to the owner.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Two-Role Architecture Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E5E9E5] pt-10 md:grid-cols-2">
          {USER_ROLES.map((item, idx) => (
            <div
              key={item.role}
              className="rounded-2xl border border-[#E5E9E5] bg-white p-6"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-xl font-bold text-[#111815]">
                  0{idx + 1}. {item.role}
                </h2>
                <span className="text-xs font-medium text-[#0E7A48]">Core Account Role</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">{item.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-[#EEF1EE] pt-4 text-sm text-[#2F3B35]">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E7A48]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
