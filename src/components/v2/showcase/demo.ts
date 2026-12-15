/**
 * The showcase demo's data: one shared, typed and deterministic state that every module reads, and
 * a pure reducer that is the only way to change it. Nothing here talks to a server, sends a message
 * or takes a payment; every "AI" text is a canned draft from the copy.
 */

export type ModuleId = 'today' | 'sales' | 'projects' | 'finance' | 'support' | 'portal';
export const MODULES: ModuleId[] = ['today', 'sales', 'projects', 'finance', 'support', 'portal'];

export const URLS: Record<ModuleId, string> = {
  today: 'studio.coconutos.app/today',
  sales: 'studio.coconutos.app/sales',
  projects: 'studio.coconutos.app/projects',
  finance: 'studio.coconutos.app/finance',
  support: 'studio.coconutos.app/support',
  portal: 'studio.coconutos.app/p/margalla',
};

export type Stage = 'new' | 'qualified' | 'quote' | 'contract' | 'won';
export const STAGES: Stage[] = ['new', 'qualified', 'quote', 'contract', 'won'];
/** Chance of winning by stage, for the weighted pipeline. */
const PROB: Record<Stage, number> = {
  new: 0.1,
  qualified: 0.25,
  quote: 0.5,
  contract: 0.8,
  won: 0,
};

export type DealId =
  'margalla' | 'saffron' | 'zara' | 'nimbus' | 'orbit' | 'indus' | 'cedar' | 'halcyon';
export type Source = 'whatsapp' | 'form' | 'email' | 'referral';

export interface DealInfo {
  id: DealId;
  ref: string;
  client: string;
  contact: string;
  value: number;
  /** Shown as the deal value; 0 means the client has not said yet. */
  src: Source;
}

export const DEALS: DealInfo[] = [
  {
    id: 'margalla',
    ref: 'L-0418',
    client: 'Margalla Properties',
    contact: 'Faisal Qureshi',
    value: 1_850_000,
    src: 'whatsapp',
  },
  {
    id: 'saffron',
    ref: 'L-0421',
    client: 'Saffron Hotels',
    contact: 'Rabia Siddiqui',
    value: 2_400_000,
    src: 'form',
  },
  {
    id: 'zara',
    ref: 'L-0422',
    client: 'Zara Textiles',
    contact: 'Omar Sheikh',
    value: 0,
    src: 'form',
  },
  {
    id: 'nimbus',
    ref: 'L-0409',
    client: 'Nimbus Health',
    contact: 'Dr Sana Malik',
    value: 1_500_000,
    src: 'referral',
  },
  {
    id: 'orbit',
    ref: 'L-0402',
    client: 'Orbit Logistics',
    contact: 'Kamran Butt',
    value: 3_100_000,
    src: 'email',
  },
  {
    id: 'indus',
    ref: 'Q-0092',
    client: 'Indus Foods',
    contact: 'Tariq Mehmood',
    value: 1_600_000,
    src: 'referral',
  },
  {
    id: 'cedar',
    ref: 'C-0031',
    client: 'Cedar Schools',
    contact: 'Mrs Farooqui',
    value: 2_900_000,
    src: 'email',
  },
  {
    id: 'halcyon',
    ref: 'C-0029',
    client: 'Halcyon Retail',
    contact: 'Ali Raza',
    value: 1_800_000,
    src: 'referral',
  },
];
export const deal = (id: DealId) => DEALS.find((d) => d.id === id)!;

export type MsId = 'discovery' | 'design' | 'build' | 'launch';
export const MILESTONES: { id: MsId; due: string; share: number }[] = [
  { id: 'discovery', due: '2026-12-28', share: 0 },
  { id: 'design', due: '2027-01-22', share: 0.3 },
  { id: 'build', due: '2027-03-05', share: 0 },
  { id: 'launch', due: '2027-03-19', share: 0.3 },
];
export type MsState = 'done' | 'active' | 'waiting' | 'upcoming';

export type InvStatus = 'draft' | 'sent' | 'received' | 'paid';
export interface MargallaInvoice {
  id: string;
  kind: 'deposit' | 'milestone';
  net: number;
  status: InvStatus;
}

export const QUOTE_NET = 1_850_000;
export const TAX = 0.16;
export const gross = (net: number) => Math.round(net * (1 + TAX));

export type TicketId = 't231' | 't229' | 't226' | 't318';
export type TicketState = 'open' | 'replied';

