"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const GRID_COLS = 6;
const GRID_ROWS = 5;
const EXTRA_SHARDS = 4; // 30 + 4 = 34 crystals across the full viewport

function createCrystal(width, height, index) {
  // Stratified distribution for the first 30 crystals so every region is covered
  let x;
  let y;
  if (index !== undefined && index < GRID_COLS * GRID_ROWS) {
    const col = index % GRID_COLS;
    const row = Math.floor(index / GRID_COLS);
    const cellW = width / GRID_COLS;
    const cellH = height / GRID_ROWS;
    x = (col + 0.15 + Math.random() * 0.7) * cellW;
    y = (row + 0.15 + Math.random() * 0.7) * cellH;
  } else {
    x = Math.random() * width;
    y = Math.random() * height;
  }

  // 3 depth/size tiers: large background prisms, medium crystals, small shards/sparks
  const tierRoll = Math.random();
  let tier;
  let depth;
  let radius;
  if (tierRoll < 0.18) {
    tier = "large";
    depth = 0.22 + Math.random() * 0.23; // 0.22 - 0.45
    radius = 44 + Math.random() * 24; // 44 - 68px
  } else if (tierRoll < 0.62) {
    tier = "medium";
    depth = 0.45 + Math.random() * 0.3; // 0.45 - 0.75
    radius = 20 + Math.random() * 18; // 20 - 38px
  } else {
    tier = "small";
    depth = 0.75 + Math.random() * 0.25; // 0.75 - 1.0
    radius = 6 + Math.random() * 9; // 6 - 15px
  }

  // Color palette: Electric Indigo, Soft Silver, Warm Champagne
  const paletteRoll = Math.random();
  const palette =
    paletteRoll < 0.48
      ? "indigo"
      : paletteRoll < 0.78
      ? "silver"
      : "champagne";

  const isDiamond = tier === "small" ? Math.random() < 0.75 : Math.random() < 0.5;
  const sides = isDiamond ? 4 : Math.random() < 0.5 ? 5 : 6;

  const vertices = Array.from({ length: sides }, (_, i) => {
    const baseAngle = (i / sides) * Math.PI * 2;
    const angleJitter = (Math.random() - 0.5) * 0.24;
    const radiusScale =
      isDiamond && i % 2 === 0
        ? 1.3 + Math.random() * 0.3
        : 0.72 + Math.random() * 0.32;
    return {
      angle: baseAngle + angleJitter,
      scale: radiusScale,
    };
  });

  return {
    x,
    y,
    vx: (Math.random() - 0.35) * 0.2 * (0.45 + depth * 0.7),
    vy: -(0.14 + Math.random() * 0.24) * (0.45 + depth * 0.7),
    radius,
    tier,
    depth,
    palette,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * (tier === "large" ? 0.0022 : 0.0045),
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.004 + Math.random() * 0.007,
    fillAlpha:
      palette === "indigo"
        ? 0.04 + depth * 0.05
        : 0.03 + depth * 0.04,
    vertices,
  };
}

