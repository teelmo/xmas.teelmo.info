import { C } from '../palette.js';

// A himmeli: the traditional Finnish straw mobile, hung from a thread.
const Himmeli = ({ length = 60, className = '', delay = 0 }) => (
  <svg aria-hidden="true" className={`himmeli ${className}`} focusable="false" style={{ animationDelay: `${delay}s` }} viewBox={`-40 0 80 ${length + 150}`}>
    <line stroke={C.creamDark} strokeWidth="1.2" x1="0" x2="0" y1="0" y2={length} />
    <g transform={`translate(0 ${length + 46})`}>
      <g fill="none" stroke={C.straw} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="M0 -46 L31 0 L0 46 L-31 0Z" />
        <path d="M0 -23 L15.5 0 L0 23 L-15.5 0Z" />
        <path d="M0 -46 V46 M-31 0 H31" />
        <path d="M0 -46 L15.5 0 M0 -46 L-15.5 0 M0 46 L15.5 0 M0 46 L-15.5 0" strokeWidth="2" />
        <path d="M0 46 V60" />
        <path d="M0 60 L11 74 L0 88 L-11 74Z" />
        <path d="M0 60 V88" strokeWidth="2" />
      </g>
      {[
        [0, -46],
        [31, 0],
        [0, 46],
        [-31, 0],
        [0, 60],
        [0, 88]
      ].map(([x, y]) => (
        <circle cx={x} cy={y} fill={C.gold} key={`${x}-${y}`} r="3.4" />
      ))}
    </g>
  </svg>
);

export default Himmeli;
