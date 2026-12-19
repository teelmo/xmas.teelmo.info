import { useEffect, useRef } from 'react';
import { C } from '../palette.js';

// Shared drawings, referenced by <use> from every flying team below.
const Defs = () => (
  <svg aria-hidden="true" className="sleigh-defs" focusable="false" height="0" width="0">
    <defs>
      <radialGradient id="xmas-nose-glow">
        <stop offset="0" stopColor={C.redBright} stopOpacity="0.95" />
        <stop offset="1" stopColor={C.redBright} stopOpacity="0" />
      </radialGradient>
      <g id="xmas-deer">
        <g fill="none" stroke={C.brown} strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5">
          <g opacity="0.7">
            <path d="M70 54 L88 66 L98 64" />
            <animateTransform attributeName="transform" dur="0.9s" repeatCount="indefinite" type="rotate" values="-10 70 54;12 70 54;-10 70 54" />
          </g>
          <g opacity="0.7">
            <path d="M44 54 L30 68 L18 68" />
            <animateTransform attributeName="transform" dur="0.9s" repeatCount="indefinite" type="rotate" values="12 44 54;-10 44 54;12 44 54" />
          </g>
        </g>
        <path d="M30 40 C30 30 50 28 66 30 C80 30 86 36 84 46 C82 56 66 58 52 58 C38 58 30 52 30 40Z" fill={C.brown} />
        <path d="M40 54 C54 60 72 58 82 50 C80 57 66 62 52 62 C46 62 42 58 40 54Z" fill={C.brownLight} />
        <path d="M72 38 L86 18 L97 24 L84 48Z" fill={C.brown} />
        <path d="M86 16 C94 10 106 14 112 22 C114 25 112 29 108 29 L100 29 C94 29 90 25 88 21Z" fill={C.brown} />
        <path d="M89 14 L80 7 L92 11Z" fill={C.brownLight} />
        <path d="M30 36 L21 30 L27 41Z" fill={C.cream} />
        <circle cx="99" cy="19" fill={C.cream} r="1.5" />
        <circle cx="110.5" cy="24.5" fill={C.brown} r="2.6" />
        <g fill="none" stroke={C.straw} strokeLinecap="round" strokeWidth="2.4">
          <path d="M93 11 C90 0 96 -7 106 -9 M94 3 L88 -5 M97 -3 L101 -12 M104 -8 L112 -8" />
        </g>
        <path d="M74 34 C77 44 77 50 72 57" fill="none" stroke={C.gold} strokeLinecap="round" strokeWidth="3" />
        <circle cx="75" cy="50" fill={C.gold} r="2.8" />
        <g fill="none" stroke={C.brown} strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5">
          <g>
            <path d="M74 52 L94 58 L102 54" />
            <animateTransform attributeName="transform" dur="0.9s" repeatCount="indefinite" type="rotate" values="12 74 52;-10 74 52;12 74 52" />
          </g>
          <g>
            <path d="M38 52 L20 60 L10 56" />
            <animateTransform attributeName="transform" dur="0.9s" repeatCount="indefinite" type="rotate" values="-10 38 52;12 38 52;-10 38 52" />
          </g>
        </g>
      </g>
      <g id="xmas-sleigh">
        <path d="M10 74 L138 74 C152 74 158 66 156 54" fill="none" stroke={C.gold} strokeLinecap="round" strokeWidth="4.5" />
        <path d="M10 74 C-2 74 -3 62 4 56 M42 74 V60 M112 74 V60" fill="none" stroke={C.gold} strokeLinecap="round" strokeWidth="3.5" />
        <path d="M16 46 C4 30 18 12 34 16 C48 20 50 40 46 48Z" fill={C.brownLight} />
        <path d="M16 46 L46 46" stroke={C.cream} strokeLinecap="round" strokeWidth="3" />
        <rect fill={C.green} height="13" rx="1.5" width="15" x="18" y="2" />
        <path d="M25.5 2 V15 M18 8.5 H33" stroke={C.gold} strokeWidth="2.4" />
        <rect fill={C.cream} height="12" rx="1.5" width="13" x="34" y="-3" />
        <path d="M40.5 -3 V9 M34 3 H47" stroke={C.red} strokeWidth="2.4" />
        <path d="M70 52 C70 32 80 24 92 24 C104 24 112 34 112 52Z" fill={C.red} />
        <rect fill={C.cream} height="5" rx="2" width="42" x="70" y="38" />
        <rect fill={C.brown} height="5" width="8" x="87" y="38" />
        <circle cx="94" cy="15" fill={C.skin} r="8.5" />
        <path d="M86 17 C86 32 103 32 103 17 C99 22 90 22 86 17Z" fill={C.cream} />
        <circle cx="97" cy="14" fill={C.brown} r="1.3" />
        <circle cx="99" cy="18" fill={C.pink} opacity="0.8" r="2" />
        <path d="M84 12 C84 -1 98 -6 110 1 C102 2 100 6 101 11Z" fill={C.red} />
        <rect fill={C.cream} height="5.5" rx="2.7" width="22" x="83" y="9" />
        <circle cx="111" cy="1.5" fill={C.cream} r="3.8" />
        <path d="M104 32 L124 36" fill="none" stroke={C.red} strokeLinecap="round" strokeWidth="7" />
        <circle cx="126" cy="36.5" fill={C.brown} r="3.6" />
        <path d="M12 30 C12 50 24 64 44 64 L136 64 C150 64 156 50 158 36 C150 46 138 48 128 48 L48 48 C34 48 24 42 18 30Z" fill={C.redDark} stroke={C.gold} strokeLinejoin="round" strokeWidth="2.4" />
        <path d="M26 56 H142" stroke={C.gold} strokeLinecap="round" strokeWidth="2" />
        <path d="M158 36 C162 30 160 24 154 24" fill="none" stroke={C.gold} strokeLinecap="round" strokeWidth="3" />
      </g>
    </defs>
  </svg>
);