export interface DemoState {
  stage: Record<DealId, Stage>;
  owner: Record<DealId, string | null>;
  discount: 'pending' | 'approved' | 'declined';
  crescent: 'draft' | 'approved';
  contract: 'none' | 'clientSigned' | 'signed';
  /** Margalla's project P-0058: null until the contract is signed by both sides. */
  milestones: Record<MsId, MsState> | null;
  invoices: MargallaInvoice[];
  tickets: Partial<Record<TicketId, TicketState>>;
  /** Monotonic counter so the UI can tell one change from the next. */
  rev: number;
}

const OWNER = 'Ayesha';

/** The morning snapshot a visitor lands on: Margalla has signed and waits for Ayesha's countersignature. */
export function morning(): DemoState {
  return {
    stage: {
      margalla: 'contract',
      saffron: 'new',
      zara: 'new',
      nimbus: 'qualified',
      orbit: 'qualified',
      indus: 'quote',
      cedar: 'won',
      halcyon: 'won',
    },
    owner: {
      margalla: OWNER,
      saffron: null,
      zara: null,
      nimbus: 'Bilal',
      orbit: 'Bilal',
      indus: 'Bilal',
      cedar: OWNER,
      halcyon: OWNER,
    },
    discount: 'pending',
    crescent: 'draft',
    contract: 'clientSigned',
    milestones: null,
    invoices: [],
    tickets: { t231: 'open', t229: 'open', t226: 'replied' },
    rev: 0,
  };
}

/** Where the guided tour starts: the same morning, with Margalla's WhatsApp enquiry just in. */
export function journeyStart(): DemoState {
  const s = morning();
  return {
    ...s,
    stage: { ...s.stage, margalla: 'new' },
    owner: { ...s.owner, margalla: null },
    contract: 'none',
  };
}

export type Action =
  | { type: 'reset' }
  | { type: 'load'; state: DemoState }
  | { type: 'takeLead'; id: DealId }
  | { type: 'takeWebLeads' }
  | { type: 'advance'; id: DealId }
  | { type: 'sendQuote' }
  | { type: 'clientSign' }
  | { type: 'countersign' }
  | { type: 'discount'; ok: boolean }
  | { type: 'approveReminder' }
  | { type: 'milestone'; id: MsId }
  | { type: 'sendInvoice'; id: string }
  | { type: 'clientPay'; id: string }
  | { type: 'confirmPayment'; id: string }
  | { type: 'ask' }
  | { type: 'reply'; id: TicketId };

const DEPOSIT = 0.4;
const nextInvId = (s: DemoState) => `INV-${String(161 + s.invoices.length).padStart(4, '0')}`;

function signed(s: DemoState): DemoState {
  if (s.contract === 'signed') return s;
  return {
    ...s,
    contract: 'signed',
    stage: { ...s.stage, margalla: 'won' },
    owner: { ...s.owner, margalla: s.owner.margalla ?? OWNER },
    milestones: { discovery: 'active', design: 'upcoming', build: 'upcoming', launch: 'upcoming' },
    invoices: [
      { id: 'INV-0161', kind: 'deposit', net: Math.round(QUOTE_NET * DEPOSIT), status: 'draft' },
    ],
  };
}

function setInv(s: DemoState, id: string, from: InvStatus[], to: InvStatus): DemoState {
  const inv = s.invoices.find((i) => i.id === id);
  if (!inv || !from.includes(inv.status)) return s;
  return { ...s, invoices: s.invoices.map((i) => (i.id === id ? { ...i, status: to } : i)) };
}

