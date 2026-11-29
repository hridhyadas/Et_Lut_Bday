import { useEffect, useRef } from 'react';

/**
 * Full-screen luxury black background with subtle gold/crimson ambient glow
 * and twinkling red & golden sparkles on an HTML5 canvas.
 */
export default function SparkleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const palette = [
      { r: 247, g: 223, b: 156 }, // champagne gold
      { r: 212, g: 175, b: 55 },  // classic luxury gold
      { r: 196, g: 30, b: 58 },   // rich crimson red
      { r: 235, g: 75, b: 96 },   // ruby shimmer
      { r: 255, g: 243, b: 205 }, // warm starlight
    ];

    const isMobile = window.innerWidth <= 600;
    const count = isMobile
      ? Math.min(45, Math.max(22, Math.floor((width * height) / 22000)))
      : Math.min(95, Math.max(45, Math.floor((width * height) / 18000)));
    const sparkles = Array.from({ length: count }, () => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.7 + Math.random() * 2.1,
        color,
        alpha: Math.random(),
        alphaSpeed: (0.006 + Math.random() * 0.015) * (Math.random() < 0.5 ? 1 : -1),
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.22,
        isCross: Math.random() > 0.78,
      };
    });

    const drawCrossSparkle = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
      ctx.shadowColor = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha * 0.9})`;
      ctx.shadowBlur = size * 4;

      ctx.beginPath();
      const s = size * 2.4;
      const w = size * 0.35;
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(w, -w, s, 0);
      ctx.quadraticCurveTo(w, w, 0, s);
      ctx.quadraticCurveTo(-w, w, -s, 0);
      ctx.quadraticCurveTo(-w, -w, 0, -s);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of sparkles) {
        s.x += s.vx;
        s.y += s.vy;
        s.alpha += s.alphaSpeed;

        if (s.alpha >= 1) {
          s.alpha = 1;
          s.alphaSpeed *= -1;
        } else if (s.alpha <= 0.08) {
          s.alpha = 0.08;
          s.alphaSpeed *= -1;
        }

        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;

        if (s.isCross) {
          drawCrossSparkle(s.x, s.y, s.radius, s.color, s.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${s.alpha})`;
          ctx.shadowColor = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${s.alpha})`;
          ctx.shadowBlur = s.radius * 5;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="sparkle-backdrop" aria-hidden="true">
      <div className="ambient-glow ambient-glow--gold" />
      <div className="ambient-glow ambient-glow--crimson" />
      <canvas ref={canvasRef} className="sparkle-canvas" />
    </div>
  );
}
