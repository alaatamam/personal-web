"use client";

import {
  SUDAN_OUTLINE,
  WHITE_NILE,
  BLUE_NILE,
  MAIN_NILE,
  MOGRAN,
  KHARTOUM,
  SUDAN_BOUNDS,
  WHITE_OFFSCREEN,
  BLUE_OFFSCREEN,
  NILE_IN_VIEW,
  LABEL_WHITE,
  LABEL_BLUE,
  LABEL_NILE,
} from "@/lib/sudanGeo";
import { clamp, prog, easeInOut, easeOut, lerp } from "@/lib/motion";

/* ---------- TIMELINE (ms) ----------
   1. the two Niles draw in and meet at Khartoum, zoomed right in
   2. caption on where the name al-Khurtum comes from
   3. camera pulls back to the whole of Sudan while the border draws itself
   4. identity card, then the gate hands off to the site
------------------------------------ */
const T = {
  riversIn: [300, 2600],
  riverLabels: [2000, 2600],
  meet: 2600,
  nileNorth: [2600, 3700],
  title: [2900, 3500],
  caption: [3600, 4200],
  mogran: [3800, 4800],
  zoomCaptionOut: [7700, 8100],
  zoomOut: [7900, 10100],
  outline: [8100, 10400],
  nileRest: [8400, 10200],
  sudanLabel: [9700, 10300],
  identity: [10500, 11200],
  end: 12900,
} as const;

export const NILE_INTRO_MS = T.end;

/** moments a viewer can jump to when they click to move the story along */
export const NILE_BEATS = [T.meet, T.caption[0], T.zoomOut[0], T.identity[0], T.end];

const VB = {
  x: SUDAN_BOUNDS.x - 40,
  y: SUDAN_BOUNDS.y - 40,
  w: SUDAN_BOUNDS.w + 80,
  h: SUDAN_BOUNDS.h + 80,
};
const CENTER = { x: VB.x + VB.w / 2, y: VB.y + VB.h / 2 };

