import { C, seeded } from '../palette.js';

// A snowy pine, drawn with its base at (0, 0), roughly 120 units tall.
const Pine = ({ x, y, s = 1, fill = C.green, snow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect fill={C.brown} height="14" width="10" x="-5" y="-4" />
    <path d="M0 -122 L24 -78 H11 L32 -42 H15 L40 -4 H-40 L-15 -42 H-32 L-11 -78 H-24Z" fill={fill} />
    {snow && <path d="M0 -122 L13 -99 Q0 -94 -13 -99Z M-11 -78 L-24 -78 L-14 -91 Q-8 -83 -11 -78Z M11 -78 L24 -78 L14 -91 Q8 -83 11 -78Z M-15 -42 L-32 -42 L-22 -56 Q-14 -48 -15 -42Z M15 -42 L32 -42 L22 -56 Q14 -48 15 -42Z" fill={C.cream} opacity="0.9" />}
  </g>
);

// A Finnish red-ochre (punamulta) cottage with candles in the windows.
const Cottage = ({ x, y, s = 1, delay = 0, smoke = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle className="candle-glow" cx="-30" cy="-44" fill="url(#xmas-window-glow)" r="34" style={{ animationDelay: `${delay}s` }} />
    <circle className="candle-glow" cx="30" cy="-44" fill="url(#xmas-window-glow)" r="34" style={{ animationDelay: `${delay + 0.7}s` }} />
    <rect fill={C.ochre} height="72" width="124" x="-62" y="-72" />
    <rect fill={C.cream} height="72" width="5" x="-62" y="-72" />
    <rect fill={C.cream} height="72" width="5" x="57" y="-72" />
    <rect fill={C.brown} height="46" width="22" x="-11" y="-46" />
    <rect fill={C.cream} height="5" width="124" x="-62" y="-5" />
    {[-30, 30].map((wx, i) => (
      <g key={wx}>
        <rect fill={C.cream} height="34" rx="2" width="30" x={wx - 15} y="-62" />
        <rect fill={C.window} height="28" width="24" x={wx - 12} y="-59" />
        <path d={`M${wx} -59 V-31 M${wx - 12} -45 H${wx + 12}`} stroke={C.cream} strokeWidth="2" />
        <rect fill={C.cream} height="9" width="3.5" x={wx - 1.75} y="-39" />
        <ellipse className="candle-flame" cx={wx} cy="-43" fill={C.red} rx="2.2" ry="4" style={{ animationDelay: `${delay + i * 0.4}s` }} />
      </g>
    ))}
    <path d="M-76 -66 L0 -126 L76 -66Z" fill={C.brown} />
    <path d="M-76 -66 L0 -126 L76 -66 L66 -66 L0 -114 L-66 -66Z" fill={C.cream} />
    <path d="M-80 -63 Q-40 -76 0 -70 Q40 -76 80 -63 L76 -66 Q40 -72 0 -66 Q-40 -72 -76 -66Z" fill={C.cream} opacity="0.9" />
    <rect fill={C.brown} height="30" width="14" x="30" y="-112" />
    <rect fill={C.cream} height="6" rx="2" width="18" x="28" y="-116" />
    {smoke && (
      <g>
        {[0, 1, 2].map(i => (
          <circle className="smoke" cx="37" cy="-122" fill={C.cream} key={i} r={5 + i * 2} style={{ animationDelay: `${i * 1.6 + delay}s` }} />
        ))}
      </g>
    )}
  </g>
);

// The big lit joulukuusi (Christmas spruce) with a star on top.
const ChristmasTree = ({ x, y, s = 1 }) => {
  const lights = [
    [-12, -150, 0],
    [14, -128, 1],
    [-28, -104, 2],
    [10, -92, 3],
    [32, -70, 4],
    [-14, -62, 5],
    [-42, -40, 6],
    [4, -34, 7],
    [40, -22, 8]
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect fill={C.brown} height="22" width="16" x="-8" y="-6" />
      <path d="M0 -190 L26 -142 H12 L36 -102 H18 L46 -58 H24 L56 -8 H-56 L-24 -58 H-46 L-18 -102 H-36 L-12 -142 H-26Z" fill={C.green} />
      <path d="M0 -190 L14 -162 Q0 -156 -14 -162Z M-12 -142 L-26 -142 L-16 -156 Q-9 -148 -12 -142Z M12 -142 L26 -142 L16 -156 Q9 -148 12 -142Z M-18 -102 L-36 -102 L-25 -117 Q-16 -108 -18 -102Z M18 -102 L36 -102 L25 -117 Q16 -108 18 -102Z" fill={C.cream} opacity="0.9" />
      {lights.map(([lx, ly, i]) => (
        <circle className="tree-light" cx={lx} cy={ly} fill={i % 2 ? C.gold : C.redBright} key={i} r="4" style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
      <path className="tree-star" d="M0 -216 L5 -202 L20 -202 L8 -193 L13 -178 L0 -187 L-13 -178 L-8 -193 L-20 -202 L-5 -202Z" fill={C.gold} stroke={C.goldDark} strokeLinejoin="round" strokeWidth="2" />
    </g>
  );
};

const rand = seeded(20241224);
const farForest = Array.from({ length: 44 }, (_, i) => ({ s: 0.34 + rand() * 0.3, x: i * 38 + rand() * 24, y: 252 + rand() * 12 }));
const midForest = [60, 120, 250, 560, 770, 1100, 1210, 1490, 1560].map(x => ({ s: 0.62 + rand() * 0.3, x: x + rand() * 20, y: 296 + rand() * 10 }));

const stars = Array.from({ length: 70 }, () => ({ d: rand() * 6, r: 0.6 + rand() * 1.5, x: rand() * 1000, y: rand() * 460 }));

const Scene = () => (
  <div aria-hidden="true" className="scene">
    <div className="sky" />
    <svg aria-hidden="true" className="stars" focusable="false" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1000 600">
      {stars.map(st => (
        <circle cx={st.x} cy={st.y} fill={C.cream} key={`${st.x}-${st.y}`} r={st.r} style={{ animationDelay: `${st.d}s` }} />
      ))}
    </svg>
    <div className="moon" />
    <svg aria-hidden="true" className="village" focusable="false" preserveAspectRatio="xMidYMax slice" viewBox="0 0 1600 360">
      <defs>
        <radialGradient id="xmas-window-glow">
          <stop offset="0" stopColor={C.window} stopOpacity="0.75" />
          <stop offset="1" stopColor={C.window} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 232 C200 196 400 250 700 218 S1200 184 1600 228 V360 H0Z" fill={C.pink} />
      {farForest.map(p => (
        <Pine fill={C.greenDark} key={p.x} s={p.s} snow={false} x={p.x} y={p.y} />
      ))}
      <Cottage delay={0} s={0.95} x={650} y={278} />
      <Cottage delay={1.1} s={1.15} x={1010} y={286} />
      <Cottage delay={2.3} s={0.8} x={330} y={274} />
      <Cottage delay={0.6} s={0.9} x={1390} y={280} />
      <path d="M0 296 C260 262 520 300 800 286 S1340 260 1600 294 V360 H0Z" fill={C.cream} />
      {midForest.map(p => (
        <Pine key={p.x} s={p.s} x={p.x} y={p.y} />
      ))}
      <ChristmasTree s={0.95} x={180} y={330} />
      <Pine s={1.5} x={1480} y={338} />
      <Pine s={1.1} x={1370} y={334} />
      <path d="M0 330 C300 312 600 340 900 326 S1400 312 1600 330 V360 H0Z" fill={C.cream} />
      <path d="M0 330 C300 312 600 340 900 326 S1400 312 1600 330" fill="none" stroke={C.white} strokeLinecap="round" strokeWidth="5" />
    </svg>
    <div className="ground" />
  </div>
);

export default Scene;
