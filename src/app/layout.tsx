import type { ReactNode } from 'react';
import './globals.css';
import './v2.css';

// The <html> element lives in app/[locale]/layout.tsx (it needs lang and dir) and in the Studio layout.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