/** Pure: same state and action, same result. An action that does not apply leaves the state as is. */
function apply(s: DemoState, a: Action): DemoState {
  switch (a.type) {
    case 'reset':
      return morning();
    case 'load':
      return a.state;
    case 'takeLead':
      if (s.owner[a.id]) return s;
      return {
        ...s,
        owner: { ...s.owner, [a.id]: OWNER },
        stage: s.stage[a.id] === 'new' ? { ...s.stage, [a.id]: 'qualified' } : s.stage,
      };
    case 'takeWebLeads':
      return apply(apply(s, { type: 'takeLead', id: 'saffron' }), { type: 'takeLead', id: 'zara' });
    case 'advance': {
      if (a.id === 'margalla') {
        const st = s.stage.margalla;
        if (st === 'new') return apply(s, { type: 'takeLead', id: 'margalla' });
        if (st === 'qualified') return apply(s, { type: 'sendQuote' });
        if (st === 'quote') return apply(s, { type: 'clientSign' });
        if (st === 'contract') return apply(s, { type: 'countersign' });
        return s;
      }
      const i = STAGES.indexOf(s.stage[a.id]);
      if (i >= STAGES.length - 1) return s;
      return {
        ...s,
        stage: { ...s.stage, [a.id]: STAGES[i + 1] },
        owner: { ...s.owner, [a.id]: s.owner[a.id] ?? OWNER },
      };
    }
    case 'sendQuote':
      if (s.stage.margalla !== 'qualified') return s;
      return { ...s, stage: { ...s.stage, margalla: 'quote' } };
    case 'clientSign':
      if (s.stage.margalla !== 'quote') return s;
      return { ...s, stage: { ...s.stage, margalla: 'contract' }, contract: 'clientSigned' };
    case 'countersign':
      if (s.contract !== 'clientSigned') return s;
      return signed(s);
    case 'discount':
      if (s.discount !== 'pending') return s;
      return { ...s, discount: a.ok ? 'approved' : 'declined' };
    case 'approveReminder':
      return { ...s, crescent: 'approved' };
    case 'milestone': {
      const m = s.milestones;
      if (!m || m[a.id] === 'done' || m[a.id] === 'upcoming') return s;
      const next: Record<MsId, MsState> = { ...m, [a.id]: 'done' };
      const i = MILESTONES.findIndex((x) => x.id === a.id);
      const after = MILESTONES[i + 1];
      // Design waits for the client's approval in their portal; the rest just start.
      if (after && next[after.id] === 'upcoming')
        next[after.id] = after.id === 'design' ? 'waiting' : 'active';
      const share = MILESTONES[i]!.share;
      const invoices = share
        ? [
            ...s.invoices,
            {
              id: nextInvId(s),
              kind: 'milestone' as const,
              net: Math.round(QUOTE_NET * share),
              status: 'draft' as const,
            },
          ]
        : s.invoices;
      return { ...s, milestones: next, invoices };
    }
    case 'sendInvoice':
      return setInv(s, a.id, ['draft'], 'sent');
    case 'clientPay':
      return setInv(s, a.id, ['sent'], 'received');
    case 'confirmPayment':
      return setInv(s, a.id, ['sent', 'received'], 'paid');
    case 'ask':
      if (s.tickets.t318) return s;
      return { ...s, tickets: { ...s.tickets, t318: 'open' } };
    case 'reply':
      if (s.tickets[a.id] !== 'open') return s;
      return { ...s, tickets: { ...s.tickets, [a.id]: 'replied' } };
  }
}

export function reducer(s: DemoState, a: Action): DemoState {
  const n = apply(s, a);
  return n === s ? s : { ...n, rev: s.rev + 1 };
}

/* ---------- Selectors: every number on screen comes from here, so modules never disagree. ---------- */

const BASE = { collected: 3_840_000, invoiced: 5_200_000, overdue: 1_120_000, projects: 8 };
const M = morning();
const weightOf = (s: DemoState) => DEALS.reduce((sum, d) => sum + d.value * PROB[s.stage[d.id]], 0);
const openOf = (s: DemoState) => DEALS.filter((d) => s.stage[d.id] !== 'won').length;
/** Deals not drawn on the board, sized so the morning reads PKR 11.6M across 23 open deals. */
const REST_WEIGHT = 11_600_000 - weightOf(M);
const REST_OPEN = 23 - openOf(M);

export function kpis(s: DemoState) {
  const billed = s.invoices.filter((i) => i.status !== 'draft');
  const paid = s.invoices.filter((i) => i.status === 'paid');
  const sum = (l: MargallaInvoice[]) => l.reduce((t, i) => t + gross(i.net), 0);
  const collected = BASE.collected + sum(paid);
  const invoiced = BASE.invoiced + sum(billed);
  return {
    collected,
    invoiced,
    outstanding: invoiced - collected,
    overdue: BASE.overdue,
    pipeline: REST_WEIGHT + weightOf(s),
    openDeals: REST_OPEN + openOf(s),
    projects: BASE.projects + (s.milestones ? 1 : 0),
  };
}

