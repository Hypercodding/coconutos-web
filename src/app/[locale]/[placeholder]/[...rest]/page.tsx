import { notFound } from 'next/navigation';

/** Any deeper unknown path renders the localized 404. */
export default function CatchAll() {
  notFound();
}
