import type { ChatMessage, NearbyTurf, SoloPlayer } from '../utils/turfLogic';

export const ASSETS = {
  heroTurf: '/src/assets/images/hero_indoor_turf_1797523457142.jpg',
} as const;

export const USER_ROLES = [
  {
    role: 'Player',
    summary: 'Discover nearby indoor turfs, message owners to book, join Spaces via link, and receive 5–15 km open-spot alerts.',
    points: [
      'Chat directly with Turf Owners to confirm slots.',
      'Original squad joins the Space link for PKR 0 online and pays their split at the turf.',
      'Nearby players filling an empty spot pay PKR 100 online to TurfFill + their equal match share at the turf.',
    ],
  },
  {
    role: 'Turf Owner',
    summary: 'List your indoor arena on TurfFill, collect optional advance deposits to your own account, and open a Space per booking.',
    points: [
      'Register turf details, hourly rates, and advance account (JazzCash / EasyPaisa / Bank).',
      'Confirm bookings via in-app chat and generate a Space + shareable link.',
      'Collect full cash balance physically on-site with zero no-show dropouts.',
    ],
  },
] as const;

export const NEARBY_TURFS: NearbyTurf[] = [
  {
    id: 'turf-dha',
    spaceCode: 'kickoff-dha-9pm',
    name: 'KickOff Arena DHA',
    ownerName: 'Salman Arif',
    area: 'DHA Phase 6, Lahore',
    sport: 'Indoor Futsal',
    format: '5v5 · 10 Players',
    distanceKm: 1.8,
    hourlyFeePkr: 6000,
    totalPlayers: 10,
    slotLabel: 'Tonight · 9:00 PM – 10:00 PM',
    ownerAccount: {
      method: 'JazzCash / Meezan Bank',
      accountTitle: 'Salman Arif (KickOff Arena)',
      accountNumber: '0300-4455667',
      advanceAmountPkr: 1000,
    },
    sampleTeamNames: [
      'Hamza Tariq (Captain)',
      'Ali Hassan',
      'Omar Farooq',
      'Saifullah Khan',
      'Zeeshan Malik',
      'Fahad Mirza',
      'Taha Siddiqui',
      'Raza Javed',
      'Hassan Raza',
      'Arslan Butt',
    ],
  },
  {
    id: 'turf-gulberg',
    spaceCode: 'pitchbox-gulberg-1030pm',
    name: 'PitchBox Indoor Turf',
    ownerName: 'Kamran Sheikh',
    area: 'Gulberg III, Lahore',
    sport: 'Box Cricket',
    format: '6v6 · 12 Players',
    distanceKm: 4.3,
    hourlyFeePkr: 6000,
    totalPlayers: 12,
    slotLabel: 'Tonight · 10:30 PM – 11:30 PM',
    ownerAccount: {
      method: 'EasyPaisa',
      accountTitle: 'Kamran Sheikh (PitchBox)',
      accountNumber: '0345-8822109',
      advanceAmountPkr: 1500,
    },
    sampleTeamNames: [
      'Bilal Mansoor (Captain)',
      'Usama Noor',
      'Shayan Ahmed',
      'Hammad Iqbal',
      'Talha Riaz',
      'Adeel Shah',
      'Noman Tariq',
      'Muneeb Ali',
      'Junaid Akram',
      'Sarmad Aziz',
      'Waleed Raza',
      'Danish Qadir',
    ],
  },
  {
    id: 'turf-johar',
    spaceCode: 'northline-jt-8pm',
    name: 'Northline Turf Dome',
    ownerName: 'Imran Yousaf',
    area: 'Johar Town, Lahore',
    sport: 'Indoor Futsal',
    format: '7v7 · 14 Players',
    distanceKm: 8.6,
    hourlyFeePkr: 8400,
    totalPlayers: 14,
    slotLabel: 'Tomorrow · 8:00 PM – 9:00 PM',
    ownerAccount: {
      method: 'HBL / Raast',
      accountTitle: 'Imran Yousaf',
      accountNumber: '0321-7711290',
      advanceAmountPkr: 1500,
    },
    sampleTeamNames: [
      'Murtaza Ali (Captain)',
      'Ahsan Raza',
      'Shahzaib Khan',
      'Faraz Ahmed',
      'Salman Zafar',
      'Huzaifa Butt',
      'Umer Hayat',
      'Zainul Abideen',
      'Rameez Raja',
      'Ibrahim Tariq',
      'Subhan Malik',
      'Maaz Qureshi',
      'Awais Nadeem',
      'Kamil Shah',
    ],
  },
];

