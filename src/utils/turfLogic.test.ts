import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addStrangerToSpace,
  calculateRevenueProjection,
  calculateSpotFillBreakdown,
  createInitialSpaceRoster,
  filterNearbyPlayersByRadius,
  formatPKR,
  generateSpaceLink,
  removeMemberFromSpace,
  validateWaitlistForm,
  type NearbyTurf,
  type SoloPlayer,
} from './turfLogic';

const SAMPLE_TURF: NearbyTurf = {
  id: 'turf-test',
  spaceCode: 'dha-9pm-k48',
  name: 'KickOff Arena DHA',
  ownerName: 'Salman Arif',
  area: 'DHA Phase 6, Lahore',
  sport: 'Indoor Futsal',
  format: '5v5 · 10 Players',
  distanceKm: 1.8,
  hourlyFeePkr: 6000,
  totalPlayers: 4,
  slotLabel: 'Tonight · 9:00 PM',
  ownerAccount: {
    method: 'JazzCash',
    accountTitle: 'Salman Arif',
    accountNumber: '0300-4455667',
    advanceAmountPkr: 1000,
  },
  sampleTeamNames: ['Hamza', 'Ali', 'Omar', 'Farhan'],
};

test('generateSpaceLink formats clean shareable Space URLs', () => {
  assert.equal(generateSpaceLink('dha-9pm-k48'), 'turffill.app/space/dha-9pm-k48');
  assert.equal(generateSpaceLink('  GULBERG 10PM! '), 'turffill.app/space/gulberg10pm');
});

test('calculateSpotFillBreakdown splits PKR 100 online app fee for strangers and equal cash share at turf', () => {
  const result = calculateSpotFillBreakdown(6000, 10, 1000);
  assert.equal(result.originalJoinOnlineFeePkr, 0);
  assert.equal(result.strangerOnlineAppFeePkr, 100);
  assert.equal(result.baseDivisionFeePkr, 600);
  assert.equal(result.strangerTotalCostPkr, 700);
  assert.equal(result.advanceDepositPkr, 1000);
  assert.equal(result.remainingCashAtTurfPkr, 5000);
});

test('Space lifecycle: original squad joins free online, nearby stranger pays PKR 100 online to app + equal split at turf', () => {
  const initial = createInitialSpaceRoster(SAMPLE_TURF);
  assert.equal(initial.length, 4);
  assert.equal(initial[0].payOnlineToAppPkr, 0);
  assert.equal(initial[0].payAtTurfPkr, 1500);

  const { updatedRoster, removedMember } = removeMemberFromSpace(initial, initial[3].id);
  assert.equal(removedMember?.name, 'Farhan');
  assert.equal(updatedRoster.length, 3);

  const stranger: SoloPlayer = {
    id: 's1',
    name: 'Zain Abbas',
    position: 'Midfielder',
    distanceKm: 2.1,
    etaMinutes: 7,
    angleDeg: 40,
  };

  const breakdown = calculateSpotFillBreakdown(SAMPLE_TURF.hourlyFeePkr, SAMPLE_TURF.totalPlayers, 1000);
  const afterJoin = addStrangerToSpace(
    updatedRoster,
    SAMPLE_TURF.totalPlayers,
    stranger,
    breakdown.baseDivisionFeePkr,
    breakdown.strangerOnlineAppFeePkr,
  );

  assert.equal(afterJoin.length, 4);
  assert.equal(afterJoin[3].name, 'Zain Abbas');
  assert.equal(afterJoin[3].payOnlineToAppPkr, 100);
  assert.equal(afterJoin[3].payAtTurfPkr, 1500);
  assert.equal(afterJoin[3].joinedVia, 'radius_alert');
});

test('filterNearbyPlayersByRadius filters and sorts players within 5, 10, and 15 km', () => {
  const pool: SoloPlayer[] = [
    { id: '1', name: 'A', position: 'Mid', distanceKm: 8.4, etaMinutes: 16, angleDeg: 45 },
    { id: '2', name: 'B', position: 'Fwd', distanceKm: 2.1, etaMinutes: 6, angleDeg: 110 },
    { id: '3', name: 'C', position: 'GK', distanceKm: 13.7, etaMinutes: 24, angleDeg: 215 },
    { id: '4', name: 'D', position: 'Def', distanceKm: 4.9, etaMinutes: 11, angleDeg: 310 },
  ];

  assert.deepEqual(filterNearbyPlayersByRadius(pool, 5).map((p) => p.id), ['2', '4']);
  assert.deepEqual(filterNearbyPlayersByRadius(pool, 10).map((p) => p.id), ['2', '4', '1']);
  assert.deepEqual(filterNearbyPlayersByRadius(pool, 15).map((p) => p.id), ['2', '4', '1', '3']);
});

test('calculateRevenueProjection computes turf plans and PKR 100 filled seat fees cleanly', () => {
  const result = calculateRevenueProjection({
    partnerTurfs: 10,
    monthlyFilledSeats: 300,
  });

  assert.equal(result.turfPlanRevenuePkr, 35000);
  assert.equal(result.spotFillRevenuePkr, 30000);
  assert.equal(result.totalMonthlyRevenuePkr, 65000);
  assert.equal(result.projectedAnnualRevenuePkr, 780000);
});

test('validateWaitlistForm validates required fields for Player and Turf Owner roles', () => {
  const invalid = validateWaitlistForm({
    fullName: ' ',
    email: 'bad',
    phone: '123',
    cityArea: '',
    role: 'player',
    preferredRadiusKm: 5,
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.cityArea);

  const valid = validateWaitlistForm({
    fullName: 'Rehan Khalid',
    email: 'rehan@example.com',
    phone: '+92 300 4128890',
    cityArea: 'DHA Lahore',
    role: 'turf_owner',
    preferredRadiusKm: 10,
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatPKR formats currency strings cleanly', () => {
  assert.equal(formatPKR(6000), 'PKR 6,000');
  assert.equal(formatPKR(100), 'PKR 100');
});
