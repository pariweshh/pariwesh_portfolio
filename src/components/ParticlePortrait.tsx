"use client";

import React, { useRef, useEffect } from "react";

interface ParticlePortraitProps {
  src: string;
  trigger: boolean;
  delay?: number;
  scatter?: number;
  step?: number;
  className?: string;
}

interface Particle {
  tx: number; // target X
  ty: number; // target Y
  x: number;  // current/scattered X
  y: number;  // current/scattered Y
  r: number;  // red channel
  g: number;  // green channel
  b: number;  // blue channel
  a: number;  // alpha channel (0 to 1)
  d: number;  // delay coefficient (0 to 1)
}

export default function ParticlePortrait({
  src,
  trigger,
  delay = 0,
  scatter = 160,
  step = 3,
  className = "",
}: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const triggerRef = useRef(false);

  useEffect(() => {
    if (!trigger || triggerRef.current) return;
    triggerRef.current = true;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = src;
    img.onload = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (width <= 0 || height <= 0) return;

      // Fit canvas resolution for high-DPI displays
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Fit image aspect ratio (object-fit contain-like)
      const scale = Math.min(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const drawX = (width - drawW) / 2;
      const drawY = height - drawH;

      // Setup temporary offscreen canvas to extract pixel data
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offscreenCtx = offscreen.getContext("2d");
      if (!offscreenCtx) return;

      offscreenCtx.drawImage(img, drawX, drawY, drawW, drawH);
      const imgData = offscreenCtx.getImageData(0, 0, width, height).data;
      
      const particles: Particle[] = [];

      // Sample pixels based on step size
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const pixelIndex = (y * width + x) * 4;
          const alpha = imgData[pixelIndex + 3];

          // Skip low alpha pixels (background)
          if (alpha < 30) continue;

          // Scatter angle and distance
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.random() * scatter;

          particles.push({
            tx: x,
            ty: y,
            x: x + Math.cos(angle) * distance,
            y: y + Math.sin(angle) * distance,
            r: imgData[pixelIndex],
            g: imgData[pixelIndex + 1],
            b: imgData[pixelIndex + 2],
            a: alpha / 255,
            d: Math.random(),
          });
        }
      }

      const pSize = step + 0.6; // Slightly larger than step to prevent pixel gaps
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      
      let animationStartTime = 0;

      const renderLoop = (timestamp: number) => {
        if (!animationStartTime) animationStartTime = timestamp;
        const elapsed = timestamp - animationStartTime;

        ctx.clearRect(0, 0, width, height);

        let allSettled = true;

        for (const p of particles) {
          // The gather takes 1100ms, with up to 500ms delay per particle
          const t = Math.min(1, Math.max(0, (elapsed - 500 * p.d) / 1100));
          const progress = easeOutCubic(t);

          const currX = p.x + (p.tx - p.x) * progress;
          const currY = p.y + (p.ty - p.y) * progress;

          ctx.globalAlpha = p.a * t;
          ctx.fillStyle = `rgb(${p.r},${p.g},${p.b})`;
          ctx.fillRect(currX, currY, pSize, pSize);

          if (t < 1) {
            allSettled = false;
          }
        }

        if (!allSettled) {
          requestAnimationFrame(renderLoop);
        } else {
          // Re-draw clean high-fidelity image when animation completes
          ctx.globalAlpha = 1;
          ctx.clearRect(0, 0, width, height);
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
        }
      };

      // Trigger animation after configured delay
      const startTimeout = setTimeout(() => {
        requestAnimationFrame(renderLoop);
      }, delay * 1000);

      return () => clearTimeout(startTimeout);
    };
  }, [trigger, src, delay, scatter, step]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
