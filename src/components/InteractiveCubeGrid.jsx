import { useEffect, useRef } from 'react';

const CELL_SIZE = 32;
const HOVER_RADIUS = 84;
const TEXT_PADDING = 18;
const CUBE_COLORS = [
  '#E86A1F',
  '#F59E56',
  '#C95210',
  '#F4A066',
  '#B8470B',
  '#383028',
];

export default function InteractiveCubeGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const section = canvas.closest('[data-cube-grid-scope], section, footer') || canvas.parentElement;
    if (!section) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;
    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;
    const activeCubes = new Map();
    let excludedRects = [];
    let lastMeasureTime = 0;

    const measureExcludedRects = (force = false) => {
      const now = performance.now();
      if (!force && now - lastMeasureTime < 600) return;
      lastMeasureTime = now;

      const secRect = section.getBoundingClientRect();
      const nodes = section.querySelectorAll('h1, h2, h3, p, a, button, [data-exclude-pixels="true"]');
      const rects = [];
      nodes.forEach((node) => {
        const r = node.getBoundingClientRect();
        rects.push(
          new DOMRect(
            r.left - secRect.left - TEXT_PADDING,
            r.top - secRect.top - TEXT_PADDING,
            r.width + TEXT_PADDING * 2,
            r.height + TEXT_PADDING * 2
          )
        );
      });
      excludedRects = rects;
    };

    const isInsideExcluded = (col, row) => {
      const x1 = col * CELL_SIZE;
      const y1 = row * CELL_SIZE;
      const x2 = x1 + CELL_SIZE;
      const y2 = y1 + CELL_SIZE;
      for (let i = 0; i < excludedRects.length; i++) {
        const r = excludedRects[i];
        if (x1 < r.left + r.width && x2 > r.left && y1 < r.top + r.height && y2 > r.top) {
          return true;
        }
      }
      return false;
    };

    const updateCanvasSize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureExcludedRects();
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateCanvasSize) : null;
    resizeObserver?.observe(section);

    const drawFrame = (now) => {
      if (activeCubes.size > 0) {
        ctx.clearRect(0, 0, width, height);

        for (const [key, cube] of activeCubes.entries()) {
          const elapsed = now - (cube.startTime + cube.delay);
          if (elapsed < 0) continue;
          if (elapsed > cube.duration) {
            activeCubes.delete(key);
            continue;
          }

          const progress = elapsed / cube.duration;
          const alpha =
            progress < 0.15
              ? (progress / 0.15) * cube.maxOpacity
              : (1 - (progress - 0.15) / 0.85) * cube.maxOpacity;

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.fillStyle = cube.color;
          ctx.fillRect(cube.col * CELL_SIZE + 1, cube.row * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
          ctx.restore();
        }

        if (activeCubes.size > 0) {
          rafId = requestAnimationFrame(drawFrame);
        } else {
          ctx.clearRect(0, 0, width, height);
          rafId = null;
        }
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    let lastX = -1000;
    let lastY = -1000;

    const onPointerMove = (e) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (Math.hypot(px - lastX, py - lastY) < 4) return;
      lastX = px;
      lastY = py;
      measureExcludedRects();

      const centerCol = Math.floor(px / CELL_SIZE);
      const centerRow = Math.floor(py / CELL_SIZE);
      const span = Math.ceil(HOVER_RADIUS / CELL_SIZE);
      const now = performance.now();

      for (let dc = -span; dc <= span; dc++) {
        for (let dr = -span; dr <= span; dr++) {
          const col = centerCol + dc;
          const row = centerRow + dr;
          if (col < 0 || row < 0 || (col + 1) * CELL_SIZE > width || (row + 1) * CELL_SIZE > height) {
            continue;
          }

          const cx = col * CELL_SIZE + CELL_SIZE / 2;
          const cy = row * CELL_SIZE + CELL_SIZE / 2;
          const dist = Math.hypot(px - cx, py - cy);
          if (dist > HOVER_RADIUS) continue;

          const key = `${col},${row}`;
          if (activeCubes.has(key) || isInsideExcluded(col, row)) continue;

          const spawnChance = (1 - dist / HOVER_RADIUS) * 0.55;
          if (Math.random() > spawnChance) continue;

          const color = CUBE_COLORS[Math.floor(Math.random() * CUBE_COLORS.length)];
          const delay = prefersReducedMotion ? 0 : Math.random() * 75;
          const duration = prefersReducedMotion ? 1200 : 700 + Math.random() * 420;
          const maxOpacity = 0.28 + Math.random() * 0.18;

          activeCubes.set(key, {
            col,
            row,
            color,
            delay,
            startTime: now,
            duration,
            maxOpacity,
          });
        }
      }

      if (activeCubes.size > 0) {
        ensureLoop();
      }
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', updateCanvasSize);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0px, black 20px, black calc(100% - 32px), transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0px, black 20px, black calc(100% - 32px), transparent 100%)',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`,
          backgroundImage:
            'linear-gradient(to right, rgba(31, 27, 22, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 27, 22, 0.045) 1px, transparent 1px)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
