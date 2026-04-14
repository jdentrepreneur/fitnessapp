import { useEffect, useRef } from 'react';

export default function ConfettiEffect({ trigger, onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!trigger) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: -10,
      r: Math.random() * 6 + 4,
      d: Math.random() * 80 + 20,
      color: ['#22c55e', '#3b82f6', '#f97316', '#a855f7', '#facc15'][Math.floor(Math.random() * 5)],
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltSpeed: Math.random() * 0.1 + 0.05,
    }));

    let frame;
    let angle = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 0.01;
      particles.forEach((p, i) => {
        p.tiltAngle += p.tiltSpeed;
        p.y += (Math.cos(angle + p.d) + 3 + p.r / 2) * 1.5;
        p.x += Math.sin(angle) * 2;
        p.tilt = Math.sin(p.tiltAngle * i) * 15;
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.ellipse(p.x, p.y, p.r, p.r / 2, (p.tilt * Math.PI) / 180, 0, 2 * Math.PI);
        ctx.fill();
      });
      if (particles.some((p) => p.y < canvas.height + 10)) {
        frame = requestAnimationFrame(draw);
      } else {
        onComplete?.();
      }
    };
    draw();
    const timeout = setTimeout(() => { cancelAnimationFrame(frame); onComplete?.(); }, 4000);
    return () => { cancelAnimationFrame(frame); clearTimeout(timeout); };
  }, [trigger]);

  if (!trigger) return null;
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}
