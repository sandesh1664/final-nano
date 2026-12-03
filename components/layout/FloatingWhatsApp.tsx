'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { whatsappUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/Icons';

const INTERACTIVE = 'a[href], button, input, select, textarea, label, summary, [role="slider"], [role="tab"], [role="button"], [tabindex]:not([tabindex="-1"])';

/**
 * Floating WhatsApp button that steps out of the way so it never covers a control:
 *  - hidden while the contact section, the footer or any [data-hide-floating] block is on screen,
 *  - hidden while a form field is focused (on-screen keyboard on mobile),
 *  - hidden before the visitor scrolls past the hero (the hero has its own WhatsApp CTA),
 *  - collision avoidance: if any link, button, field, tab or slider is underneath the button's
 *    resting position it fades out (and stops receiving clicks) until that spot is clear again.
 */
export function FloatingWhatsApp() {
  const [blocked, setBlocked] = useState(false);
  const [typing, setTyping] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [colliding, setColliding] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  // Re-bind on every route: the layout (and this button) persists across client navigations.
  useEffect(() => {
    setBlocked(false);
    const targets = Array.from(document.querySelectorAll<HTMLElement>('#contact, [data-hide-floating]'));
    const state = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => state.set(e.target, e.isIntersecting));
        setBlocked(Array.from(state.values()).some(Boolean));
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    targets.forEach((t) => io.observe(t));

    // Sample a 4×3 grid (edges included) over the button's resting box (offset* ignores the hide transform).
    let frame = 0;
    let clearTimer: ReturnType<typeof setTimeout> | undefined;
    const checkCollision = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const x0 = el.offsetLeft, y0 = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
      let hit = false;
      outer: for (const fx of [0.03, 0.36, 0.64, 0.97])
        for (const fy of [0.04, 0.5, 0.96]) {
          for (const under of document.elementsFromPoint(x0 + w * fx, y0 + h * fy)) {
            if (under === el || el.contains(under)) continue;
            if (under.closest(INTERACTIVE)) {
              hit = true;
              break outer;
            }
          }
        }
      if (hit) {
        clearTimeout(clearTimer);
        clearTimer = undefined;
        setColliding(true);
      } else if (!clearTimer) {
        // Re-appear only once the spot has stayed clear briefly (prevents flicker while scrolling).
        clearTimer = setTimeout(() => {
          clearTimer = undefined;
          setColliding(false);
        }, 160);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(checkCollision);
    };
    const onScroll = () => {
      setPastHero(window.scrollY > Math.min(window.innerHeight * 0.6, 520));
      schedule();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule);
    // Accordions / tabs change layout without scrolling.
    const onClick = () => setTimeout(schedule, 60);
    document.addEventListener('click', onClick);

    const isField = (el: EventTarget | null) => el instanceof HTMLElement && el.matches('input, textarea, select');
    const onFocusIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(clearTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('click', onClick);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, [pathname]);

  const visible = pastHero && !blocked && !typing && !colliding;
  return (
    <a
      ref={ref}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location="floating_button"
      data-floating-whatsapp
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      className={`group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-14 items-center gap-3 rounded-full bg-whatsapp pr-4 pl-4 text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)] ring-1 ring-white/30 transition-[opacity,transform] duration-300 sm:right-6 sm:bottom-6 lg:pr-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold lg:inline">WhatsApp us</span>
      <span className="sr-only lg:hidden">Chat with Nano Shield on WhatsApp</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
