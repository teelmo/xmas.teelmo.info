import { useCallback, useEffect, useRef, useState } from 'react';
import jokes from '../jokes.js';

const total = jokes.length;
const wrap = i => (i + total) % total;
const SWIPE_DISTANCE = 90;
const LEAVE_MS = 260;

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return reduced;
};

const Chevron = ({ flip }) => (
  <svg aria-hidden="true" focusable="false" height="22" style={flip ? { transform: 'scaleX(-1)' } : undefined} viewBox="0 0 24 24" width="22">
    <path d="M9 4 L17 12 L9 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" />
  </svg>
);

const Bow = () => (
  <svg aria-hidden="true" className="bow" focusable="false" viewBox="0 0 80 56">
    <path d="M40 34 C28 6 4 4 6 22 C8 38 28 38 40 34Z" fill="var(--xmas-color-gold)" stroke="var(--xmas-color-gold-dark)" strokeLinejoin="round" strokeWidth="2.5" />
    <path d="M40 34 C52 6 76 4 74 22 C72 38 52 38 40 34Z" fill="var(--xmas-color-gold)" stroke="var(--xmas-color-gold-dark)" strokeLinejoin="round" strokeWidth="2.5" />
    <path d="M40 36 L26 54 M40 36 L54 54" fill="none" stroke="var(--xmas-color-gold-dark)" strokeLinecap="round" strokeWidth="5" />
    <circle cx="40" cy="31" fill="var(--xmas-color-gold)" r="7" stroke="var(--xmas-color-gold-dark)" strokeWidth="2.5" />
  </svg>
);

const JokeCard = () => {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [offset, setOffset] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | dragging | leaving | entering
  const [seen, setSeen] = useState(() => new Set([0]));
  const reduced = usePrefersReducedMotion();
  const busy = useRef(false);
  const pointer = useRef(null);
  const timer = useRef(0);

  const joke = jokes[index];

  const goTo = useCallback(
    (target, dir) => {
      if (busy.current || target === index) return;
      busy.current = true;
      const finish = () => {
        setIndex(target);
        setRevealed(false);
        setOffset(0);
        setSeen(prev => new Set(prev).add(target));
        setPhase(reduced ? 'idle' : 'entering');
        busy.current = false;
      };
      if (reduced) {
        finish();
        return;
      }
      setPhase('leaving');
      setOffset(dir > 0 ? -window.innerWidth : window.innerWidth);
      timer.current = window.setTimeout(finish, LEAVE_MS);
    },
    [index, reduced]
  );

  const next = useCallback(() => goTo(wrap(index + 1), 1), [goTo, index]);
  const prev = useCallback(() => goTo(wrap(index - 1), -1), [goTo, index]);
  const random = () => {
    if (total < 2) return;
    let target = index;
    while (target === index) target = Math.floor(Math.random() * total);
    goTo(target, 1);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const onKey = e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const onPointerDown = e => {
    if (busy.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    pointer.current = { id: e.pointerId, moved: false, x: e.clientX, y: e.clientY };
  };
  const onPointerMove = e => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.x;
    if (!p.moved) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - p.y)) return;
      p.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setPhase('dragging');
    }
    setOffset(dx);
  };
  const onPointerEnd = e => {
    const p = pointer.current;
    pointer.current = null;
    if (!p?.moved) return;
    if (e.type === 'pointerup' && Math.abs(offset) > SWIPE_DISTANCE) {
      busy.current = false;
      if (offset < 0) next();
      else prev();
    } else {
      setPhase('idle');
      setOffset(0);
    }
  };

  const cardStyle = offset === 0 ? undefined : { transform: `translateX(${offset}px) rotate(${offset / 24}deg)` };

  return (
    <section aria-label="Christmas jokes" aria-roledescription="carousel" className="jokes">
      <div className="stage">
        <button aria-label="Previous joke" className="nav" onClick={prev} type="button">
          <Chevron flip />
        </button>
        <div className="deck">
          <div aria-hidden="true" className="ghost ghost-1" />
          <div aria-hidden="true" className="ghost ghost-2" />
          <article
            aria-label={`Joke ${index + 1} of ${total}`}
            aria-roledescription="slide"
            className={`card ${phase}`}
            onAnimationEnd={() => setPhase(p => (p === 'entering' ? 'idle' : p))}
            onPointerCancel={onPointerEnd}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            style={cardStyle}
          >
            <p className="badge">
              No. {index + 1}
              <span> / {total}</span>
            </p>
            <p className="label">The question</p>
            <h2 className="question">{joke.question}</h2>
            <div className={`present ${revealed ? 'open' : ''}`}>
              <div aria-hidden={!revealed} aria-live="polite" className="answer" id="joke-answer">
                <p className="label">The punchline</p>
                <p className="punchline">{joke.punchline}</p>
                <span className="sparkle s1" />
                <span className="sparkle s2" />
                <span className="sparkle s3" />
                <span className="sparkle s4" />
              </div>
              <button aria-controls="joke-answer" aria-expanded={revealed} className="wrapper" disabled={revealed} onClick={() => setRevealed(true)} type="button">
                <span className="half left" />
                <span className="half right" />
                <Bow />
                <span className="tag">Open the punchline</span>
              </button>
            </div>
          </article>
        </div>
        <button aria-label="Next joke" className="nav" onClick={next} type="button">
          <Chevron />
        </button>
      </div>
      <nav aria-label="Choose a joke" className="dots">
        {jokes.map((j, i) => (
          <button aria-current={i === index ? 'true' : undefined} aria-label={`Joke ${i + 1}`} className={seen.has(i) ? 'seen' : undefined} key={j.question} onClick={() => goTo(i, i > index ? 1 : -1)} type="button">
            {i + 1}
          </button>
        ))}
      </nav>
      <button className="surprise" onClick={random} type="button">
        Surprise me
      </button>
    </section>
  );
};

export default JokeCard;