export const INITIAL_CHAT_BY_TURF: Record<string, ChatMessage[]> = {
  'turf-dha': [
    {
      id: 'c1',
      sender: 'player',
      text: 'Salam! Is the 9:00 PM – 10:00 PM futsal slot free tonight?',
      time: '6:12 PM',
    },
    {
      id: 'c2',
      sender: 'owner',
      text: 'Walaikum Salam. Yes, PKR 6,000/hr. Send PKR 1,000 advance to my JazzCash above — remaining PKR 5,000 cash at turf.',
      time: '6:14 PM',
    },
    {
      id: 'c3',
      sender: 'owner',
      text: 'Advance received! I created your Space (turffill.app/space/kickoff-dha-9pm). Share the link with your squad.',
      time: '6:19 PM',
    },
  ],
  'turf-gulberg': [
    {
      id: 'g1',
      sender: 'player',
      text: 'Hi, can we book the 10:30 PM box cricket court tonight?',
      time: '7:05 PM',
    },
    {
      id: 'g2',
      sender: 'owner',
      text: 'Available. PKR 1,500 advance on EasyPaisa to confirm, rest cash at arrival. Your Space link is live!',
      time: '7:08 PM',
    },
  ],
  'turf-johar': [
    {
      id: 'j1',
      sender: 'player',
      text: 'Looking for tomorrow 8:00 PM 7v7 futsal slot.',
      time: '5:30 PM',
    },
    {
      id: 'j2',
      sender: 'owner',
      text: 'Booked! Advance goes to my Raast/HBL account, balance physically at the turf. Space link is ready.',
      time: '5:33 PM',
    },
  ],
};

export const SOLO_PLAYERS_POOL: SoloPlayer[] = [
  { id: 'p1', name: 'Zain Abbas', position: 'Midfielder', distanceKm: 1.4, etaMinutes: 6, angleDeg: 35 },
  { id: 'p2', name: 'Bilal Raza', position: 'Keeper', distanceKm: 3.1, etaMinutes: 10, angleDeg: 148 },
  { id: 'p3', name: 'Usman Farooq', position: 'All-Rounder', distanceKm: 4.6, etaMinutes: 13, angleDeg: 255 },
  { id: 'p4', name: 'Saad Qureshi', position: 'Winger', distanceKm: 6.8, etaMinutes: 17, angleDeg: 85 },
  { id: 'p5', name: 'Daniyal Mehmood', position: 'Forward', distanceKm: 9.2, etaMinutes: 21, angleDeg: 312 },
  { id: 'p6', name: 'Haris Siddiqui', position: 'Defender', distanceKm: 12.4, etaMinutes: 26, angleDeg: 205 },
  { id: 'p7', name: 'Taimoor Ali', position: 'Batter', distanceKm: 14.3, etaMinutes: 29, angleDeg: 12 },
];

export interface DiscoveryQuestion {
  number: string;
  label: 'Why?' | 'What?' | 'How?';
  question: string;
  insight: string;
}

export const DISCOVERY_QUESTIONS: DiscoveryQuestion[] = [
  {
    number: '01.',
    label: 'Why?',
    question: 'Why do 1 in 4 local indoor turf games collapse in the final two hours?',
    insight:
      'One late dropout breaks the squad and spikes everyone’s cash split — while nearby players have no way to know a spot just opened minutes away.',
  },
  {
    number: '02.',
    label: 'What?',
    question: 'What if every booked turf slot lived in a live Space that alerted nearby players when someone left?',
    insight:
      'Players book via in-app chat with the Turf Owner. The owner opens a Space with a join link for the team. If anyone leaves, nearby players (5–15 km) get notified immediately.',
  },
  {
    number: '03.',
    label: 'How?',
    question: 'How does this fit Pakistan’s cash-first turf culture while still earning cleanly?',
    insight:
      'Original teammates join the Space free online and settle their match fee physically at the turf (with optional advance direct to the owner). Nearby fill-ins pay just PKR 100 online to TurfFill to claim the open seat, then pay their normal equal share at the turf.',
  },
];

