import Link from 'next/link';
import type { Metadata } from 'next';
import { SERVICES } from '@/lib/content/services';
import { WhatsAppLink } from '@/components/ui/ContactLinks';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | Nano Shield' },
  description: 'The page you were looking for could not be found.',
  robots: { index: false, follow: true },
};

/** Custom 404 — Next.js serves this with an HTTP 404 status. */
export default function NotFound() {
  return (
    <section className="container-page py-24 text-center sm:py-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-5xl sm:text-6xl">We couldn’t find that page</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-ink/75">
        The page may have moved or the link may be incorrect. Try one of the pages below, or contact us and we will help.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-navy min-h-12 px-6 text-sm">Back to home</Link>
        <Link href="/services" className="btn-outline-dark min-h-12 px-6 text-sm">View services</Link>
        <WhatsAppLink ctaLocation="404" className="min-h-12 px-6 text-sm">WhatsApp us</WhatsAppLink>
      </div>
      <nav aria-label="Popular services" className="mx-auto mt-14 max-w-2xl">
        <h2 className="text-2xl">Popular services</h2>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="text-navy-800 underline decoration-gold underline-offset-4 hover:text-gold-dark">{s.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
