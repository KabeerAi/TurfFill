import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Link2,
  MessageSquare,
  Radio,
  RotateCcw,
  Send,
  UserMinus,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  INITIAL_CHAT_BY_TURF,
  NEARBY_TURFS,
  SOLO_PLAYERS_POOL,
} from '../data/pitchContent';
import {
  addStrangerToSpace,
  calculateSpotFillBreakdown,
  createInitialSpaceRoster,
  filterNearbyPlayersByRadius,
  formatPKR,
  generateSpaceLink,
  removeMemberFromSpace,
  type ChatMessage,
  type RadiusOption,
  type SpaceMember,
} from '../utils/turfLogic';

const RADIUS_OPTIONS: RadiusOption[] = [5, 10, 15];

function buildInitialRosters(): Record<string, SpaceMember[]> {
  const map: Record<string, SpaceMember[]> = {};
  for (const turf of NEARBY_TURFS) {
    const fullRoster = createInitialSpaceRoster(turf);
    map[turf.id] = turf.id === NEARBY_TURFS[0].id ? fullRoster.slice(0, -1) : fullRoster;
  }
  return map;
}

export function RadiusFillSimulator() {
  const [selectedTurfId, setSelectedTurfId] = useState<string>(NEARBY_TURFS[0].id);
  const [activeView, setActiveView] = useState<'space' | 'chat'>('space');
  const [radiusKm, setRadiusKm] = useState<RadiusOption>(5);
  const [rostersByTurf, setRostersByTurf] = useState<Record<string, SpaceMember[]>>(() =>
    buildInitialRosters(),
  );
  const [chatsByTurf, setChatsByTurf] = useState<Record<string, ChatMessage[]>>(
    () => INITIAL_CHAT_BY_TURF,
  );
  const [chatInput, setChatInput] = useState('');
  const [lastLeftByTurf, setLastLeftByTurf] = useState<Record<string, string | null>>({
    'turf-dha': 'Arslan Butt',
  });
  const [copiedLink, setCopiedLink] = useState(false);

  const activeTurf = useMemo(
    () => NEARBY_TURFS.find((t) => t.id === selectedTurfId) ?? NEARBY_TURFS[0],
    [selectedTurfId],
  );

  const roster = rostersByTurf[activeTurf.id] ?? [];
  const chatMessages = chatsByTurf[activeTurf.id] ?? [];
  const openSpots = Math.max(0, activeTurf.totalPlayers - roster.length);
  const spaceLink = useMemo(
    () => generateSpaceLink(activeTurf.spaceCode),
    [activeTurf.spaceCode],
  );

  const breakdown = useMemo(
    () =>
      calculateSpotFillBreakdown(
        activeTurf.hourlyFeePkr,
        activeTurf.totalPlayers,
        activeTurf.ownerAccount.advanceAmountPkr,
      ),
    [activeTurf],
  );

  const reachableStrangers = useMemo(
    () => filterNearbyPlayersByRadius(SOLO_PLAYERS_POOL, radiusKm),
    [radiusKm],
  );

  const availableStranger = useMemo(
    () =>
      reachableStrangers.find(
        (candidate) => !roster.some((member) => member.name === candidate.name),
      ) ?? null,
    [reachableStrangers, roster],
  );

  const handleCopyLink = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`https://${spaceLink}`).catch(() => {});
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleRemovePlayer = (memberId: string) => {
    const { updatedRoster, removedMember } = removeMemberFromSpace(roster, memberId);
    if (!removedMember) return;
    setRostersByTurf((prev) => ({ ...prev, [activeTurf.id]: updatedRoster }));
    setLastLeftByTurf((prev) => ({ ...prev, [activeTurf.id]: removedMember.name }));
  };

  const handleSimulateLeave = () => {
    const candidate =
      [...roster].reverse().find((m) => m.isOriginalTeam && !m.name.includes('(Captain)')) ??
      roster[roster.length - 1];
    if (!candidate) return;
    handleRemovePlayer(candidate.id);
  };

  const handleStrangerJoin = () => {
    if (!availableStranger || openSpots <= 0) return;
    const nextRoster = addStrangerToSpace(
      roster,
      activeTurf.totalPlayers,
      availableStranger,
      breakdown.baseDivisionFeePkr,
      breakdown.strangerOnlineAppFeePkr,
    );
    setRostersByTurf((prev) => ({ ...prev, [activeTurf.id]: nextRoster }));
  };

  const handleResetSpace = () => {
    setRostersByTurf((prev) => ({
      ...prev,
      [activeTurf.id]: createInitialSpaceRoster(activeTurf),
    }));
    setLastLeftByTurf((prev) => ({ ...prev, [activeTurf.id]: null }));
  };

  const handleSendChat = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const playerMsg: ChatMessage = {
      id: `p-${Date.now()}`,
      sender: 'player',
      text: trimmed,
      time: 'Just now',
    };
    const ownerReply: ChatMessage = {
      id: `o-${Date.now() + 1}`,
      sender: 'owner',
      text: `Noted! Your Space (${spaceLink}) is active. Pay the balance physically when you arrive at ${activeTurf.name}.`,
      time: 'Just now',
    };

    setChatsByTurf((prev) => ({
      ...prev,
      [activeTurf.id]: [...(prev[activeTurf.id] ?? []), playerMsg, ownerReply],
    }));
    setChatInput('');
  };

  const lastLeftName = lastLeftByTurf[activeTurf.id];

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="scroll-mt-16 border-y border-[#E5E9E5] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#0E7A48]">
              Interactive Prototype · Booking Chat &amp; Live Space
            </p>
            <h2
              id="simulator-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111815] sm:text-4xl"
            >
              Chat to book. Fill dropouts in real time.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5751] sm:text-base">
              Original teammates join Spaces for <strong className="font-semibold text-[#111815]">PKR 0 online</strong>{' '}
              and pay their split at the turf. Nearby strangers pay{' '}
              <strong className="font-semibold text-[#111815]">PKR 100 online to TurfFill</strong>{' '}
              to claim an empty spot, then pay their equal match share at the turf.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            {/* View Switcher: Live Space vs Turf Owner Chat */}
            <div
              className="inline-flex items-center gap-1 rounded-lg border border-[#DCE2DC] bg-[#F4F6F4] p-1 self-start sm:self-auto"
              role="group"
              aria-label="Prototype view switcher"
            >
              <button
                type="button"
                onClick={() => setActiveView('space')}
                aria-pressed={activeView === 'space'}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeView === 'space'
                    ? 'bg-white text-[#111815] shadow-xs'
                    : 'text-[#526059] hover:text-[#111815]'
                }`}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Live Space &amp; Alert
              </button>
              <button
                type="button"
                onClick={() => setActiveView('chat')}
                aria-pressed={activeView === 'chat'}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeView === 'chat'
                    ? 'bg-white text-[#111815] shadow-xs'
                    : 'text-[#526059] hover:text-[#111815]'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Turf Owner Chat
              </button>
            </div>

            {/* Turf Picker */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Nearby indoor turfs">
              {NEARBY_TURFS.map((turf) => {
                const isActive = turf.id === activeTurf.id;
                return (
                  <button
                    key={turf.id}
                    type="button"
                    onClick={() => {
                      setSelectedTurfId(turf.id);
                      setCopiedLink(false);
                    }}
                    aria-pressed={isActive}
                    className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'border-[#111815] bg-[#111815] text-white'
                        : 'border-[#DCE2DC] bg-[#FAFBFA] text-[#45524B] hover:border-[#B6C2B9] hover:text-[#111815]'
                    }`}
                  >
                    {turf.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* VIEW 1: IN-APP CHAT WITH TURF OWNER */}
        {activeView === 'chat' ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Chat Thread */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E7E2] bg-[#FAFBFA] p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E9E5] pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#0E7A48]">Direct In-App Chat</p>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-[#111815]">
                      {activeTurf.ownerName} · {activeTurf.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#526059]">
                    {activeTurf.slotLabel}
                  </span>
                </div>

                <ul
                  data-testid="owner-chat-messages"
                  className="mt-5 space-y-3"
                >
                  {chatMessages.map((msg) => (
                    <li
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === 'player' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                          msg.sender === 'player'
                            ? 'bg-[#111815] text-white'
                            : 'border border-[#DCE2DC] bg-white text-[#111815]'
                        }`}
                      >
                        <p>{msg.text}</p>
                      </div>
                      <span className="mt-1 text-[11px] text-[#64716A]">
                        {msg.sender === 'player' ? 'You (Player)' : `${activeTurf.ownerName} (Owner)`} · {msg.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleSendChat} className="mt-6 flex gap-2 border-t border-[#E5E9E5] pt-4">
                <label htmlFor="owner-chat-input" className="sr-only">
                  Message Turf Owner
                </label>
                <input
                  id="owner-chat-input"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Message ${activeTurf.ownerName} about slot or advance...`}
                  className="min-h-[44px] flex-1 rounded-lg border border-[#CFD7CE] bg-white px-3.5 py-2 text-sm text-[#111815] placeholder:text-[#7E8A84] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E7A48]"
                />
                <button
                  type="submit"
                  aria-label="Send message to turf owner"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#0E7A48] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#0A5F38]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send
                </button>
              </form>
            </div>

            {/* Owner's Saved Advance Account + Space Link */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#111815] p-5 text-[#F3F6F4] sm:p-6 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#A3E635]">
                  Turf Owner&apos;s Saved Account Details
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Optional Advance Payment Only
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B6C3BC]">
                  Original teammates join Spaces for PKR 0 online. If the arena asks for a booking
                  advance, transfer it directly to the owner&apos;s account below and pay the match
                  balance in cash at the turf.
                </p>

                <dl className="mt-5 space-y-3 rounded-xl border border-[#24322B] bg-[#16201B] p-4 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9EB0A6]">Account Rail</dt>
                    <dd className="font-medium text-white">{activeTurf.ownerAccount.method}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9EB0A6]">Title</dt>
                    <dd className="font-medium text-white">{activeTurf.ownerAccount.accountTitle}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9EB0A6]">Account #</dt>
                    <dd className="font-mono text-[#A3E635] tabular-nums">
                      {activeTurf.ownerAccount.accountNumber}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-[#24322B] pt-2.5">
                    <dt className="text-[#9EB0A6]">Optional Advance</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {formatPKR(breakdown.advanceDepositPkr)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9EB0A6]">Balance Cash at Turf</dt>
                    <dd className="font-mono font-semibold text-[#A3E635] tabular-nums">
                      {formatPKR(breakdown.remainingCashAtTurfPkr)}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => setActiveView('space')}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7A48] px-4 py-3 text-sm font-semibold text-white hover:bg-[#119256]"
              >
                Open Owner&apos;s Live Space
              </button>
            </div>
          </div>
        ) : (
          /* VIEW 2: LIVE SPACE + NEARBY 5–15 KM ALERT */
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT: Owner-Created Match Space */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E7E2] bg-[#FAFBFA] p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E9E5] pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#526059]">
                      Space by {activeTurf.ownerName} (Owner) · {activeTurf.area}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#111815]">
                      {activeTurf.name} · {activeTurf.slotLabel}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right">
                    <p
                      data-testid="space-roster-count"
                      className={`font-mono text-xl font-bold tabular-nums ${
                        openSpots > 0 ? 'text-[#0E7A48]' : 'text-[#111815]'
                      }`}
                    >
                      {roster.length} / {activeTurf.totalPlayers}
                    </p>
                    <p
                      data-testid="open-spots-remaining"
                      className="text-xs font-medium text-[#526059]"
                    >
                      {openSpots === 0
                        ? 'Squad full'
                        : `${openSpots} open ${openSpots === 1 ? 'spot' : 'spots'}`}
                    </p>
                  </div>
                </div>

                {/* Shareable Space Link */}
                <div className="mt-4 flex flex-col gap-2.5 rounded-xl border border-[#DCE2DC] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Link2 className="h-4 w-4 shrink-0 text-[#0E7A48]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#526059]">
                        Space Link (PKR 0 online for original team — pay split at turf)
                      </p>
                      <p
                        data-testid="space-link-text"
                        className="truncate font-mono text-xs font-medium text-[#111815] sm:text-sm"
                      >
                        {spaceLink}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#D4DCD5] bg-[#FAFBFA] px-3 py-1.5 text-xs font-semibold text-[#111815] whitespace-nowrap shrink-0 hover:bg-[#EEF2EE]"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0E7A48]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>

                {/* Roster Grid */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-[#526059]">
                    <span className="font-semibold text-[#111815]">Space Roster</span>
                    <span className="font-mono tabular-nums">
                      Pay at turf: {formatPKR(breakdown.baseDivisionFeePkr)} / player
                    </span>
                  </div>

                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {roster.map((member) => (
                      <li
                        key={member.id}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm ${
                          member.isOriginalTeam
                            ? 'border-[#E5E9E5] bg-white'
                            : 'border-[#B6DFC7] bg-[#F1F9F4]'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <p className="truncate font-medium text-[#111815]">{member.name}</p>
                          <p className="text-[11px] text-[#526059]">
                            {member.isOriginalTeam
                              ? `Team · Pay ${formatPKR(member.payAtTurfPkr)} at turf`
                              : `Nearby (${member.distanceKm?.toFixed(1)} km) · ${formatPKR(member.payOnlineToAppPkr)} to app + ${formatPKR(member.payAtTurfPkr)} at turf`}
                          </p>
                        </div>

                        {!member.name.includes('(Captain)') && (
                          <button
                            type="button"
                            onClick={() => handleRemovePlayer(member.id)}
                            aria-label={`Remove ${member.name} from space`}
                            className="inline-flex min-h-[34px] items-center rounded-md px-2 text-xs font-medium text-[#64716A] hover:bg-[#FEECEC] hover:text-[#B91C1C]"
                          >
                            Leave
                          </button>
                        )}
                      </li>
                    ))}

                    {Array.from({ length: openSpots }).map((_, idx) => (
                      <li
                        key={`open-slot-${idx}`}
                        className="flex items-center justify-between rounded-lg border border-dashed border-[#0E7A48] bg-[#F1F9F4] px-3 py-2 text-sm"
                      >
                        <div>
                          <p className="font-semibold text-[#0E7A48]">Open Spot #{idx + 1}</p>
                          <p className="text-[11px] text-[#3F5C4D]">
                            Alerting players within {radiusKm} km
                          </p>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#0E7A48] tabular-nums">
                          {formatPKR(breakdown.strangerOnlineAppFeePkr)} to app
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E9E5] pt-4">
                <button
                  type="button"
                  onClick={handleSimulateLeave}
                  disabled={roster.length <= 1}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D4DCD5] bg-white px-3.5 py-2 text-xs font-semibold text-[#111815] hover:bg-[#F2F5F2] disabled:opacity-50"
                >
                  <UserMinus className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                  Simulate Teammate Leaving
                </button>

                <button
                  type="button"
                  onClick={handleResetSpace}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#526059] hover:text-[#111815]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset squad
                </button>
              </div>
            </div>

            {/* RIGHT: Automatic Nearby Players Alert */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#111815] p-5 text-[#F3F6F4] sm:p-6 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#A3E635]">
                      {openSpots > 0 ? 'Auto-Alert Active' : 'Standby · Space Full'}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                      Nearby Players Alert
                    </h3>
                  </div>

                  <div
                    className="inline-flex items-center gap-1 rounded-lg border border-[#27352E] bg-[#0B100E] p-1"
                    role="group"
                    aria-label="Broadcast radius selection"
                  >
                    {RADIUS_OPTIONS.map((option) => {
                      const selected = radiusKm === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setRadiusKm(option)}
                          aria-pressed={selected}
                          className={`min-h-[36px] rounded-md px-3 py-1 font-mono text-xs font-semibold whitespace-nowrap transition-colors ${
                            selected
                              ? 'bg-[#0E7A48] text-white'
                              : 'text-[#9EB0A6] hover:text-white'
                          }`}
                        >
                          {option} km
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Minimal Radar + Count */}
                <div className="mt-5 flex items-center gap-5 rounded-xl border border-[#223029] bg-[#16201B] p-4">
                  <svg
                    viewBox="0 0 180 180"
                    role="img"
                    aria-label={`Radar showing ${reachableStrangers.length} nearby players within ${radiusKm} km`}
                    className="h-28 w-28 shrink-0 sm:h-32 sm:w-32"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="80"
                      fill={radiusKm === 15 ? 'rgba(14, 122, 72, 0.16)' : 'none'}
                      stroke={radiusKm >= 15 ? '#A3E635' : '#2E3E36'}
                      strokeWidth={radiusKm === 15 ? '1.5' : '1'}
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r="54"
                      fill={radiusKm === 10 ? 'rgba(14, 122, 72, 0.2)' : 'none'}
                      stroke={radiusKm >= 10 ? '#A3E635' : '#2E3E36'}
                      strokeWidth={radiusKm === 10 ? '1.5' : '1'}
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r="28"
                      fill={radiusKm === 5 ? 'rgba(14, 122, 72, 0.28)' : 'none'}
                      stroke="#A3E635"
                      strokeWidth={radiusKm === 5 ? '1.75' : '1.2'}
                    />
                    {SOLO_PLAYERS_POOL.map((player) => {
                      const inRange = player.distanceKm <= radiusKm;
                      const alreadyJoined = roster.some((m) => m.name === player.name);
                      const dist = (player.distanceKm / 15) * 76;
                      const rad = (player.angleDeg * Math.PI) / 180;
                      const cx = 90 + Math.cos(rad) * dist;
                      const cy = 90 + Math.sin(rad) * dist;

                      return (
                        <circle
                          key={player.id}
                          cx={cx}
                          cy={cy}
                          r={alreadyJoined ? 5 : inRange ? 4 : 2.5}
                          fill={alreadyJoined ? '#A3E635' : inRange ? '#22C55E' : '#3C4D44'}
                        />
                      );
                    })}
                    <circle cx="90" cy="90" r="6" fill="#0E7A48" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>

                  <div className="min-w-0">
                    <p className="text-xs text-[#9EB0A6]">Nearby players alerted</p>
                    <p
                      data-testid="reachable-players-count"
                      className="mt-0.5 font-mono text-2xl font-bold text-[#A3E635] tabular-nums"
                    >
                      {reachableStrangers.length} players
                    </p>
                    <p className="mt-1 text-xs text-[#C6D5CD]">
                      Within {radiusKm} km of {activeTurf.area}
                    </p>
                    {lastLeftName && openSpots > 0 && (
                      <p className="mt-1.5 text-xs text-[#A3E635]">
                        {lastLeftName} left the Space.
                      </p>
                    )}
                  </div>
                </div>

                {/* Stranger Payment Split (Online to App + Cash at Turf) */}
                <div className="mt-5 space-y-2 border-t border-[#223029] pt-4 text-sm">
                  <div className="flex items-center justify-between text-[#A3E635]">
                    <span>Fill Fee (Online to TurfFill App)</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatPKR(breakdown.strangerOnlineAppFeePkr)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#C6D5CD]">
                    <span>Equal Match Share (Cash at Turf)</span>
                    <span className="font-mono tabular-nums">
                      {formatPKR(breakdown.baseDivisionFeePkr)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#223029] pt-2.5 text-base font-semibold text-white">
                    <span>Stranger Total</span>
                    <span
                      data-testid="dropin-total-fee"
                      className="font-mono text-[#A3E635] tabular-nums whitespace-nowrap shrink-0"
                    >
                      {formatPKR(breakdown.strangerTotalCostPkr)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                {openSpots > 0 && availableStranger ? (
                  <button
                    type="button"
                    onClick={handleStrangerJoin}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7A48] px-4 py-3 text-sm font-semibold text-white hover:bg-[#119256]"
                  >
                    <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Pay {formatPKR(breakdown.strangerOnlineAppFeePkr)} Online &amp; Join as{' '}
                      {availableStranger.name}
                    </span>
                  </button>
                ) : openSpots > 0 ? (
                  <p className="rounded-lg border border-[#2A3B33] bg-[#16201B] p-3 text-center text-xs text-[#C6D5CD]">
                    Switch to 10 km or 15 km to notify more nearby players.
                  </p>
                ) : (
                  <div className="rounded-lg border border-[#284234] bg-[#14251C] p-3.5 text-xs text-[#D5E0DA]">
                    <p className="flex items-center gap-1.5 font-semibold text-[#A3E635]">
                      <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Space Full — Ready for Kickoff
                    </p>
                    <p className="mt-1">
                      Remove any player on the left to trigger a nearby open-spot alert.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