export interface ThreeIPanel {
  step: string;
  title: 'Idea' | 'Implementation' | 'Impact';
  summary: string;
  details: string[];
  highlightLabel: string;
  highlightValue: string;
}

export const THREE_I_PANELS: ThreeIPanel[] = [
  {
    step: '01.',
    title: 'Idea',
    summary:
      'A two-role app connecting Players and Turf Owners through booking chat, owner-created Spaces, and automatic 5–15 km dropout alerts.',
    details: [
      'Players chat with Turf Owners to book slots and send optional advance directly to the owner’s account.',
      'Turf Owners open a Space per time slot with a shareable join link for the original squad.',
      'Original squad joins free online and pays at the turf; nearby replacements pay PKR 100 online to TurfFill to claim the spot + their equal share at the turf.',
    ],
    highlightLabel: 'Core Mechanism',
    highlightValue: 'Booking Chat → Owner Space → Nearby Fill (PKR 100 to App)',
  },
  {
    step: '02.',
    title: 'Implementation',
    summary:
      'Start hyper-local across high-density Lahore indoor arenas so every 5 km alert fills an empty spot in under 10 minutes.',
    details: [
      'Weeks 1–4: Onboard 15 indoor turf owners with profiles, saved advance accounts, and Space creation.',
      'Weeks 5–8: Acquire 1,500 local players via university sports groups and evening turf communities.',
      'Months 3–6: Scale automated PKR 100 in-app seat-claim payments (JazzCash / EasyPaisa / Raast) and 5 → 10 → 15 km smart alerts.',
    ],
    highlightLabel: '90-Day Pilot Scope',
    highlightValue: '15 Partner Turfs · 1,500 Local Players',
  },
  {
    step: '03.',
    title: 'Impact',
    summary:
      'Eliminates last-minute cancellations, keeps turf owners’ prime slots full, and unlocks effortless pickup play for solo athletes.',
    details: [
      'Teams play full squads without absorbing extra per-player costs.',
      'Turf owners protect evening revenue without chasing manual replacements.',
      'Solo players join nearby matches on demand without needing a 10-person group.',
    ],
    highlightLabel: 'Measurable Impact (90-Day Target)',
    highlightValue: '78% reduction in last-minute match cancellations',
  },
];

export type InnovationTypeKey =
  | 'incremental'
  | 'radical'
  | 'disruptive'
  | 'architectural';

export interface InnovationTypeInfo {
  key: InnovationTypeKey;
  title: string;
  shortDefinition: string;
  isTurfFillCategory: boolean;
  marketExample: string;
  turfFillAnalysis: string;
  componentSummary: { label: string; value: string }[];
}

