/* ---------- MOTIFS ----------
   Rendered as generated SVG/CSS rather than static images:
   - Qamar (boba): the crescent-moon drop earring silhouette
   - MiniConfluence: two strokes joining into one, the Blue and White Nile
   - CalligraphyFlourish: an abstract brush-stroke curve (not literal script,
     since rendering real Arabic calligraphy accurately needs more care than
     an approximation can offer) that draws itself in on hover
------------------------------- */

export function Qamar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M15.5 3.2a9.5 9.5 0 1 0 0 17.6a12 12 0 0 1 0-17.6Z" />
      <circle cx="12.4" cy="20.4" r="0.9" opacity="0.7" />
      <circle cx="15.6" cy="21.3" r="0.65" opacity="0.45" />
    </svg>
  );
}

export function MiniConfluence({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} style={style} aria-hidden="true">
      {/* two streams meeting and running on as one, as the Niles do at Khartoum */}
      <path
        d="M-8 9 C-6 4 -2 1 0 -1 M8 8 C5 5 3 2 0 -1 M0 -1 C0 -5 1 -8 2 -11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cy={-1} r="1.8" fill="var(--motif)" />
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
