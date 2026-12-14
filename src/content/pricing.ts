/**
 * Plan prices per person per month (approved v2 pricing page). The one place the numbers live:
 * the pricing page, its JSON-LD offers, the home plan cards and /llms.txt all read from here.
 * Paying yearly costs 10 × the monthly price (two months free).
 */
export const PRICES = {
  USD: [0, 18, 35, 60],
  PKR: [0, 1800, 3500, 5800],
  AED: [0, 66, 129, 219],
} as const;

/** USD per person per month when billed yearly, as shown on the page (10 × monthly ÷ 12, rounded). */
export const YEARLY_USD = [0, 15, 29, 50] as const;

/** Months paid for when billed yearly. */
export const YEARLY_MONTHS = 10;

export type Currency = keyof typeof PRICES;
export const CURRENCIES = Object.keys(PRICES) as Currency[];
export const PLAN_NAMES = ['Free', 'Starter', 'Pro', 'Business'] as const;
/** The plan most teams pick (Pro): highlighted in the cards and the compare table. */
export const POPULAR_PLAN = 2;

/** Where each plan's button goes: the top plan is "Talk to us" (contact); the rest start free. */
export function planHref(index: number, signUp: string) {
  return index === PLAN_NAMES.length - 1 ? '/contact' : signUp;
}

/** Per person per month, for monthly or yearly billing. */
export function perMonth(cur: Currency, index: number, yearly: boolean) {
  const m = PRICES[cur][index] ?? 0;
  if (!yearly) return m;
  return cur === 'USD' ? (YEARLY_USD[index] ?? 0) : (m * YEARLY_MONTHS) / 12;
}

/** Per person per year when billed yearly. */
export function perYear(cur: Currency, index: number) {
  return (PRICES[cur][index] ?? 0) * YEARLY_MONTHS;
}

/** Numbers stay in Western digits in every language (spec), so formatting uses en-US. */
export function formatPrice(cur: Currency, n: number) {
  return `${pricePrefix(cur)}${Math.round(n).toLocaleString('en-US')}`;
}

/** What goes before the number: "$" for USD, "PKR " / "AED " otherwise. */
export function pricePrefix(cur: Currency) {
  return cur === 'USD' ? '$' : `${cur} `;
}

/**
 * Feature comparison matrix (rows match the "groups" in messages). 1 = included, 0 = not,
 * a string = a value key translated through PricingV2.vals.
 */
export const MATRIX: (0 | 1 | string)[][][] = [
  [
    [0, 1, 1, 1],
    [1, 1, 1, 1],
    [0, 1, 1, 1],
    [0, 0, 1, 1],
  ],
  [
    [0, 1, 1, 1],
    [1, 1, 1, 1],
    [0, 1, 1, 1],
    [0, 0, 1, 1],
  ],
  [
    [1, 1, 1, 1],
    [0, 1, 1, 1],
    [0, 0, 1, 1],
    [0, 0, 1, 1],
  ],
  [
    [0, 1, 1, 1],
    [0, 1, 1, 1],
    ['Basic', 'Standard', 'Extended', 'Extended'],
    [0, 0, 1, 1],
  ],
  [
    [1, 1, 1, 1],
    ['Fixed', 'Fixed', 'Fixed', 'Custom'],
    [0, 0, 1, 1],
    ['Help', 'EW', 'EW', 'Priority'],
  ],
];