export default function NileIntro({ t, screen }: { t: number; screen: { w: number; h: number } }) {
  /* ---------- CAMERA ----------
     unitPx: screen pixels per map unit when the whole country is in view.
     Zoomed in, roughly 110 map units span the shorter side of the screen.
     Khartoum sits a little right of centre on wide screens so the caption
     has room on the left, and a little left of centre on phones so the
     Blue Nile label fits. */
  const unitPx = Math.min(screen.w / VB.w, screen.h / VB.h);
  const wide = screen.w >= 900;
  const zoomScale = Math.min(screen.w, screen.h) / 110 / unitPx;
  const zoomFocus = { x: KHARTOUM.x + (wide ? -14 : 6), y: KHARTOUM.y + (wide ? 0 : 12) };

  const z = easeInOut(prog(t, T.zoomOut));
  const scale = lerp(zoomScale, 1, z);
  const focus = { x: lerp(zoomFocus.x, CENTER.x, z), y: lerp(zoomFocus.y, CENTER.y, z) };
  const camera = `translate(${CENTER.x} ${CENTER.y}) scale(${scale}) translate(${-focus.x} ${-focus.y})`;

  // convert a size in screen pixels to map units at the current zoom
  const px = (n: number) => n / (unitPx * scale);

  /* ---------- DRAW PROGRESS ---------- */
  const riversP = easeInOut(prog(t, T.riversIn));
  const whiteDrawn = lerp(WHITE_OFFSCREEN, 1, riversP);
  const blueDrawn = lerp(BLUE_OFFSCREEN, 1, riversP);
  const nileDrawn =
    NILE_IN_VIEW * easeOut(prog(t, T.nileNorth)) + (1 - NILE_IN_VIEW) * easeInOut(prog(t, T.nileRest));
  const outlineP = easeInOut(prog(t, T.outline));

  const zoomCaption = prog(t, T.title) * (1 - prog(t, T.zoomCaptionOut));
  const bodyCaption = prog(t, T.caption) * (1 - prog(t, T.zoomCaptionOut));
  const riverLabels = prog(t, T.riverLabels) * (1 - prog(t, T.zoomCaptionOut));
  const mogran = easeOut(prog(t, T.mogran)) * (1 - prog(t, T.zoomCaptionOut));
  const sudanLabel = prog(t, T.sudanLabel) * (1 - prog(t, T.identity));
  const identity = easeOut(prog(t, T.identity));
  const pulse = t >= T.meet ? clamp((t - T.meet) / 1400) : 0;

  return (
    <div className="nile-intro absolute inset-0 overflow-hidden">
      <svg
        viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: lerp(1, 0.28, identity), transition: "opacity 0.2s linear" }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="mogranGlow" cx={KHARTOUM.x} cy={KHARTOUM.y} r="11" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e3c98f" stopOpacity="0.7" />
            <stop offset="45%" stopColor="#e3c98f" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e3c98f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform={camera}>
          {/* the country fills in once its border has drawn */}
          <path d={SUDAN_OUTLINE} fill="var(--intro-land)" opacity={outlineP * 0.9} />
          <path
            d={SUDAN_OUTLINE}
            fill="none"
            stroke="var(--intro-border)"
            strokeWidth={px(1.3)}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - outlineP}
            opacity={outlineP > 0 ? 0.85 : 0}
          />

          <path d={MOGRAN} fill="url(#mogranGlow)" opacity={mogran} />

          {[
            { d: WHITE_NILE, color: "var(--intro-white-nile)", drawn: whiteDrawn },
            { d: BLUE_NILE, color: "var(--intro-blue-nile)", drawn: blueDrawn },
            { d: MAIN_NILE, color: "var(--intro-nile)", drawn: nileDrawn },
          ].map((r) => (
            <g key={r.d.slice(0, 24)} opacity={r.drawn > 0 ? 1 : 0}>
              <path
                d={r.d}
                fill="none"
                stroke={r.color}
                strokeWidth={px(10)}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - r.drawn}
                opacity={0.14}
              />
              <path
                d={r.d}
                fill="none"
                stroke={r.color}
                strokeWidth={px(2.6)}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - r.drawn}
              />
            </g>
          ))}

          {/* the meeting point */}
          <circle
            cx={KHARTOUM.x}
            cy={KHARTOUM.y}
            r={px(4 + pulse * 26)}
            fill="none"
            stroke="var(--intro-nile)"
            strokeWidth={px(1.5)}
            opacity={pulse > 0 ? (1 - pulse) * 0.9 : 0}
          />
          <circle
            cx={KHARTOUM.x}
            cy={KHARTOUM.y}
            r={px(4)}
            fill="#ffffff"
            opacity={t >= T.meet ? 1 : 0}
          />

          <g opacity={riverLabels} fontFamily="var(--font-jetbrains-mono), monospace" fill="var(--intro-text)">
            <RiverLabel
              at={LABEL_WHITE}
              dx={-px(26)}
              anchor="end"
              title="White Nile"
              sub="from the Great Lakes"
              color="var(--intro-white-nile)"
              px={px}
            />
            <RiverLabel
              at={LABEL_BLUE}
              dx={px(14)}
              anchor="start"
              title="Blue Nile"
              sub={wide ? "from the Ethiopian highlands" : "from Ethiopia"}
              color="var(--intro-blue-nile)"
              px={px}
            />
            <RiverLabel
              at={LABEL_NILE}
              dx={px(22)}
              anchor="start"
              title="The Nile"
              sub="north, to the sea"
              color="var(--intro-nile)"
              px={px}
            />
          </g>
        </g>
      </svg>

      {/* KHARTOUM CAPTION */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-10 pt-24 lg:inset-x-auto lg:bottom-auto lg:left-[6vw] lg:top-1/2 lg:max-w-md lg:-translate-y-1/2 lg:p-0"
        style={{ opacity: zoomCaption }}
      >
        <div className="nile-intro-scrim absolute inset-0 lg:hidden" aria-hidden="true" />
        <div className="relative">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--intro-muted)]">
            15.6° N · 32.5° E
          </p>
          <h2 className="mt-3 flex items-baseline gap-4 text-[var(--intro-text)]">
            <span className="font-display text-4xl font-semibold sm:text-5xl">Khartoum</span>
            <span className="font-arabic text-3xl sm:text-4xl" lang="ar">
              الخرطوم
            </span>
          </h2>
          <p
            className="mt-4 text-sm leading-relaxed text-[var(--intro-muted)] sm:text-base"
            style={{ opacity: bodyCaption, transform: `translateY(${(1 - bodyCaption) * 8}px)` }}
          >
            The name is usually traced to <em className="text-[var(--intro-text)]">al-Khurṭūm</em>,
            Arabic for &ldquo;the elephant&rsquo;s trunk&rdquo; &mdash; the narrow tongue of land
            where the Blue Nile curls in to meet the White, and the two become one river.
          </p>
        </div>
      </div>

      {/* SUDAN LABEL */}
      <div
        className="pointer-events-none absolute inset-x-0 top-24 text-center lg:inset-x-auto lg:bottom-12 lg:left-[6vw] lg:top-auto lg:text-left"
        style={{ opacity: sudanLabel }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--intro-muted)]">
          Sudan &middot;{" "}
          <span className="font-arabic text-base normal-case tracking-normal" lang="ar">
            السودان
          </span>
        </p>
      </div>

      {/* IDENTITY */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        style={{ opacity: identity, transform: `translateY(${(1 - identity) * 14}px)` }}
      >
        <h1 className="font-display text-5xl font-semibold tracking-tight text-[var(--intro-text)] sm:text-6xl">
          Ala&rsquo;a Tamam
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--intro-muted)] sm:text-xl">
          <span className="font-medium text-[var(--intro-blue-nile)]">Sudanese-American</span> data
          scientist &amp; software engineer
        </p>
      </div>
    </div>
  );
}

function RiverLabel({
  at,
  dx,
  anchor,
  title,
  sub,
  color,
  px,
}: {
  at: { x: number; y: number };
  dx: number;
  anchor: "start" | "end";
  title: string;
  sub: string;
  color: string;
  px: (n: number) => number;
}) {
  return (
    <text x={at.x + dx} y={at.y} textAnchor={anchor}>
      <tspan fontSize={px(11)} letterSpacing={px(2)} fill={color}>
        {title.toUpperCase()}
      </tspan>
      <tspan x={at.x + dx} dy={px(16)} fontSize={px(10)} opacity={0.7}>
        {sub}
      </tspan>
    </text>
  );
}
