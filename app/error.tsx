'use client';

import Link from 'next/link';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-page py-24 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">Sorry, this page could not load</h1>
      <p className="mx-auto mt-4 max-w-xl text-ink/75">Please try again. If the problem continues, contact us on WhatsApp at +971 52 512 5623.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-navy min-h-12 px-6 text-sm">Try again</button>
        <Link href="/" className="btn-outline-dark min-h-12 px-6 text-sm">Back to home</Link>
      </div>
    </section>
  );
}
