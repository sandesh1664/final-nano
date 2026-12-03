'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Img = { src: string; alt: string; label?: string };

/**
 * Accessible before/after comparison.
 *  - Mouse & touch: drag anywhere (or tap) to move the champagne-gold divider. touch-action: pan-y
 *    keeps vertical page scrolling working on phones.
 *  - Keyboard: the handle is a WAI-ARIA slider (←/→, Shift for bigger steps, Home/End, PageUp/PageDown).
 *  - Both images share one aspect-ratio box, so they are never distorted.
 */
export function CompareSlider({ before, after, title, priority = false }: { before: Img; after: Img; title: string; priority?: boolean }) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const moved = useRef(false);

  // Reset to the middle when the comparison changes.
  useEffect(() => setPos(50), [before.src]);

  const fromClientX = useCallback((clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, Math.round(pct * 10) / 10)));
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    startX.current = e.clientX;
    moved.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (e.pointerType === 'mouse') fromClientX(e.clientX);
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    if (Math.abs(e.clientX - startX.current) > 3) moved.current = true;
    fromClientX(e.clientX);
  }
  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    // A tap (touch without horizontal movement) jumps the divider to that point.
    if (dragging && e.pointerType !== 'mouse' && !moved.current) fromClientX(e.clientX);
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 10 : 2;
    const map: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      PageDown: pos - 10,
      PageUp: pos + 10,
      Home: 0,
      End: 100,
    };
    if (e.key in map) {
      e.preventDefault();
      setPos(Math.min(100, Math.max(0, map[e.key])));
    }
  }

  const beforeLabel = before.label ?? 'Before';
  const afterLabel = after.label ?? 'After';

  return (
    <div
      ref={boxRef}
      data-compare
      className={`relative aspect-[3/2] w-full touch-pan-y overflow-hidden bg-sand select-none ${dragging ? 'cursor-grabbing' : 'cursor-ew-resize'}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => setDragging(false)}
    >
      {/* AFTER = base layer (right side) */}
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(min-width: 1536px) 900px, (min-width: 1024px) 60vw, 100vw"
        className="pointer-events-none object-cover"
        priority={priority}
        draggable={false}
      />
      {/* BEFORE = clipped top layer (left side) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden={pos === 0 ? true : undefined}>
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes="(min-width: 1536px) 900px, (min-width: 1024px) 60vw, 100vw"
          className="pointer-events-none object-cover"
          priority={priority}
          draggable={false}
        />
      </div>

      {/* Labels */}
      <span
        className={`pointer-events-none absolute top-3 left-3 rounded-full bg-navy-950/75 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] text-ivory uppercase backdrop-blur-sm transition-opacity sm:top-4 sm:left-4 sm:text-xs ${pos < 14 ? 'opacity-0' : 'opacity-100'}`}
      >
        {beforeLabel}
      </span>
      <span
        className={`pointer-events-none absolute top-3 right-3 rounded-full bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] text-navy-900 uppercase backdrop-blur-sm transition-opacity sm:top-4 sm:right-4 sm:text-xs ${pos > 86 ? 'opacity-0' : 'opacity-100'}`}
      >
        {afterLabel}
      </span>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-gold shadow-[0_0_0_1px_rgba(16,27,43,0.15)]" />
        <div
          ref={handleRef}
          role="slider"
          tabIndex={0}
          aria-label={`${title}: drag to compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% ${beforeLabel.toLowerCase()}, ${Math.round(100 - pos)}% ${afterLabel.toLowerCase()}`}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-1/2 left-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border-2 border-gold bg-navy-950/80 text-gold-light shadow-[0_8px_24px_-6px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform focus-visible:scale-110 active:cursor-grabbing sm:h-14 sm:w-14"
        >
          <ChevronLeft className="h-4 w-4 -mr-0.5" aria-hidden="true" strokeWidth={2.2} />
          <ChevronRight className="h-4 w-4 -ml-0.5" aria-hidden="true" strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}