export const INNOVATION_TYPES: InnovationTypeInfo[] = [
  {
    key: 'architectural',
    title: 'Architectural',
    shortDefinition:
      'Reconfigures existing, proven tools into a new system linkage that connects previously isolated groups.',
    isTurfFillCategory: true,
    marketExample:
      'Uber wiring existing GPS smartphones and idle local cars into real-time dispatch.',
    turfFillAnalysis:
      'TurfFill is Architectural Innovation. Direct chat, invite links, and GPS proximity alerts already exist independently — TurfFill re-architects them into a single Space loop. A turf owner creates a Space per booked slot, the original squad joins free via link, and any exit triggers a 5–15 km alert where a nearby player pays PKR 100 online to TurfFill to claim the seat and settles their equal match share at the turf.',
    componentSummary: [
      { label: 'Core Components', value: 'Existing (In-App Chat, Space Links, GPS Alerts)' },
      { label: 'System Architecture', value: 'New (Owner Space → Auto 5–15 km Dropout Fill)' },
      { label: 'Fit for TurfFill', value: 'Primary classification — new coordination layer without heavy hardware' },
    ],
  },
  {
    key: 'incremental',
    title: 'Incremental',
    shortDefinition:
      'Small refinements to an existing workflow without changing the underlying model.',
    isTurfFillCategory: false,
    marketExample:
      'Adding a price filter to an existing venue directory.',
    turfFillAnalysis:
      'Not Incremental: Digitizing turf phone numbers alone would be incremental. Turning every booked slot into a live Space that auto-recruits nearby strangers (+PKR 100) changes how matches survive dropouts.',
    componentSummary: [
      { label: 'Core Components', value: 'Existing' },
      { label: 'System Architecture', value: 'Unchanged' },
      { label: 'Why Not TurfFill', value: 'Misses the automated Space dropout-fill network' },
    ],
  },
  {
    key: 'radical',
    title: 'Radical',
    shortDefinition:
      'Breakthrough scientific or technological invention that creates an entirely new industry.',
    isTurfFillCategory: false,
    marketExample:
      'Solid-state batteries or autonomous robotics.',
    turfFillAnalysis:
      'Not Radical: TurfFill needs zero speculative R&D or proprietary hardware. It executes fast by linking familiar mobile behaviors around real local sports habits.',
    componentSummary: [
      { label: 'Core Components', value: 'Brand New Deep-Tech Breakthrough' },
      { label: 'System Architecture', value: 'New' },
      { label: 'Why Not TurfFill', value: 'Uses proven mobile rails rather than new scientific inventions' },
    ],
  },
  {
    key: 'disruptive',
    title: 'Disruptive',
    shortDefinition:
      'Enters the low end of a mature market with a cheaper substitute that displaces incumbents.',
    isTurfFillCategory: false,
    marketExample:
      'Streaming platforms displacing legacy cable TV over a decade.',
    turfFillAnalysis:
      'Not Disruptive: Local indoor turfs still run on phone calls and WhatsApp — there is no entrenched digital incumbent being undercut. TurfFill partners directly with arena owners to protect their cash flow.',
    componentSummary: [
      { label: 'Core Components', value: 'Lower-Cost Substitute' },
      { label: 'Market Target', value: 'Displaces Entrenched Incumbents' },
      { label: 'Why Not TurfFill', value: 'Empowers existing turf owners rather than replacing them' },
    ],
  },
];

export interface TeamMember {
  name: string;
  initials: string;
  focus: string;
}

export const FOUNDING_TEAM = {
  classification: 'Entrepreneurs' as const,
  headline: 'Five student founders acting as Entrepreneurs — building TurfFill from zero',
  whyEntrepreneurs:
    'We act as Entrepreneurs — not Intrapreneurs or Managers — because we identified a firsthand local coordination failure across indoor turfs and are building an independent venture from scratch. Rather than working inside an existing sports corporation (Intrapreneur) or maintaining an established arena’s routine schedule (Manager), our five-member team owns the product architecture, turf onboarding, and early market risk.',
  members: [
    { name: 'Rana Kabeer', initials: 'RK', focus: 'Product Vision & Space Architecture' },
    { name: 'Rehan Khalid', initials: 'RK', focus: 'Turf Owner Partnerships & Ops' },
    { name: 'Naseeb Ullah', initials: 'NU', focus: 'Frontend & Mobile Experience' },
    { name: 'Talal Haider', initials: 'TH', focus: 'Growth & Nearby Alerts' },
    { name: 'Sami Ullah', initials: 'SU', focus: 'Backend Systems & Verification' },
  ] satisfies TeamMember[],
  roleComparison: [
    {
      role: 'Entrepreneur',
      active: true,
      note: 'Creates a new independent venture from scratch, validates local demand, and assumes early risk.',
    },
    {
      role: 'Intrapreneur',
      active: false,
      note: 'Builds new products inside an existing company using corporate budgets and distribution.',
    },
    {
      role: 'Manager',
      active: false,
      note: 'Optimizes predictable day-to-day operations for an already proven business.',
    },
  ],
};
