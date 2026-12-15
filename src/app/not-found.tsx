import Link from 'next/link';
import './globals.css';

/** Fallback 404 for paths outside the localized site (e.g. unknown /api routes). */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center p-6">
        <main className="flex max-w-md flex-col gap-4">
          <p className="t-eyebrow m-0">404</p>
          <h1 className="t-h1 m-0 text-4xl">We could not find this page.</h1>
          <Link href="/" className="font-semibold text-olive underline underline-offset-4">
            Go to the home page
          </Link>
        </main>
      </body>
    </html>
  );
}