/** Today's to-do count: what still needs Ayesha. */
export function pending(s: DemoState) {
  return (
    (s.discount === 'pending' ? 1 : 0) +
    (s.contract === 'clientSigned' ? 1 : 0) +
    (s.crescent === 'draft' ? 1 : 0) +
    (s.tickets.t231 === 'open' ? 1 : 0) +
    (!s.owner.saffron || !s.owner.zara ? 1 : 0)
  );
}

export type BriefKey = 'lead' | 'quote' | 'clientSigned' | 'signed' | 'sent' | 'paid';
export function briefKey(s: DemoState): BriefKey {
  const dep = s.invoices.find((i) => i.kind === 'deposit');
  if (dep?.status === 'paid') return 'paid';
  if (dep && dep.status !== 'draft') return 'sent';
  if (s.contract === 'signed') return 'signed';
  if (s.contract === 'clientSigned') return 'clientSigned';
  if (s.stage.margalla === 'quote') return 'quote';
  return 'lead';
}

export type EventKey =
  | 'lead'
  | 'owner'
  | 'quote'
  | 'clientSigned'
  | 'signed'
  | 'project'
  | 'invoice'
  | 'paid'
  | 'ticket';
/** Margalla's record, newest last. */
export function history(s: DemoState): EventKey[] {
  const st = STAGES.indexOf(s.stage.margalla);
  const e: EventKey[] = ['lead'];
  if (s.owner.margalla) e.push('owner');
  if (st >= 2) e.push('quote');
  if (s.contract !== 'none') e.push('clientSigned');
  if (s.contract === 'signed') e.push('signed', 'project');
  const dep = s.invoices.find((i) => i.kind === 'deposit');
  if (dep && dep.status !== 'draft') e.push('invoice');
  if (dep?.status === 'paid') e.push('paid');
  if (s.tickets.t318) e.push('ticket');
  return e;
}

/* ---------- Formatting: digits stay Western in every language, as on the rest of the page. ---------- */

export const pkr = (n: number) => `PKR ${Math.round(n).toLocaleString('en-US')}`;
/** A short date in the page's language, with Western digits. */
export const day = (locale: string, iso: string) =>
  new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
export const pkrM = (n: number) => `PKR ${parseFloat((n / 1e6).toPrecision(3))}M`;

/* ---------- The guided tour: seven steps, each a fixed state, so Back and Next always agree. ---------- */

export interface TourStep {
  module: ModuleId;
  /** Which thing in the module to open (a deal, project, invoice or ticket). */
  focus?: string;
  /** The data-tour target to highlight. */
  target: string;
  /** Things that happen outside the team (the client signs, asks) before the step. */
  setup?: Action[];
  /** The human step the tour plays (or the visitor clicks). */
  act: Action;
}

export const TOUR: TourStep[] = [
  { module: 'sales', focus: 'margalla', target: 'take', act: { type: 'takeLead', id: 'margalla' } },
  { module: 'sales', focus: 'margalla', target: 'send-quote', act: { type: 'sendQuote' } },
  {
    module: 'today',
    target: 'countersign',
    setup: [{ type: 'clientSign' }],
    act: { type: 'countersign' },
  },
  {
    module: 'projects',
    focus: 'p58',
    target: 'ms-discovery',
    act: { type: 'milestone', id: 'discovery' },
  },
  {
    module: 'finance',
    focus: 'INV-0161',
    target: 'send-INV-0161',
    act: { type: 'sendInvoice', id: 'INV-0161' },
  },
  {
    module: 'finance',
    focus: 'INV-0161',
    target: 'pay-INV-0161',
    setup: [{ type: 'clientPay', id: 'INV-0161' }],
    act: { type: 'confirmPayment', id: 'INV-0161' },
  },
  {
    module: 'support',
    focus: 't318',
    target: 'reply-t318',
    setup: [{ type: 'ask' }],
    act: { type: 'reply', id: 't318' },
  },
];

/** The state at the start of step i (0-based), setup included, before its human action. */
export function tourState(i: number): DemoState {
  let s = journeyStart();
  for (let k = 0; k <= i && k < TOUR.length; k++) {
    const st = TOUR[k]!;
    for (const a of st.setup ?? []) s = apply(s, a);
    if (k < i) s = apply(s, st.act);
  }
  return { ...s, rev: 0 };
}

/** The state after the whole journey. */
export function tourEnd(): DemoState {
  return apply(tourState(TOUR.length - 1), TOUR[TOUR.length - 1]!.act);
}
