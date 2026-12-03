/**
 * Smooth in-page navigation for the one-page layout. Respects prefers-reduced-motion,
 * keeps the URL hash in sync and moves keyboard focus to the target section.
 * Returns false when the target is not on the current page (let the browser navigate).
 */
export function scrollToSection(id: string): boolean {
  if (typeof window === 'undefined' || window.location.pathname !== '/') return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
  } else {
    const el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior, block: 'start' });
    // Focus for keyboard and screen-reader users, without a second jump.
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  history.replaceState(null, '', id === 'home' ? '/' : `#${id}`);
  return true;
}

/** Click handler for <a href="/#id"> links. */
export function onSectionLinkClick(e: React.MouseEvent<HTMLAnchorElement>, id: string, after?: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  if (scrollToSection(id)) {
    e.preventDefault();
    after?.();
  }
}
