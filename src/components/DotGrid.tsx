"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

interface DotGridProps {
  dotColor?: [number, number, number];
  hoverColor?: [number, number, number];
  interactive?: boolean;
}

const defaultDotColor: [number, number, number] = [212, 194, 78];
const defaultHoverColor: [number, number, number] = [184, 163, 58];

export default function DotGrid({
  dotColor = defaultDotColor,
  hoverColor = defaultHoverColor,
  interactive = true,
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const clientMouseRef = useRef({ x: -1000, y: -1000 });
  const [isIntersecting, setIsIntersecting] = useState(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    // Rescale canvas for Retina displays
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    ctx.clearRect(0, 0, width, height);

    const mouseX = mouseRef.current.x;
    const mouseY = mouseRef.current.y;
    
    // Spacing between dots is 18px
    const cols = Math.ceil(width / 18) + 1;
    const rows = Math.ceil(height / 18) + 1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = 18 * c;
        const y = 18 * r;
        let influence = 0;

        if (interactive) {
          const dx = x - mouseX;
          const dy = y - mouseY;
          // Scale influence from 0 to 1 based on 290px max range
          influence = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 290);
        }

        // Dot radius changes between 1px and 3px
        const radius = 1 + 2 * influence;
        
        // Linearly interpolate dot RGB color based on influence
        const red = Math.round(dotColor[0] + (hoverColor[0] - dotColor[0]) * influence);
        const green = Math.round(dotColor[1] + (hoverColor[1] - dotColor[1]) * influence);
        const blue = Math.round(dotColor[2] + (hoverColor[2] - dotColor[2]) * influence);

        ctx.fillStyle = `rgb(${red},${green},${blue})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  }, [dotColor, hoverColor, interactive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isIntersecting) return;

    if (!interactive) {
      draw();
      const handleResize = () => draw();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }

    let rafId = 0;
    // Function declaration (hoisted) so the self-reschedule reference is valid.
    function loop() {
      draw();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isIntersecting, interactive, draw]);

  const updateMouseRelative = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = clientMouseRef.current.x;
    const cy = clientMouseRef.current.y;

    if (cx === -1000) {
      mouseRef.current = { x: -1000, y: -1000 };
    } else {
      mouseRef.current = { x: cx - rect.left, y: cy - rect.top };
    }
  }, []);

  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e: MouseEvent) => {
      clientMouseRef.current = { x: e.clientX, y: e.clientY };
      updateMouseRelative();
    };

    const handleScroll = () => {
      updateMouseRelative();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [interactive, updateMouseRelative]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: interactive ? "all" : "none" }}
    />
  );
}
