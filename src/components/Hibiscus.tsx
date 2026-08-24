type Petal = { angle: number; scale: number; delay: number };

const PETALS: Petal[] = [
  { angle: -4, scale: 1.02, delay: 0 },
  { angle: 68, scale: 0.97, delay: 220 },
  { angle: 142, scale: 1.0, delay: 440 },
  { angle: 214, scale: 0.96, delay: 660 },
  { angle: 288, scale: 1.03, delay: 880 },
];

const PETAL_PATH =
  "M0,-4 C-16,-14 -56,-18 -78,-54 C-100,-94 -84,-134 -34,-146 C-16,-150 -8,-148 0,-142 C8,-148 16,-150 34,-146 C84,-134 100,-94 78,-54 C56,-18 16,-14 0,-4 Z";

const OPEN_DURATION = 2.7;

export default function Hibiscus({
  bloom = true,
  className,
}: {
  bloom?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="-170 -205 340 370" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="hibiscusPetal" cx="50%" cy="97%" r="60%">
          <stop offset="0%" stopColor="#6e0d1f" />
          <stop offset="14%" stopColor="#c81e3a" />
          <stop offset="100%" stopColor="#e2465d" />
        </radialGradient>
        <radialGradient id="hibiscusThroat" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3d0712" />
          <stop offset="100%" stopColor="#3d0712" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hibiscusBud" x1="0" y1="1" x2="0.15" y2="0">
          <stop offset="0%" stopColor="#6e0d1f" />
          <stop offset="100%" stopColor="#c81e3a" />
        </linearGradient>
      </defs>

      {/* CLOSED BUD — a twisted, elongated silhouette, not a shrunk copy of
          the open petals, since a real hibiscus bud spirals shut */}
      <g
        style={{
          opacity: bloom ? 0 : 1,
          transform: bloom ? "scale(1.15)" : "scale(1)",
          transformOrigin: "0px -10px",
          transition: `opacity ${OPEN_DURATION * 0.55}s ease, transform ${OPEN_DURATION * 0.55}s ease`,
        }}
      >
        <path
          d="M6,110 C-32,88 -48,24 -38,-38 C-30,-90 -10,-128 8,-136 C13,-108 6,-48 13,10 C18,54 20,84 6,110 Z"
          fill="url(#hibiscusBud)"
          transform="rotate(-7)"
        />
        <path
          d="M-4,106 C26,82 40,20 32,-40 C25,-91 6,-127 -8,-135 C-12,-106 -6,-46 -12,12 C-17,55 -18,82 -4,106 Z"
          fill="#c81e3a"
          opacity={0.82}
          transform="rotate(10)"
        />
        <path
          d="M0,100 C8,50 5,-15 0,-120"
          fill="none"
          stroke="#3d0712"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity={0.4}
        />
      </g>

      {/* OPEN BLOOM */}
      <g
        style={{
          opacity: bloom ? 1 : 0,
          transition: `opacity ${OPEN_DURATION * 0.4}s ease ${bloom ? OPEN_DURATION * 260 : 0}ms`,
        }}
      >
        {PETALS.map((p) => (
          <g key={p.angle} transform={`rotate(${p.angle})`}>
            <path
              d={PETAL_PATH}
              fill="url(#hibiscusPetal)"
              style={{
                transformOrigin: "0px 0px",
                transform: bloom ? `scale(${p.scale}) rotate(0deg)` : "scale(0.04) rotate(-30deg)",
                transition: `transform ${OPEN_DURATION}s cubic-bezier(0.16, 1, 0.3, 1) ${
                  bloom ? p.delay : 0
                }ms`,
              }}
            />
            {[-0.42, 0, 0.42].map((offset) => (
              <path
                key={offset}
                d={`M${offset * 20},-10 C${offset * 34},-58 ${offset * 40},-100 ${offset * 22},-140`}
                fill="none"
                stroke="#5c0c19"
                strokeWidth={offset === 0 ? 1 : 0.7}
                strokeLinecap="round"
                opacity={offset === 0 ? 0.32 : 0.22}
                style={{
                  transformOrigin: "0px 0px",
                  transform: bloom ? `scale(${p.scale})` : "scale(0.04)",
                  transition: `transform ${OPEN_DURATION}s cubic-bezier(0.16, 1, 0.3, 1) ${
                    bloom ? p.delay : 0
                  }ms`,
                }}
              />
            ))}
          </g>
        ))}

        <circle r="12" fill="url(#hibiscusThroat)" opacity={bloom ? 0.55 : 0} />

        {/* the staminal column — long, arching, and the flower's signature
            feature, well past the petal tips */}
        <path
          d="M0,-6 C-8,-72 16,-118 12,-160 C10,-176 16,-186 22,-192"
          fill="none"
          stroke="#c1892f"
          strokeWidth="4.2"
          strokeLinecap="round"
          style={{
            transformOrigin: "0px 0px",
            transform: bloom ? "scale(1)" : "scale(0)",
            transition: `transform 1.1s ease ${bloom ? OPEN_DURATION * 500 : 0}ms`,
          }}
        />

        <g
          style={{
            opacity: bloom ? 1 : 0,
            transition: `opacity 0.7s ease ${bloom ? OPEN_DURATION * 620 : 0}ms`,
          }}
        >
          {[
            { x: 0, y: -95, r: -8 },
            { x: -9, y: -112, r: -22 },
            { x: 8, y: -122, r: 14 },
            { x: -6, y: -138, r: -18 },
            { x: 11, y: -148, r: 20 },
            { x: -3, y: -162, r: -10 },
            { x: 13, y: -172, r: 24 },
          ].map((a, i) => (
            <ellipse
              key={i}
              cx={a.x}
              cy={a.y}
              rx="7.5"
              ry="5"
              fill="#e8b93a"
              transform={`rotate(${a.r} ${a.x} ${a.y})`}
            />
          ))}
        </g>

        <g
          style={{
            opacity: bloom ? 1 : 0,
            transition: `opacity 0.6s ease ${bloom ? OPEN_DURATION * 720 : 0}ms`,
          }}
        >
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx={0}
              cy={-6}
              rx="4.5"
              ry="3"
              fill="#8f1030"
              transform={`rotate(${a} 22 -192) translate(22 -192)`}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
