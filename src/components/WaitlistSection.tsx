import { useEffect, useState, type FormEvent } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import {
  validateWaitlistForm,
  type RadiusOption,
  type WaitlistEntry,
  type WaitlistFormInput,
  type WaitlistRole,
} from '../utils/turfLogic';

const STORAGE_KEY = 'turffill_waitlist_entries_v1';
const BASELINE_WAITLIST_COUNT = 184;

const INITIAL_FORM: WaitlistFormInput = {
  fullName: '',
  email: '',
  phone: '',
  cityArea: '',
  role: 'player',
  preferredRadiusKm: 5,
};

const ROLE_OPTIONS: { value: WaitlistRole; label: string }[] = [
  { value: 'player', label: 'Player (Book, Join Spaces & Get Nearby Alerts)' },
  { value: 'turf_owner', label: 'Turf Owner (List Turf & Create Spaces)' },
];

const RADIUS_OPTIONS: RadiusOption[] = [5, 10, 15];

function readSavedEntries(): WaitlistEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WaitlistSection() {
  const [formData, setFormData] = useState<WaitlistFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof WaitlistFormInput, string>>>({});
  const [savedEntries, setSavedEntries] = useState<WaitlistEntry[]>(() => readSavedEntries());
  const [submittedEntry, setSubmittedEntry] = useState<WaitlistEntry | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEntries));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }, [savedEntries]);

  const totalWaitlistCount = BASELINE_WAITLIST_COUNT + savedEntries.length;

  const updateField = <K extends keyof WaitlistFormInput>(
    field: K,
    value: WaitlistFormInput[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateWaitlistForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const newEntry: WaitlistEntry = {
      ...formData,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      cityArea: formData.cityArea.trim(),
      id: `wf-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };

    setSavedEntries((prev) => [newEntry, ...prev]);
    setSubmittedEntry(newEntry);
    setErrors({});
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="scroll-mt-16 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Pitch Closing Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#0E7A48]">
                Early Access · Lahore Pilot Launch
              </p>
              <h2
                id="waitlist-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
              >
                Join the TurfFill launch waitlist
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5751] sm:text-base">
                Join as a Player for nearby open-spot alerts, or as a Turf Owner to list your
                indoor arena and create match Spaces.
              </p>

              <div className="mt-8 border-t border-[#E2E6E1] pt-6">
                <p className="text-xs font-medium text-[#5A6760]">
                  Current Pilot Waitlist Signups
                </p>
                <p
                  data-testid="waitlist-count"
                  className="mt-1 font-mono text-3xl font-bold text-[#111815] tabular-nums"
                >
                  {totalWaitlistCount}
                </p>
                <p className="mt-1 text-sm text-[#4B5751]">
                  Local players and indoor turf owners registered for our Lahore launch.
                </p>
              </div>
            </div>

            {savedEntries.length > 0 && (
              <div className="mt-8 rounded-xl border border-[#E2E6E1] bg-[#F7F8F6] p-4">
                <p className="text-xs font-semibold text-[#4B5751]">
                  Your Saved Waitlist Registration{savedEntries.length > 1 ? 's' : ''}
                </p>
                <ul className="mt-2 space-y-2 text-sm text-[#111815]">
                  {savedEntries.slice(0, 3).map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between border-b border-[#E2E6E1] pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="truncate font-medium">
                        {entry.fullName} · {entry.cityArea}
                      </span>
                      <span className="ml-2 font-mono text-xs text-[#0E7A48] shrink-0 tabular-nums">
                        {entry.preferredRadiusKm} km
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Validated Waitlist Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE2DA] bg-[#F7F8F6] p-6 sm:p-8">
              {submittedEntry ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#B9DFC9] bg-white p-6"
                >
                  <div className="flex items-center gap-2.5 text-[#0E7A48]">
                    <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-[#111815]">
                      You&apos;re on the TurfFill waitlist
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#3D4943]">
                    Thanks, <strong className="font-semibold text-[#111815]">{submittedEntry.fullName}</strong>.
                    We registered <span className="font-mono text-[#111815]">{submittedEntry.email}</span>{' '}
                    for <strong className="font-semibold text-[#111815]">{submittedEntry.preferredRadiusKm} km</strong>{' '}
                    alerts around {submittedEntry.cityArea}.
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E6EBE5] pt-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#5A6760]">Phone / WhatsApp</dt>
                      <dd className="mt-0.5 font-mono font-medium text-[#111815]">
                        {submittedEntry.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5A6760]">Role</dt>
                      <dd className="mt-0.5 font-medium text-[#111815]">
                        {ROLE_OPTIONS.find((r) => r.value === submittedEntry.role)?.label}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setSubmittedEntry(null)}
                    className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#CFD7CE] bg-[#F7F8F6] px-4 py-2 text-sm font-semibold text-[#111815] hover:bg-[#ECEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A48]"
                  >
                    Register another teammate or arena
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="waitlist-name"
                        className="block text-sm font-semibold text-[#111815]"
                      >
                        Full Name
                      </label>
                      <input
                        id="waitlist-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Hamza Tariq"
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'waitlist-name-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111815] placeholder:text-[#7E8A84] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E7A48] ${
                          errors.fullName ? 'border-[#B91C1C]' : 'border-[#CFD7CE]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="waitlist-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="waitlist-email"
                        className="block text-sm font-semibold text-[#111815]"
                      >
                        Email Address
                      </label>
                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111815] placeholder:text-[#7E8A84] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E7A48] ${
                          errors.email ? 'border-[#B91C1C]' : 'border-[#CFD7CE]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="waitlist-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label
                        htmlFor="waitlist-phone"
                        className="block text-sm font-semibold text-[#111815]"
                      >
                        WhatsApp / Mobile Number
                      </label>
                      <input
                        id="waitlist-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+92 300 1234567"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'waitlist-phone-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 font-mono text-sm text-[#111815] placeholder:font-sans placeholder:text-[#7E8A84] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E7A48] ${
                          errors.phone ? 'border-[#B91C1C]' : 'border-[#CFD7CE]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="waitlist-phone-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* City / Neighborhood */}
                    <div>
                      <label
                        htmlFor="waitlist-city"
                        className="block text-sm font-semibold text-[#111815]"
                      >
                        City & Neighborhood
                      </label>
                      <input
                        id="waitlist-city"
                        name="cityArea"
                        type="text"
                        placeholder="e.g. DHA Phase 6, Lahore"
                        value={formData.cityArea}
                        onChange={(e) => updateField('cityArea', e.target.value)}
                        aria-invalid={Boolean(errors.cityArea)}
                        aria-describedby={errors.cityArea ? 'waitlist-city-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111815] placeholder:text-[#7E8A84] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E7A48] ${
                          errors.cityArea ? 'border-[#B91C1C]' : 'border-[#CFD7CE]'
                        }`}
                      />
                      {errors.cityArea && (
                        <p
                          id="waitlist-city-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.cityArea}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Role Select & Preferred Alert Radius */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="waitlist-role"
                        className="block text-sm font-semibold text-[#111815]"
                      >
                        I am joining as a
                      </label>
                      <select
                        id="waitlist-role"
                        name="role"
                        value={formData.role}
                        onChange={(e) => updateField('role', e.target.value as WaitlistRole)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#CFD7CE] bg-white px-3.5 py-2.5 text-sm text-[#111815] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E7A48]"
                      >
                        {ROLE_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[#111815]">
                        Preferred Alert Radius
                      </span>
                      <div
                        role="group"
                        aria-label="Preferred alert radius"
                        className="mt-1.5 grid grid-cols-3 gap-2"
                      >
                        {RADIUS_OPTIONS.map((radius) => {
                          const selected = formData.preferredRadiusKm === radius;
                          return (
                            <button
                              key={radius}
                              type="button"
                              onClick={() => updateField('preferredRadiusKm', radius)}
                              aria-pressed={selected}
                              className={`min-h-[44px] rounded-lg border font-mono text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A48] ${
                                selected
                                  ? 'border-[#0E7A48] bg-[#0E7A48] text-white'
                                  : 'border-[#CFD7CE] bg-white text-[#111815] hover:bg-[#ECEFEA]'
                              }`}
                            >
                              {radius} km
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0E7A48] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0A5F38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A48]"
                    >
                      Reserve Early Access Spot
                    </button>
                    <p className="mt-2.5 text-center text-xs text-[#5A6760]">
                      Client-side validated waitlist · No spam, early pilot invite only.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
