import { useEffect, useRef } from 'react';

// Canvas snowfall: three depth layers, gentle sway, a slowly changing wind and a few six-armed crystals up front.
const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let flakes = [];
    let frameId = 0;
    let last = 0;

    // Pre-rendered soft round flake.
    const sprite = document.createElement('canvas');
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext('2d');
    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);

    const make = anywhere => {
      const z = Math.random();
      return {
        a: 0.4 + z * 0.55,
        crystal: z > 0.86,
        r: 1.4 + z * 4.2,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.8,
        sway: Math.random() * Math.PI * 2,
        swayAmp: 8 + z * 26,
        swaySpeed: 0.4 + Math.random() * 0.8,
        v: 20 + z * 60,
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -12,
        z
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(240, Math.max(60, (width * height) / 8000)));
      flakes = Array.from({ length: count }, () => make(true));
      if (media.matches) draw();
    };

    const drawCrystal = f => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.globalAlpha = f.a;
      ctx.strokeStyle = '#fff';
      ctx.lineCap = 'round';
      ctx.lineWidth = 1.4;
      const arm = f.r * 2.2;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI) / 3;
        ctx.moveTo(-Math.cos(ang) * arm, -Math.sin(ang) * arm);
        ctx.lineTo(Math.cos(ang) * arm, Math.sin(ang) * arm);
      }
      ctx.stroke();
      ctx.restore();
    };

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        if (f.crystal) {
          drawCrystal(f);
        } else {
          ctx.globalAlpha = f.a;
          ctx.drawImage(sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
        }
      }
      ctx.globalAlpha = 1;
    }

    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const wind = Math.sin(now / 6000) * 22;
      for (const f of flakes) {
        f.y += f.v * dt;
        f.sway += f.swaySpeed * dt;
        f.x += (Math.sin(f.sway) * f.swayAmp + wind * f.z) * dt;
        f.rot += f.spin * dt;
        if (f.y > height + 12) Object.assign(f, make(false));
        if (f.x > width + 12) f.x = -12;
        else if (f.x < -12) f.x = width + 12;
      }
      draw();
      frameId = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frameId);
      if (media.matches) draw();
      else frameId = requestAnimationFrame(tick);
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    media.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      media.removeEventListener('change', start);
    };
  }, []);

  return (
    <div aria-hidden="true" className="snow-layer">
      <canvas className="snowfall" ref={canvasRef} />
    </div>
  );
};

export default Snowfall;
