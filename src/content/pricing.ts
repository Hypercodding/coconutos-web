/** Plan prices per person per month, from the design (pricing.py). Yearly = 10 × monthly. */
export const PRICES = {
  USD: [0, 18, 35, 60],
  PKR: [0, 1800, 3500, 5800],
  AED: [0, 66, 129, 219],
} as const;

export type Currency = keyof typeof PRICES;
export const CURRENCIES = Object.keys(PRICES) as Currency[];
export const PLAN_NAMES = ['Free', 'Starter', 'Pro', 'Business'] as const;

/** Where each plan's button goes: the top plan is "Talk to us" (contact); the rest start free. */
export function planHref(index: number, signUp: string) {
  return index === PLAN_NAMES.length - 1 ? '/contact' : signUp;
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
 * a string = a value key translated through Pricing.vals.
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
    ['Help centre', 'Email and WhatsApp', 'Email and WhatsApp', 'Priority'],
  ],
];
