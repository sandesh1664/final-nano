import Link from 'next/link';
import type { Crumb } from '@/lib/schema';

/** Visible breadcrumb trail. The matching BreadcrumbList JSON-LD is emitted by each page's graph. */
export function Breadcrumbs({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={tone === 'light' ? 'text-gold-light' : 'text-gold-dark'}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className={tone === 'light' ? 'text-ivory/75 hover:text-ivory' : 'text-ink/70 hover:text-navy-900'}>
                    {c.name}
                  </Link>
                  <span aria-hidden="true" className={tone === 'light' ? 'text-ivory/40' : 'text-ink/40'}>
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