// A team: sleigh at the back, three reindeer, Rudolph with the glowing nose in front.
const Team = () => (
  <svg aria-hidden="true" className="team" focusable="false" viewBox="-6 -22 686 150">
    <g transform="rotate(-3 340 60)">
      <path d="M126 78 L254 72 L376 72 L498 72 L620 72" fill="none" stroke={C.gold} strokeLinecap="round" strokeWidth="1.8" />
      <g className="bob">
        <use href="#xmas-sleigh" y="24" />
      </g>
      <g className="bob bob-b">
        <use href="#xmas-deer" x="176" y="20" />
      </g>
      <g className="bob">
        <use href="#xmas-deer" x="298" y="26" />
      </g>
      <g className="bob bob-b">
        <use href="#xmas-deer" x="420" y="20" />
      </g>
      <g className="bob">
        <use href="#xmas-deer" x="542" y="26" />
        <circle className="nose-glow" cx="652.5" cy="50.5" fill="url(#xmas-nose-glow)" r="17" />
        <circle cx="652.5" cy="50.5" fill={C.redBright} r="4.4" />
        <circle cx="651" cy="49" fill={C.white} opacity="0.7" r="1.2" />
      </g>
    </g>
  </svg>
);

const Sleighs = () => {
  const root = useRef(null);

  // SMIL leg animation is not controlled by CSS, so pause it for reduced-motion users.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      for (const svg of root.current.querySelectorAll('svg')) {
        if (media.matches) svg.pauseAnimations?.();
        else svg.unpauseAnimations?.();
      }
    };
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return (
    <div aria-hidden="true" className="sleighs" ref={root}>
      <Defs />
      <div className="flight flight-a">
        <Team />
      </div>
      <div className="flight flight-b">
        <Team />
      </div>
      <div className="flight flight-c">
        <Team />
      </div>
    </div>
  );
};

export default Sleighs;
