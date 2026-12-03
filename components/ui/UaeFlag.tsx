/**
 * Flag of the United Arab Emirates, drawn to the official 1:2 proportion:
 * a vertical red band at the hoist (¼ of the length) and three equal horizontal
 * stripes of green, white and black.
 */
export function UaeFlag({ className = 'h-3.5 w-7', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 12 6" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} preserveAspectRatio="none">
      <rect width="12" height="2" fill="#00843d" />
      <rect y="2" width="12" height="2" fill="#ffffff" />
      <rect y="4" width="12" height="2" fill="#000000" />
      <rect width="3" height="6" fill="#c8102e" />
      <rect x="0.05" y="0.05" width="11.9" height="5.9" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.1" />
    </svg>
  );
}
