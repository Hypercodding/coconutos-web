/**
 * Home hero intro: every timing, colour and coordinate in one place.
 *
 * The story: the three dots of the logo appear (three business problems), a line draws out of each
 * to its problem, then the shell closes around them and the mark becomes the real logo. The whole
 * intro is CSS animations whose delays come from here, switched on by `html[data-intro="play"]`;
 * without that attribute (repeat visit this session, reduced motion, no JS) the hero is simply in
 * its final state.
 */

/** Session key: the intro plays once per browser session. */
export const INTRO_KEY = 'cos-hero-intro';

export const HERO_COLORS = {
  bg: '#080A08',
  lime: '#C8F04A',
  text: '#F5F7F2',
  textMuted: '#A1A69D',
  /** The logo on dark: lime disc, off-white ring (as public/icon.svg in dark mode), ink dots. */
  ring: '#F5F7F2',
  dotInk: '#121A16',
} as const;

/** All times in milliseconds from the start of the intro. */
export const T = {
  /** Stage 2: the dots pop in one by one, in their final places. */
  dots: [200, 480, 760],
  dotDur: 560,
  /** Stage 3: one connector drawn out of each dot. */
  lines: [1200, 1340, 1480],
  lineDur: 560,
  /** Stage 4: each problem starts typing as its line lands. */
  typePerChar: 22,
  descAfter: 140,
  descDur: 420,
  /** Stage 5: the shell draws around the dots, then the disc fills and the dots turn ink. */
  shell: 2900,
  shellDur: 700,
  closeDur: 360,
  /** Lines and markers step back once the logo is whole; the problem text stays readable. */
  dimAt: 3900,
  dimDur: 600,
  /**
   * Stage 6: the promise, description and CTAs are on screen from the first paint (so they are the
   * page's Largest Contentful Paint at load, not at ~4s); they only settle up into place.
   */
  copyRise: 700,
} as const;

/** When the shell closes (disc fills, dots turn ink, one pulse). */
export const CLOSE_AT = T.shell + T.shellDur - 80;

/** Total length; the playback controller drops the intro attribute after this (final state). */
export const INTRO_TOTAL = T.dimAt + T.dimDur + 200;

/** A line lands (and its problem starts typing) at this time. */
export const lineEnd = (i: number) => T.lines[i]! + T.lineDur;

/**
 * Stage geometry, in the stage's own units (the desktop diagram is a 1000 × 400 box that scales
 * with its container). The logo is the brand mark from components/ui/Logo (viewBox 16 16 88 88,
 * ring r31 stroke 9, dots r7.5 at 60,49 / 49.5,66 / 70.5,66), drawn at LOGO_SCALE.
 */
export const STAGE = { w: 1000, h: 400 } as const;
export const LOGO_SCALE = 2.3;
export const LOGO_CENTER = { x: 500, y: 240 } as const;
/** Logo box: 88 logo units square. */
export const LOGO_BOX = 88 * LOGO_SCALE;

/** Logo-unit point → stage point. */
const at = (x: number, y: number) => ({
  x: LOGO_CENTER.x + (x - 60) * LOGO_SCALE,
  y: LOGO_CENTER.y + (y - 60) * LOGO_SCALE,
});

/** The mark's dots, in reveal order: top, bottom-left, bottom-right. */
export const DOTS = [at(60, 49), at(49.5, 66), at(70.5, 66)] as const;

/**
 * Connectors: each starts just outside its dot and runs to an endpoint beside its problem.
 * Top dot: straight up. Bottom dots: a short diagonal out of the shell, then level to the side.
 */
const r = 7.5 * LOGO_SCALE + 4;
const d = r / Math.SQRT2;
export const LINES = [
  { d: `M ${DOTS[0].x} ${DOTS[0].y - r} V 96`, end: { x: DOTS[0].x, y: 96 } },
  {
    d: `M ${DOTS[1].x - d} ${DOTS[1].y + d} L 420 316 H 296`,
    end: { x: 296, y: 316 },
  },
  {
    d: `M ${DOTS[2].x + d} ${DOTS[2].y + d} L 580 316 H 704`,
    end: { x: 704, y: 316 },
  },
] as const;

/** Percent of the stage box, for placing HTML (annotations, the logo) over the SVG. */
export const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