const CrystalBackground = () => {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPref = () => setReducedMotion(mediaQuery.matches);
    updateMotionPref();
    mediaQuery.addEventListener("change", updateMotionPref);

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => mediaQuery.removeEventListener("change", updateMotionPref);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return () => mediaQuery.removeEventListener("change", updateMotionPref);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const totalCrystals = GRID_COLS * GRID_ROWS + EXTRA_SHARDS;
    const crystals = Array.from({ length: totalCrystals }, (_, i) =>
      createCrystal(width, height, i)
    );

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.35,
      currentX: width * 0.5,
      currentY: height * 0.35,
    };

    const handleMouseMove = (e) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        pointer.currentX += (pointer.targetX - pointer.currentX) * 0.05;
        pointer.currentY += (pointer.targetY - pointer.currentY) * 0.05;

        if (spotlightRef.current) {
          const sx = pointer.currentX.toFixed(1);
          const sy = pointer.currentY.toFixed(1);
          spotlightRef.current.style.background = `radial-gradient(640px circle at ${sx}px ${sy}px, rgba(99, 102, 241, 0.10), transparent 72%)`;
        }
      }

      const normMouseX = (pointer.currentX / Math.max(width, 1) - 0.5) * 2;
      const normMouseY = (pointer.currentY / Math.max(height, 1) - 0.5) * 2;

      for (let i = 0; i < crystals.length; i++) {
        const c = crystals[i];

        if (animate) {
          c.x += c.vx;
          c.y += c.vy;
          c.rotation += c.rotationSpeed;
          c.tiltPhase += c.tiltSpeed;

          const margin = c.radius * 2.2;
          if (c.y < -margin) {
            c.y = height + margin;
            c.x = Math.random() * width;
          }
          if (c.x < -margin) c.x = width + margin;
          if (c.x > width + margin) c.x = -margin;
        }

        const parallaxX = normMouseX * 28 * c.depth;
        const parallaxY = normMouseY * 28 * c.depth;
        const drawX = c.x + parallaxX;
        const drawY = c.y + parallaxY;
        const tiltScaleX = 0.68 + 0.32 * Math.cos(c.tiltPhase);

        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(c.rotation);
        ctx.scale(tiltScaleX, 1);

        const points = c.vertices.map((v) => ({
          x: Math.cos(v.angle) * c.radius * v.scale,
          y: Math.sin(v.angle) * c.radius * v.scale,
        }));

        ctx.beginPath();
        points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();

        // Translucent luxury glass fill
        if (c.palette === "indigo") {
          ctx.fillStyle = `rgba(99, 102, 241, ${c.fillAlpha.toFixed(3)})`;
        } else if (c.palette === "champagne") {
          ctx.fillStyle = `rgba(229, 193, 88, ${(c.fillAlpha * 0.65).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${c.fillAlpha.toFixed(3)})`;
        }
        ctx.fill();

        // Crisp luminous rim stroke
        if (c.palette === "indigo") {
          ctx.strokeStyle = `rgba(129, 140, 248, ${(0.18 + c.depth * 0.1).toFixed(3)})`;
        } else if (c.palette === "champagne") {
          ctx.strokeStyle = `rgba(229, 193, 88, ${(0.14 + c.depth * 0.09).toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.13 + c.depth * 0.08).toFixed(3)})`;
        }
        ctx.lineWidth = c.tier === "large" ? 1.1 : c.tier === "medium" ? 0.95 : 0.8;
        ctx.stroke();

        // Internal facet ridge lines on medium & large crystals
        if (c.tier !== "small") {
          ctx.beginPath();
          const apex = {
            x: c.radius * 0.16,
            y: -c.radius * 0.14,
          };
          for (let j = 0; j < points.length; j += 1) {
            if (c.tier === "medium" && j % 2 !== 0) continue;
            ctx.moveTo(apex.x, apex.y);
            ctx.lineTo(points[j].x, points[j].y);
          }
          ctx.strokeStyle =
            c.palette === "champagne"
              ? "rgba(229, 193, 88, 0.10)"
              : c.palette === "indigo"
              ? "rgba(129, 140, 248, 0.12)"
              : "rgba(255, 255, 255, 0.09)";
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }

        ctx.restore();
      }
    };

    let rafId = 0;

    if (mediaQuery.matches) {
      drawFrame(false);
    } else {
      const renderLoop = () => {
        drawFrame(true);
        rafId = window.requestAnimationFrame(renderLoop);
      };
      rafId = window.requestAnimationFrame(renderLoop);
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    window.addEventListener("resize", resizeCanvas);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      mediaQuery.removeEventListener("change", updateMotionPref);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Liquid Ambient Light Flow */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 40, -25, 0],
                y: [0, -30, 20, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-36 left-1/4 w-[38rem] h-[38rem] rounded-full bg-[#6366F1]/[0.12] blur-[120px]"
      />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, -45, 30, 0],
                y: [0, 35, -20, 0],
                scale: [1, 0.94, 1.06, 1],
              }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#6366F1]/[0.09] blur-[120px]"
      />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 30, -30, 0],
                y: [0, -20, 25, 0],
                scale: [1, 1.05, 0.97, 1],
              }
        }
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 left-1/3 w-[30rem] h-[30rem] rounded-full bg-[#E5C158]/[0.08] blur-[120px]"
      />

      {/* Subtle Architectural Grid Overlay */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]" />

      {/* Mouse-Reactive Radial Indigo Spotlight */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute inset-0"
        style={{
          background:
            "radial-gradient(640px circle at 50% 35%, rgba(99, 102, 241, 0.08), transparent 72%)",
        }}
      />

      {/* Full-Viewport Animated Crystal Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default CrystalBackground;
