export type RadiusOption = 5 | 10 | 15;

export type WaitlistRole = 'player' | 'turf_owner';

export interface OwnerAccountDetails {
  method: string;
  accountTitle: string;
  accountNumber: string;
  advanceAmountPkr: number;
}

export interface NearbyTurf {
  id: string;
  spaceCode: string;
  name: string;
  ownerName: string;
  area: string;
  sport: string;
  format: string;
  distanceKm: number;
  hourlyFeePkr: number;
  totalPlayers: number;
  slotLabel: string;
  ownerAccount: OwnerAccountDetails;
  sampleTeamNames: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'player' | 'owner';
  text: string;
  time: string;
}

export interface SpaceMember {
  id: string;
  name: string;
  isOriginalTeam: boolean;
  joinedVia: 'space_link' | 'radius_alert';
  payOnlineToAppPkr: number;
  payAtTurfPkr: number;
  distanceKm?: number;
}

export interface SoloPlayer {
  id: string;
  name: string;
  position: string;
  distanceKm: number;
  etaMinutes: number;
  angleDeg: number;
}

export interface SpotFillBreakdown {
  hourlyFeePkr: number;
  totalPlayers: number;
  originalJoinOnlineFeePkr: number;
  strangerOnlineAppFeePkr: number;
  baseDivisionFeePkr: number;
  strangerTotalCostPkr: number;
  advanceDepositPkr: number;
  remainingCashAtTurfPkr: number;
}

export interface RevenueProjectionInput {
  partnerTurfs: number;
  monthlyFilledSeats: number;
}

export interface RevenueProjectionResult {
  partnerTurfs: number;
  monthlyFilledSeats: number;
  turfPlanRevenuePkr: number;
  spotFillRevenuePkr: number;
  totalMonthlyRevenuePkr: number;
  projectedAnnualRevenuePkr: number;
}

export interface WaitlistFormInput {
  fullName: string;
  email: string;
  phone: string;
  cityArea: string;
  role: WaitlistRole;
  preferredRadiusKm: RadiusOption;
}

export interface WaitlistEntry extends WaitlistFormInput {
  id: string;
  submittedAt: string;
}

export interface WaitlistValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof WaitlistFormInput, string>>;
}

export const SPOT_FILL_SURCHARGE_PKR = 100;
export const OWNER_SUBSCRIPTION_MONTHLY_PKR = 3500;

export function generateSpaceLink(spaceCode: string): string {
  const cleanCode = spaceCode.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  return `turffill.app/space/${cleanCode || 'match-01'}`;
}

export function createInitialSpaceRoster(turf: NearbyTurf): SpaceMember[] {
  const baseShare = Math.round(turf.hourlyFeePkr / Math.max(1, turf.totalPlayers));
  return turf.sampleTeamNames.slice(0, turf.totalPlayers).map((name, idx) => ({
    id: `${turf.id}-orig-${idx + 1}`,
    name,
    isOriginalTeam: true,
    joinedVia: 'space_link',
    payOnlineToAppPkr: 0,
    payAtTurfPkr: baseShare,
  }));
}

export function removeMemberFromSpace(
  roster: SpaceMember[],
  memberId: string,
): { updatedRoster: SpaceMember[]; removedMember: SpaceMember | null } {
  const target = roster.find((member) => member.id === memberId) ?? null;
  if (!target) {
    return { updatedRoster: roster, removedMember: null };
  }
  return {
    updatedRoster: roster.filter((member) => member.id !== memberId),
    removedMember: target,
  };
}

export function addStrangerToSpace(
  roster: SpaceMember[],
  totalPlayers: number,
  stranger: SoloPlayer,
  baseDivisionFeePkr: number,
  onlineAppFeePkr: number = SPOT_FILL_SURCHARGE_PKR,
): SpaceMember[] {
  if (roster.length >= totalPlayers) {
    return roster;
  }
  if (roster.some((member) => member.name === stranger.name)) {
    return roster;
  }
  return [
    ...roster,
    {
      id: `stranger-${stranger.id}`,
      name: stranger.name,
      isOriginalTeam: false,
      joinedVia: 'radius_alert',
      payOnlineToAppPkr: onlineAppFeePkr,
      payAtTurfPkr: baseDivisionFeePkr,
      distanceKm: stranger.distanceKm,
    },
  ];
}

export function calculateSpotFillBreakdown(
  hourlyFeePkr: number,
  totalPlayers: number,
  advanceDepositPkr: number = 1000,
  onlineFillFeePkr: number = SPOT_FILL_SURCHARGE_PKR,
): SpotFillBreakdown {
  const safePlayers = Math.max(1, Math.round(totalPlayers));
  const safeHourlyFee = Math.max(0, Math.round(hourlyFeePkr));
  const safeAdvance = Math.min(safeHourlyFee, Math.max(0, Math.round(advanceDepositPkr)));
  const safeOnlineFillFee = Math.max(0, Math.round(onlineFillFeePkr));

  const baseDivisionFeePkr = Math.round(safeHourlyFee / safePlayers);
  const strangerTotalCostPkr = baseDivisionFeePkr + safeOnlineFillFee;

  return {
    hourlyFeePkr: safeHourlyFee,
    totalPlayers: safePlayers,
    originalJoinOnlineFeePkr: 0,
    strangerOnlineAppFeePkr: safeOnlineFillFee,
    baseDivisionFeePkr,
    strangerTotalCostPkr,
    advanceDepositPkr: safeAdvance,
    remainingCashAtTurfPkr: safeHourlyFee - safeAdvance,
  };
}

export function filterNearbyPlayersByRadius(
  players: SoloPlayer[],
  radiusKm: RadiusOption,
): SoloPlayer[] {
  return players
    .filter((player) => player.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

export function calculateRevenueProjection(
  input: RevenueProjectionInput,
): RevenueProjectionResult {
  const partnerTurfs = Math.max(0, Math.round(input.partnerTurfs));
  const monthlyFilledSeats = Math.max(0, Math.round(input.monthlyFilledSeats));

  const turfPlanRevenuePkr = partnerTurfs * OWNER_SUBSCRIPTION_MONTHLY_PKR;
  const spotFillRevenuePkr = monthlyFilledSeats * SPOT_FILL_SURCHARGE_PKR;
  const totalMonthlyRevenuePkr = turfPlanRevenuePkr + spotFillRevenuePkr;

  return {
    partnerTurfs,
    monthlyFilledSeats,
    turfPlanRevenuePkr,
    spotFillRevenuePkr,
    totalMonthlyRevenuePkr,
    projectedAnnualRevenuePkr: totalMonthlyRevenuePkr * 12,
  };
}

export function validateWaitlistForm(
  input: WaitlistFormInput,
): WaitlistValidationResult {
  const errors: Partial<Record<keyof WaitlistFormInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name (min 2 characters).';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (!input.phone.trim()) {
    errors.phone = 'Mobile or WhatsApp number is required.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid 10 to 15 digit mobile number.';
  }

  if (input.cityArea.trim().length < 2) {
    errors.cityArea = 'Enter your city or area.';
  }

  const validRoles: WaitlistRole[] = ['player', 'turf_owner'];
  if (!validRoles.includes(input.role)) {
    errors.role = 'Select Player or Turf Owner.';
  }

  const validRadii: RadiusOption[] = [5, 10, 15];
  if (!validRadii.includes(input.preferredRadiusKm)) {
    errors.preferredRadiusKm = 'Select 5 km, 10 km, or 15 km.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-US')}`;
}
