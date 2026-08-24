/* ---------- MOTIFS ----------
   Rendered as generated SVG/CSS rather than static images:
   - Qamar (boba): the crescent-moon drop earring silhouette
   - CalligraphyFlourish: an abstract brush-stroke curve (not literal script,
     since rendering real Arabic calligraphy accurately needs more care than
     an approximation can offer) that draws itself in on hover
------------------------------- */

export function Qamar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M15.5 3.2a8.3 8.3 0 1 0 0 17.6 6.7 6.7 0 0 1 0-17.6Z" />
      <circle cx="12.4" cy="20.4" r="0.9" opacity="0.7" />
      <circle cx="15.6" cy="21.3" r="0.65" opacity="0.45" />
    </svg>
  );
}

export function MiniBloom({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} style={style} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-5} rx="2.1" ry="3.4" fill="currentColor" transform={`rotate(${a})`} />
      ))}
      <circle r="1.6" fill="var(--private)" />
    </svg>
  );
}

export function CalligraphyFlourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 16" width="80" height="12" aria-hidden="true">
      <path
        d="M2 12 C 20 2, 35 14, 55 6 S 90 2, 118 9"
        fill="none"
        stroke="var(--motif)"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="flourish-path"
      />
    </svg>
  );
}
