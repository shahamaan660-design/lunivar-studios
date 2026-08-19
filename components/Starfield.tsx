"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  alpha: number;
  speed: number;
  twinkleSpeed: number;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener("resize", handleResize);

    const starCount = Math.floor((width * height) / 4500);
    let stars: Star[] = [];

    const initStars = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.5 + 0.5,
          baseAlpha: Math.random() * 0.7 + 0.2,
          alpha: Math.random() * 0.7 + 0.2,
          speed: Math.random() * 0.15 + 0.05,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
        });
      }
    };

    initStars();

    let step = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      step += 0.01;

      // Draw subtle background radial glow
      const radialGlow = ctx.createRadialGradient(
        width / 2,
        height * 0.35,
        0,
        width / 2,
        height * 0.35,
        Math.max(width, height) * 0.7
      );
      radialGlow.addColorStop(0, "rgba(212, 175, 55, 0.04)");
      radialGlow.addColorStop(0.5, "rgba(11, 14, 20, 0.02)");
      radialGlow.addColorStop(1, "rgba(5, 7, 11, 0)");

      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Render stars
      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < 0) {
          star.y = height;
          star.x = Math.random() * width;
        }

        // Twinkle effect
        const alphaOffset = Math.sin(step * 2 + star.x) * 0.3;
        const currentAlpha = Math.min(
          1,
          Math.max(0.1, star.baseAlpha + alphaOffset)
        );

        ctx.fillStyle = `rgba(255, 246, 214, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra soft glow for larger stars
        if (star.size > 1.2) {
          ctx.fillStyle = `rgba(212, 175, 55, ${currentAlpha * 0.3})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      aria-hidden="true"
    />
  );
}
