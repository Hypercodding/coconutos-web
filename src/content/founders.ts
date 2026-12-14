/**
 * The three founders, shown in the closing band and on Contact and Design partners.
 * `photo` is optional: add a square image (at least 400 × 400 px) to public/founders/ and set the
 * path here, e.g. '/founders/tahir.jpg'. Without one, the initials are shown.
 */
export type Founder = {
  name: string;
  initials: string;
  /** Key of the role in the Footer messages (r1, r2, r3). */
  role: 'r1' | 'r2' | 'r3';
  photo?: string;
  /**
   * Public profiles (LinkedIn first). They become Person.sameAs in the site's structured data,
   * which helps search engines and AI assistants connect the founders to Coconut OS.
   */
  links?: string[];
};

export const FOUNDERS: Founder[] = [
  { name: 'Tahir Bhatti', initials: 'TB', role: 'r1' },
  { name: 'Muhammad Hammad', initials: 'MH', role: 'r2', photo: '/founders/hammad.jpg' },
  { name: 'Khaleeq Marth', initials: 'KM', role: 'r3' },
];
