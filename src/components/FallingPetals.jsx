import { useEffect, useRef } from 'react';

// Lightweight canvas petals — ultra performant, runs site-wide
export default function FallingPetals() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let raf, w, h;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 640 ? 20 : 45;
    const petals = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 6 + Math.random() * 10,
      s: 0.5 + Math.random() * 1.2,
      a: Math.random() * Math.PI * 2,
      color: ['#FFB6C1', '#D6C9F4', '#E8C77A', '#FFD6E0'][Math.floor(Math.random() * 4)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      petals.forEach((p) => {
        p.y += p.s;
        p.x += Math.sin(p.a) * 0.6;
        p.a += 0.01;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.7;
        ctx.ellipse(p.x, p.y, p.r, p.r / 2, p.a, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 w-full h-full pointer-events-none z-10" />;
}