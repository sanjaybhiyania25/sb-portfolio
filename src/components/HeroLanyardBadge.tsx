import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight, Mail, Phone, RotateCw, MapPin, ShieldCheck } from 'lucide-react';
import { ASSETS, PROFILE } from '@/src/data/portfolio';
import { cn } from '@/src/lib/utils';

interface VerletNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned?: boolean;
}

const SEGMENTS = 10;
const GRAVITY = 0.52;
const DAMPING = 0.985;

export function HeroLanyardBadge({ isDark }: { isDark: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<VerletNode[]>([]);
  const draggingRef = useRef(false);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const dragStartRef = useRef({ x: 0, y: 0, moved: false });
  const tiltRef = useRef({ rx: 0, ry: 0, targetRx: 0, targetRy: 0 });
  const sizeRef = useRef({ w: 460, h: 580, segLen: 16 });
  const isDarkRef = useRef(isDark);
  const rafRef = useRef<number | null>(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const initRope = useCallback((w: number, h: number) => {
    const anchorX = w / 2;
    const anchorY = 14;
    const restDrop = Math.min(185, Math.max(125, h * 0.27));
    const segLen = restDrop / SEGMENTS;
    sizeRef.current = { w, h, segLen };

    const nodes: VerletNode[] = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      // Small horizontal initial offset so the lanyard enters with natural swing motion
      const swayX = i * 4.5;
      const x = anchorX + swayX;
      const y = anchorY + i * segLen;
      nodes.push({
        x,
        y,
        oldX: x - i * 0.35,
        oldY: y,
        pinned: i === 0,
      });
    }
    nodesRef.current = nodes;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(300, rect.width);
      const h = Math.max(460, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (nodesRef.current.length === 0) {
        initRope(w, h);
      } else {
        const restDrop = Math.min(185, Math.max(125, h * 0.27));
        sizeRef.current = { w, h, segLen: restDrop / SEGMENTS };
        nodesRef.current[0].x = w / 2;
        nodesRef.current[0].y = 14;
        nodesRef.current[0].oldX = w / 2;
        nodesRef.current[0].oldY = 14;
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const drawStrap = (ctx: CanvasRenderingContext2D, nodes: VerletNode[]) => {
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      if (nodes.length < 2) return;

      const dark = isDarkRef.current;

      // Subtle anchor bracket line
      const ax = nodes[0].x;
      const ay = nodes[0].y;

      // Drop shadow under strap
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(nodes[0].x + 3, nodes[0].y + 4);
      for (let i = 1; i < nodes.length - 1; i++) {
        const xc = (nodes[i].x + nodes[i + 1].x) / 2 + 3;
        const yc = (nodes[i].y + nodes[i + 1].y) / 2 + 4;
        ctx.quadraticCurveTo(nodes[i].x + 3, nodes[i].y + 4, xc, yc);
      }
      const last = nodes[nodes.length - 1];
      ctx.lineTo(last.x + 3, last.y + 4);
      ctx.strokeStyle = dark ? 'rgba(0,0,0,0.45)' : 'rgba(9,9,11,0.12)';
      ctx.lineWidth = 24;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();

      // Main woven fabric lanyard strap (two-ribbon visual effect)
      const drawCurve = () => {
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let i = 1; i < nodes.length - 1; i++) {
          const xc = (nodes[i].x + nodes[i + 1].x) / 2;
          const yc = (nodes[i].y + nodes[i + 1].y) / 2;
          ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, xc, yc);
        }
        ctx.lineTo(last.x, last.y);
      };

      // Strap outer border
      ctx.save();
      drawCurve();
      ctx.strokeStyle = dark ? '#27272a' : '#09090b';
      ctx.lineWidth = 24;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Strap inner core
      drawCurve();
      ctx.strokeStyle = dark ? '#18181b' : '#18181b';
      ctx.lineWidth = 20;
      ctx.stroke();

      // Subtle woven cobalt center stripe
      drawCurve();
      ctx.strokeStyle = dark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Side stitching accents
      drawCurve();
      ctx.strokeStyle = dark ? 'rgba(250,250,250,0.22)' : 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 14;
      ctx.setLineDash([1, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Metallic top rail clamp at anchor
      ctx.save();
      ctx.fillStyle = dark ? '#3f3f46' : '#27272a';
      ctx.beginPath();
      ctx.roundRect(ax - 22, ay - 10, 44, 18, 4);
      ctx.fill();
      ctx.strokeStyle = dark ? '#71717a' : '#52525b';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Rivet pin dot
      ctx.fillStyle = dark ? '#e4e4e7' : '#d4d4d8';
      ctx.beginPath();
      ctx.arc(ax, ay - 1, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Metallic swivel clasp attached to the bottom of the strap
      const prev = nodes[nodes.length - 2];
      const angle = Math.atan2(last.x - prev.x, last.y - prev.y);
      ctx.save();
      ctx.translate(last.x, last.y);
      ctx.rotate(-angle);

      // Collar
      ctx.fillStyle = dark ? '#52525b' : '#3f3f46';
      ctx.beginPath();
      ctx.roundRect(-14, -8, 28, 12, 3);
      ctx.fill();

      // Steel ring / clip
      ctx.strokeStyle = dark ? '#d4d4d8' : '#71717a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-7, 2, 14, 18, 5);
      ctx.stroke();
      ctx.restore();
    };

    const stepPhysics = (time: number) => {
      const nodes = nodesRef.current;
      const { segLen, w, h } = sizeRef.current;
      if (nodes.length < 2) return;

      // Subtle gentle breeze when idle
      const idleWind = prefersReduced ? 0 : Math.sin(time * 0.0012) * 0.045;

      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.pinned) continue;
        if (draggingRef.current && i === nodes.length - 1) continue;

        const vx = (n.x - n.oldX) * DAMPING;
        const vy = (n.y - n.oldY) * DAMPING;
        n.oldX = n.x;
        n.oldY = n.y;
        n.x += vx + (i === nodes.length - 1 ? idleWind : idleWind * 0.3);
        n.y += vy + GRAVITY;
      }

      // Distance constraint solver (multiple iterations for crisp woven strap feel)
      const iterations = 12;
      for (let iter = 0; iter < iterations; iter++) {
        nodes[0].x = w / 2;
        nodes[0].y = 14;
        for (let i = 0; i < nodes.length - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const diff = (dist - segLen) / dist;
          const offsetX = dx * diff;
          const offsetY = dy * diff;

          if (a.pinned || (draggingRef.current && i === nodes.length - 1)) {
            if (!(draggingRef.current && i + 1 === nodes.length - 1)) {
              b.x -= offsetX;
              b.y -= offsetY;
            }
          } else if (draggingRef.current && i + 1 === nodes.length - 1) {
            a.x += offsetX;
            a.y += offsetY;
          } else {
            a.x += offsetX * 0.5;
            a.y += offsetY * 0.5;
            b.x -= offsetX * 0.5;
            b.y -= offsetY * 0.5;
          }
        }
        // Keep inside vertical container bounds gently
        const lastNode = nodes[nodes.length - 1];
        const maxBottom = h - 220;
        if (lastNode.y > maxBottom && !draggingRef.current) {
          lastNode.y = maxBottom;
        }
      }

      const ctx = canvas.getContext('2d');
      if (ctx) {
        drawStrap(ctx, nodes);
      }

      // Sync CSS 3D badge card position & natural pendulum rotation
      const cardEl = cardRef.current;
      if (cardEl) {
        const last = nodes[nodes.length - 1];
        const prev = nodes[nodes.length - 2];
        const vx = last.x - last.oldX;
        const pendulumDeg = Math.max(-24, Math.min(24, -(Math.atan2(last.x - prev.x, Math.max(8, last.y - prev.y)) * 180) / Math.PI * 0.95));

        tiltRef.current.targetRy = Math.max(-14, Math.min(14, vx * 1.45));
        tiltRef.current.rx += (tiltRef.current.targetRx - tiltRef.current.rx) * 0.12;
        tiltRef.current.ry += (tiltRef.current.targetRy - tiltRef.current.ry) * 0.12;

        const cardW = cardEl.offsetWidth || 304;
        const tx = last.x - cardW / 2;
        const ty = last.y + 12;

        cardEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${pendulumDeg}deg) rotateX(${tiltRef.current.rx}deg) rotateY(${tiltRef.current.ry}deg)`;
      }

      if (!prefersReduced) {
        rafRef.current = requestAnimationFrame(stepPhysics);
      }
    };

    if (prefersReduced) {
      stepPhysics(0);
    } else {
      rafRef.current = requestAnimationFrame(stepPhysics);
    }

    return () => {
      resizeObserver.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [initRope]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;

    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const nodes = nodesRef.current;
    const last = nodes[nodes.length - 1];
    if (!last) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    draggingRef.current = true;
    setIsDraggingUI(true);
    pointerOffsetRef.current = { x: px - last.x, y: py - last.y };
    dragStartRef.current = { x: px, y: py, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (!draggingRef.current) {
      // Subtle hover tilt based on cursor relative to card center
      const nx = (px / rect.width - 0.5) * 2;
      const ny = (py / rect.height - 0.5) * 2;
      tiltRef.current.targetRx = Math.max(-8, Math.min(8, -ny * 6));
      tiltRef.current.targetRy = Math.max(-10, Math.min(10, nx * 8));
      return;
    }

    if (Math.hypot(px - dragStartRef.current.x, py - dragStartRef.current.y) > 6) {
      dragStartRef.current.moved = true;
    }

    const nodes = nodesRef.current;
    const last = nodes[nodes.length - 1];
    if (!last) return;

    const maxX = rect.width - 36;
    const targetX = Math.max(36, Math.min(maxX, px - pointerOffsetRef.current.x));
    const targetY = Math.max(70, Math.min(rect.height - 150, py - pointerOffsetRef.current.y));

    last.oldX = last.x;
    last.oldY = last.y;
    last.x = targetX;
    last.y = targetY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDraggingUI(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    if (!dragStartRef.current.moved) {
      setIsFlipped((prev) => !prev);
    }
  };

  const handlePointerLeave = () => {
    if (!draggingRef.current) {
      tiltRef.current.targetRx = 0;
      tiltRef.current.targetRy = 0;
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[540px] sm:h-[580px] lg:h-[620px] select-none overflow-visible touch-none"
      aria-label="Interactive educator ID pass for Sanjay Bairwa"
    >
      {/* Top horizontal structural bar holding the lanyard rail */}
      <div className="pointer-events-none absolute top-[10px] left-1/2 -translate-x-1/2 w-56 h-[2px] bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* 60fps Verlet rope canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      {/* Physics-synced 3D hanging pass card */}
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ transformOrigin: 'top center', willChange: 'transform' }}
        className={cn(
          'absolute top-0 left-0 z-20 w-[292px] sm:w-[308px] perspective-1200',
          isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
        )}
      >
        <div
          className={cn(
            'relative w-full h-[388px] sm:h-[404px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] preserve-3d',
            isFlipped && 'rotate-y-180'
          )}
        >
          {/* FRONT FACE */}
          <div className="absolute inset-0 backface-hidden rounded-2xl border border-border bg-card shadow-[0_24px_56px_-18px_rgba(9,9,11,0.22)] dark:shadow-[0_28px_64px_-20px_rgba(0,0,0,0.72)] overflow-hidden flex flex-col">
            {/* Slot punch hole */}
            <div className="flex justify-center pt-3.5 pb-2 border-b border-border/70 bg-secondary/40">
              <div className="h-2.5 w-14 rounded-full border border-border bg-background shadow-inner" />
            </div>

            {/* Header strip */}
            <div className="px-5 pt-3.5 pb-3 flex items-center justify-between border-b border-border/60">
              <div className="text-[11px] font-mono tracking-wider text-muted-foreground uppercase">
                Educator Pass
              </div>
              <div className="text-[11px] font-mono tabular-nums text-accent font-medium">
                {PROFILE.passId}
              </div>
            </div>

            {/* Portrait frame */}
            <div className="px-5 pt-4 flex items-center gap-4">
              <div className="relative h-24 w-20 shrink-0 rounded-xl overflow-hidden border border-border bg-secondary">
                {!imgError ? (
                  <img
                    src={ASSETS.portrait}
                    alt="Portrait of Sanjay Bairwa, Computer Instructor"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    draggable={false}
                    className="h-full w-full object-cover object-[50%_40%]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-secondary text-lg font-semibold text-foreground">
                    SB
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h2 className="text-xl font-bold tracking-tight text-foreground leading-tight">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-accent">
                  {PROFILE.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">Nainwa, Rajasthan</span>
                </p>
              </div>
            </div>

            {/* Credentials body */}
            <div className="px-5 pt-5 mt-auto space-y-3">
              <div className="h-px bg-border/80" />
              <div className="grid grid-cols-1 gap-2.5 text-xs">
                <div>
                  <div className="text-muted-foreground">Organization</div>
                  <div className="font-medium text-foreground mt-0.5">
                    {PROFILE.organization}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-muted-foreground">Focus Area</div>
                    <div className="font-medium text-foreground mt-0.5">
                      ICT · Programming · EdTech
                    </div>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Bottom footer band */}
            <div className="mt-4 px-5 py-3 bg-secondary/50 border-t border-border/70 flex items-center justify-between">
              <span className="text-[11px] font-mono tabular-nums text-muted-foreground">
                ID · 2026
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Flip pass
              </button>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-border bg-card shadow-[0_24px_56px_-18px_rgba(9,9,11,0.22)] dark:shadow-[0_28px_64px_-20px_rgba(0,0,0,0.72)] overflow-hidden flex flex-col">
            <div className="flex justify-center pt-3.5 pb-2 border-b border-border/70 bg-secondary/40">
              <div className="h-2.5 w-14 rounded-full border border-border bg-background shadow-inner" />
            </div>

            <div className="p-5 pt-4 pb-4 flex-1 flex flex-col">
              <div className="text-[11px] font-mono tracking-wider text-muted-foreground uppercase">
                Verified Profile
              </div>
              <h3 className="mt-1.5 text-lg font-semibold text-foreground tracking-tight">
                {PROFILE.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Dedicated to building practical computer literacy, modern lab workflows, and bilingual digital resources for students in Rajasthan.
              </p>

              <div className="mt-3.5 h-px bg-border/80" />

              <div className="mt-3 space-y-2.5 text-xs">
                <div>
                  <div className="text-muted-foreground">Department</div>
                  <div className="font-medium text-foreground mt-0.5">
                    {PROFILE.department}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">School Location</div>
                  <div className="font-medium text-foreground mt-0.5">
                    Fuleta, Tehsil Nainwa, Dist. Bundi
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Direct Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline mt-0.5"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                </div>
                <div>
                  <div className="text-muted-foreground">Mobile</div>
                  <a
                    href={PROFILE.phoneHref}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-accent hover:underline mt-0.5 tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>
              </div>

              <div className="mt-auto pt-3 flex items-center justify-between border-t border-border/70">
                <a
                  href="#projects"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-accent transition-colors whitespace-nowrap shrink-0"
                >
                  View projects
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  Front
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle corner drag affordance text */}
      <div className="pointer-events-none absolute bottom-1 right-2 hidden sm:block text-[11px] font-mono text-muted-foreground">
        Drag to swing · Click to flip
      </div>
    </div>
  );
}
