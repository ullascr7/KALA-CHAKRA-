import { YUGAS, YugaInfo } from '../data/cosmologyData';

interface KalaChakraMandalaProps {
  activeYugaId?: YugaInfo['id'] | null;
  onSelectYuga?: (id: YugaInfo['id']) => void;
  size?: 'hero' | 'compact';
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function KalaChakraMandala({
  activeYugaId = null,
  onSelectYuga,
  size = 'hero',
}: KalaChakraMandalaProps) {
  // Proportional angles for 4:3:2:1 => 144°, 108°, 72°, 36°
  const yugaArcs: { yuga: YugaInfo; start: number; end: number; mid: number }[] = [
    { yuga: YUGAS[0], start: 2, end: 142, mid: 72 },
    { yuga: YUGAS[1], start: 146, end: 250, mid: 198 },
    { yuga: YUGAS[2], start: 254, end: 322, mid: 288 },
    { yuga: YUGAS[3], start: 326, end: 358, mid: 342 },
  ];

  const outerTicks = Array.from({ length: 27 }, (_, i) => i * (360 / 27));
  const zodiacTicks = Array.from({ length: 12 }, (_, i) => i * 30);
  const lotusPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);

  const dimensionClass =
    size === 'hero'
      ? 'w-full max-w-[440px] lg:max-w-[480px] aspect-square'
      : 'w-full max-w-[340px] aspect-square';

  return (
    <div className={`relative mx-auto flex items-center justify-center ${dimensionClass}`}>
      {/* Subtle radial glow behind mandala */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-radial from-amber-500/15 via-violet-900/10 to-transparent blur-2xl"
      />

      <svg
        viewBox="0 0 420 420"
        className="relative z-10 h-full w-full overflow-visible select-none"
        role="img"
        aria-label="Interactive Kala Chakra cosmic time wheel displaying the four Yuga proportions"
      >
        <defs>
          <radialGradient id="chakraCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5D061" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#060918" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Nakshatra Ring (27 divisions, slow rotation) */}
        <g className="animate-orbit-slow" style={{ transformOrigin: '210px 210px' }}>
          <circle
            cx="210"
            cy="210"
            r="196"
            fill="none"
            stroke="rgba(212, 175, 55, 0.25)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="210"
            cy="210"
            r="184"
            fill="none"
            stroke="rgba(212, 175, 55, 0.18)"
            strokeWidth="1"
          />
          {outerTicks.map((deg, idx) => {
            const p1 = polarToCartesian(210, 210, 184, deg);
            const p2 = polarToCartesian(210, 210, 196, deg);
            return (
              <line
                key={`nak-${idx}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="rgba(245, 208, 97, 0.4)"
                strokeWidth="1"
              />
            );
          })}
          {zodiacTicks.map((deg, idx) => {
            const dot = polarToCartesian(210, 210, 190, deg);
            return (
              <circle
                key={`rashi-${idx}`}
                cx={dot.x}
                cy={dot.y}
                r="2.2"
                fill="#F5D061"
                fillOpacity="0.7"
              />
            );
          })}
        </g>

        {/* Proportional Mahayuga Ring (4:3:2:1) */}
        <g>
          <circle
            cx="210"
            cy="210"
            r="150"
            fill="none"
            stroke="rgba(148, 163, 184, 0.14)"
            strokeWidth="18"
          />
          {yugaArcs.map(({ yuga, start, end, mid }) => {
            const isSelected = activeYugaId === yuga.id;
            const labelPos = polarToCartesian(210, 210, 169, mid);
            return (
              <g
                key={yuga.id}
                className={onSelectYuga ? 'cursor-pointer' : undefined}
                onClick={() => onSelectYuga?.(yuga.id)}
              >
                <path
                  d={describeArc(210, 210, 150, start, end)}
                  fill="none"
                  stroke={yuga.accentHex}
                  strokeWidth={isSelected ? 22 : 16}
                  strokeLinecap="round"
                  strokeOpacity={activeYugaId && !isSelected ? 0.42 : 0.9}
                  className="transition-all duration-200"
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isSelected ? '#FFFFFF' : yuga.accentHex}
                  fontSize="9.5"
                  fontWeight="600"
                  letterSpacing="0.06em"
                >
                  {yuga.name.replace(' Yuga', '').toUpperCase()}
                </text>
              </g>
            );
          })}
        </g>

        {/* Counter-rotating Sacred Geometry Ring */}
        <g className="animate-orbit-reverse" style={{ transformOrigin: '210px 210px' }}>
          <circle
            cx="210"
            cy="210"
            r="116"
            fill="none"
            stroke="rgba(212, 175, 55, 0.32)"
            strokeWidth="1"
          />
          <polygon
            points="210,104 302,263 118,263"
            fill="none"
            stroke="rgba(212, 175, 55, 0.28)"
            strokeWidth="1"
          />
          <polygon
            points="210,316 302,157 118,157"
            fill="none"
            stroke="rgba(167, 139, 250, 0.28)"
            strokeWidth="1"
          />
        </g>

        {/* Inner 16-Petal Lotus Mandala */}
        <g className="animate-orbit-inner" style={{ transformOrigin: '210px 210px' }}>
          <circle
            cx="210"
            cy="210"
            r="74"
            fill="rgba(13, 19, 46, 0.75)"
            stroke="rgba(245, 208, 97, 0.45)"
            strokeWidth="1.2"
          />
          {lotusPetals.map((deg, idx) => {
            const tip = polarToCartesian(210, 210, 72, deg);
            const c1 = polarToCartesian(210, 210, 50, deg - 9);
            const c2 = polarToCartesian(210, 210, 50, deg + 9);
            const base = polarToCartesian(210, 210, 32, deg);
            return (
              <path
                key={`petal-${idx}`}
                d={`M ${base.x.toFixed(1)} ${base.y.toFixed(1)} Q ${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${tip.x.toFixed(1)} ${tip.y.toFixed(1)} Q ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${base.x.toFixed(1)} ${base.y.toFixed(1)}`}
                fill="rgba(212, 175, 55, 0.12)"
                stroke="rgba(245, 208, 97, 0.42)"
                strokeWidth="0.9"
              />
            );
          })}
        </g>

        {/* Bindu Center */}
        <circle cx="210" cy="210" r="38" fill="url(#chakraCoreGlow)" />
        <circle
          cx="210"
          cy="210"
          r="24"
          fill="#090F29"
          stroke="#F5D061"
          strokeWidth="1.2"
        />
        <text
          x="210"
          y="207"
          textAnchor="middle"
          fill="#F5D061"
          fontSize="11"
          fontWeight="600"
          className="font-display"
        >
          काल
        </text>
        <text
          x="210"
          y="221"
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="7.5"
          letterSpacing="0.14em"
        >
          CHAKRA
        </text>
      </svg>
    </div>
  );
}
