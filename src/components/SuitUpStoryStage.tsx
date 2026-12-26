import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/symposiumData';

interface SuitUpStoryStageProps {
  onOpenRegister: () => void;
  onSkipToEvents: () => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.min(Math.max(v, min), max);
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuart(t: number) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function smoothWindow(p: number, s: number, ps: number, pe: number, e: number) {
  if (p <= s || p >= e) return 0;
  if (p < ps) return clamp((p - s) / (ps - s));
  if (p <= pe) return 1;
  return clamp((e - p) / (e - pe));
}

export function SuitUpStoryStage({
  onOpenRegister,
  onSkipToEvents,
}: SuitUpStoryStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const act3Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Direct DOM refs for zero-React-render HUD telemetry readouts
  const powerTextRef = useRef<HTMLParagraphElement>(null);
  const powerBarRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const coreStatusRef = useRef<HTMLSpanElement>(null);
  const assemblyTextRef = useRef<HTMLParagraphElement>(null);
  const assemblyBarRef = useRef<HTMLDivElement>(null);
  const gantryStatusRef = useRef<HTMLSpanElement>(null);
  const opticsBarRef = useRef<HTMLDivElement>(null);
  const opticsStatusRef = useRef<HTMLSpanElement>(null);

  const triggerPulseRef = useRef<((x: number, y: number) => void) | null>(null);
  const [imgError, setImgError] = useState(false);

  const jumpToProgress = (targetRatio: number) => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.offsetHeight - window.innerHeight, 1);
    window.scrollTo({ top: el.offsetTop + maxScroll * targetRatio, behavior: 'smooth' });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    // Cap DPR at 1.5 for crisp visuals with much lighter mobile GPU fill-rate
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let isVisible = true;
    let rafId = 0;
    let smoothP = 0;
    let targetP = 0;
    let lastSnapPulse = false;
    let shockwaveRadius = 0;
    let shockwaveAlpha = 0;
    let time = 0;
    const sparks: Spark[] = [];

    const spawnBurst = (cx: number, cy: number, amount: number) => {
      for (let i = 0; i < amount; i++) {
        const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
        const speed = 2.4 + Math.random() * 4.6;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: 20 + Math.random() * 20,
          color: Math.random() > 0.35 ? '#F7D488' : '#FFFFFF',
        });
      }
    };

    const drawPolygon = (
      pts: [number, number][],
      fill: string | CanvasGradient,
      stroke: string,
      lineWidth = 1.4
    ) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const renderFrame = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      time += 0.016;
      const rect = container.getBoundingClientRect();
      const maxScroll = Math.max(container.offsetHeight - window.innerHeight, 1);
      targetP = clamp(-rect.top / maxScroll, 0, 1);
      smoothP = prefersReduced ? targetP : smoothP + (targetP - smoothP) * 0.24;

      const p = smoothP;
      const cx = width / 2;
      const cy = height / 2;
      const unit = Math.min(width * 0.44, height * 0.36);

      if (bgImgRef.current) {
        bgImgRef.current.style.transform = `scale(${(1 + p * 0.12).toFixed(3)})`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(3)})`;
      }

      if (act1Ref.current) {
        const o = smoothWindow(p, -0.05, 0.0, 0.22, 0.36);
        act1Ref.current.style.opacity = o.toFixed(2);
        act1Ref.current.style.pointerEvents = o > 0.35 ? 'auto' : 'none';
      }
      if (act2Ref.current) {
        const o = smoothWindow(p, 0.32, 0.44, 0.56, 0.68);
        act2Ref.current.style.opacity = o.toFixed(2);
        act2Ref.current.style.pointerEvents = o > 0.35 ? 'auto' : 'none';
      }
      if (act3Ref.current) {
        const o = smoothWindow(p, 0.66, 0.78, 1.0, 1.15);
        act3Ref.current.style.opacity = o.toFixed(2);
        act3Ref.current.style.pointerEvents = o > 0.35 ? 'auto' : 'none';
      }

      // Direct DOM HUD updates (zero React re-renders!)
      const powerPct = Math.round(42 + easeOutCubic(clamp(p / 0.85)) * 58);
      const assemblyPct = Math.round(easeInOutQuart(clamp((p - 0.18) / 0.42)) * 100);
      const sealPct = Math.round(easeOutCubic(clamp((p - 0.5) / 0.34)) * 100);

      if (powerTextRef.current) powerTextRef.current.textContent = `${powerPct}%`;
      if (powerBarRef.current) powerBarRef.current.style.width = `${powerPct}%`;
      if (coreStatusRef.current) {
        coreStatusRef.current.textContent = powerPct > 90 ? 'PEAK' : 'ACTIVE';
      }
      if (phaseRef.current) {
        phaseRef.current.textContent =
          p < 0.34 ? 'IGNITION' : p < 0.68 ? 'ASSEMBLY' : 'SEALED';
      }
      if (assemblyTextRef.current) assemblyTextRef.current.textContent = `${assemblyPct}%`;
      if (assemblyBarRef.current) assemblyBarRef.current.style.width = `${assemblyPct}%`;
      if (gantryStatusRef.current) {
        gantryStatusRef.current.textContent =
          assemblyPct >= 100 ? 'LOCKED' : assemblyPct > 0 ? 'ACTIVE' : 'READY';
      }
      if (opticsBarRef.current) opticsBarRef.current.style.width = `${sealPct}%`;
      if (opticsStatusRef.current) {
        opticsStatusRef.current.textContent =
          sealPct > 75 ? 'ONLINE' : sealPct > 15 ? 'SYNCING' : 'STANDBY';
      }

      if (!prefersReduced && p >= 0.56 && !lastSnapPulse) {
        lastSnapPulse = true;
        shockwaveRadius = unit * 0.25;
        shockwaveAlpha = 0.85;
        spawnBurst(cx, cy, 18);
      } else if (p < 0.46) {
        lastSnapPulse = false;
      }

      ctx.clearRect(0, 0, width, height);

      // ─── ACT I: ARC REACTOR CORE (no expensive shadowBlur) ───
      const coreFade = 1 - smoothWindow(p, 0.72, 0.88, 1.05, 1.2) * 0.6;
      const corePower = 0.55 + easeOutCubic(clamp(p / 0.35)) * 0.45;
      const spinSpeed = 0.14 + p * 0.9;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = coreFade;

      const radial = ctx.createRadialGradient(0, 0, unit * 0.04, 0, 0, unit * 0.85);
      radial.addColorStop(0, `rgba(255, 247, 230, ${0.24 * corePower})`);
      radial.addColorStop(0.32, `rgba(226, 175, 86, ${0.18 * corePower})`);
      radial.addColorStop(1, 'rgba(6, 7, 9, 0)');
      ctx.fillStyle = radial;
      ctx.beginPath();
      ctx.arc(0, 0, unit * 0.85, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(time * spinSpeed * 0.4 + p * 1.6);
      ctx.strokeStyle = 'rgba(226, 175, 86, 0.42)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, unit * 0.52, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 10; i++) {
        const a0 = (i * Math.PI * 2) / 10 + 0.06;
        const a1 = ((i + 1) * Math.PI * 2) / 10 - 0.06;
        ctx.beginPath();
        ctx.arc(0, 0, unit * 0.44, a0, a1);
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(247, 212, 136, ${0.55 + corePower * 0.35})`
            : `rgba(212, 212, 216, ${0.42 + corePower * 0.3})`;
        ctx.lineWidth = unit * 0.04;
        ctx.stroke();
      }

      const triR = unit * 0.16;
      drawPolygon(
        [
          [0, -triR],
          [triR * 0.866, triR * 0.55],
          [-triR * 0.866, triR * 0.55],
        ],
        `rgba(255, 247, 230, ${0.18 + corePower * 0.22})`,
        `rgba(255, 247, 230, ${0.8 + corePower * 0.2})`,
        1.8
      );
      ctx.restore();

      // ─── ACT II: ARMOR PLATES FLYING INWARD ───
      const assembleT = easeInOutQuart(clamp((p - 0.18) / 0.42));
      const plateAlpha = smoothWindow(p, 0.14, 0.28, 0.88, 1.02);

      if (plateAlpha > 0.02) {
        const spread = (1 - assembleT) * unit * 1.4;
        const s = unit * 0.92;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalAlpha = plateAlpha;

        const leftPauldron: [number, number][] = [
          [-s * 0.62 - spread, -s * 0.18],
          [-s * 0.3 - spread, -s * 0.44],
          [-s * 0.24 - spread, -s * 0.16],
          [-s * 0.56 - spread, s * 0.08],
        ];
        drawPolygon(leftPauldron, 'rgba(135, 22, 24, 0.72)', 'rgba(226, 175, 86, 0.85)');
        drawPolygon(leftPauldron.map(([x, y]) => [-x, y]), 'rgba(135, 22, 24, 0.72)', 'rgba(226, 175, 86, 0.85)');

        const leftCheek: [number, number][] = [
          [-s * 0.28 - spread * 0.82, -s * 0.14],
          [-s * 0.14 - spread * 0.82, -s * 0.04],
          [-s * 0.16 - spread * 0.82, s * 0.28],
          [-s * 0.27 - spread * 0.82, s * 0.14],
        ];
        drawPolygon(leftCheek, 'rgba(153, 27, 27, 0.82)', 'rgba(247, 212, 136, 0.9)');
        drawPolygon(leftCheek.map(([x, y]) => [-x, y]), 'rgba(153, 27, 27, 0.82)', 'rgba(247, 212, 136, 0.9)');

        const jawOff = (1 - assembleT) * unit * 0.9;
        drawPolygon(
          [
            [-s * 0.13, s * 0.28 + jawOff],
            [s * 0.13, s * 0.28 + jawOff],
            [s * 0.09, s * 0.44 + jawOff],
            [-s * 0.09, s * 0.44 + jawOff],
          ],
          'rgba(195, 145, 58, 0.76)',
          '#F7D488'
        );
        ctx.restore();
      }

      // ─── ACT III: FACEPLATE & VISOR OPTICS ───
      const faceDropT = easeOutCubic(clamp((p - 0.5) / 0.24));
      const visorGlow = easeOutCubic(clamp((p - 0.68) / 0.16));

      if (faceDropT > 0.02) {
        const s = unit * 0.92;
        const dropY = -(1 - faceDropT) * unit * 1.1;

        ctx.save();
        ctx.translate(cx, cy + dropY);
        ctx.globalAlpha = clamp(faceDropT * 1.2);

        drawPolygon(
          [
            [-s * 0.18, -s * 0.34],
            [s * 0.18, -s * 0.34],
            [s * 0.23, -s * 0.12],
            [s * 0.16, s * 0.18],
            [s * 0.08, s * 0.3],
            [-s * 0.08, s * 0.3],
            [-s * 0.16, s * 0.18],
            [-s * 0.23, -s * 0.12],
          ],
          'rgba(22, 20, 26, 0.88)',
          'rgba(247, 212, 136, 0.92)',
          1.7
        );

        const eyeBase = 0.28 + visorGlow * 0.72;
        const leftEye: [number, number][] = [
          [-s * 0.17, -s * 0.08],
          [-s * 0.045, -s * 0.045],
          [-s * 0.055, -s * 0.015],
          [-s * 0.16, -s * 0.042],
        ];
        // Lightweight outer glow stroke instead of shadowBlur
        if (visorGlow > 0.2) {
          drawPolygon(leftEye, 'rgba(255, 247, 230, 0.25)', 'rgba(247, 212, 136, 0.45)', 6);
          drawPolygon(leftEye.map(([x, y]) => [-x, y]), 'rgba(255, 247, 230, 0.25)', 'rgba(247, 212, 136, 0.45)', 6);
        }
        drawPolygon(leftEye, `rgba(255, 250, 235, ${eyeBase})`, '#FFFFFF', 1.1);
        drawPolygon(leftEye.map(([x, y]) => [-x, y]), `rgba(255, 250, 235, ${eyeBase})`, '#FFFFFF', 1.1);
        ctx.restore();
      }

      if (shockwaveAlpha > 0.02) {
        ctx.beginPath();
        ctx.arc(cx, cy, shockwaveRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(247, 212, 136, ${shockwaveAlpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        shockwaveRadius += 14;
        shockwaveAlpha *= 0.9;
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.14;
        sp.life -= 1 / sp.maxLife;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 2.1, sp.y - sp.vy * 2.1);
        ctx.strokeStyle = sp.color;
        ctx.globalAlpha = sp.life;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    // Pause RAF completely when hero scrolls out of viewport!
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0 }
    );
    observer.observe(container);

    triggerPulseRef.current = (px: number, py: number) => {
      if (prefersReduced) return;
      shockwaveRadius = unitFromSize(width, height) * 0.14;
      shockwaveAlpha = 0.72;
      spawnBurst(px, py, 10);
    };

    function unitFromSize(w: number, h: number) {
      return Math.min(w, h) * 0.4;
    }

    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener('resize', resize);

    return () => {
      triggerPulseRef.current = null;
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[165vh] w-full bg-[#060709]"
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        onPointerDown={(e) => {
          const target = e.target as HTMLElement | null;
          if (target?.closest('button, a')) return;
          const rect = e.currentTarget.getBoundingClientRect();
          triggerPulseRef.current?.(e.clientX - rect.left, e.clientY - rect.top);
        }}
      >
        {!imgError ? (
          <img
            ref={bgImgRef}
            src={ASSETS.hallOfArmorGantry}
            alt="Subterranean Hall of Armor vault with glowing golden gantry ring"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_40%] opacity-55 will-change-transform"
          />
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(226,175,86,0.22),#060709_70%)]" />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060709]/80 via-[#060709]/35 to-[#060709]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060709]/80 via-transparent to-[#060709]/80"
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Lightweight rotating HUD telemetry rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] flex items-center justify-center overflow-hidden"
        >
          <svg
            viewBox="0 0 800 800"
            className="h-[min(84vw,660px)] w-[min(84vw,660px)] opacity-50"
            fill="none"
          >
            <g className="hud-spin-slow">
              <circle
                cx="400"
                cy="400"
                r="356"
                stroke="rgba(226,175,86,0.32)"
                strokeWidth="1"
                strokeDasharray="4 12"
              />
              <path
                d="M 400 32 A 368 368 0 0 1 660 140"
                stroke="#E2AF56"
                strokeWidth="2.2"
                strokeOpacity="0.7"
              />
              <path
                d="M 400 768 A 368 368 0 0 1 140 660"
                stroke="#B91C1C"
                strokeWidth="2.2"
                strokeOpacity="0.7"
              />
            </g>
            <g className="hud-spin-mid">
              <circle
                cx="400"
                cy="400"
                r="306"
                stroke="rgba(212,212,216,0.22)"
                strokeWidth="0.9"
                strokeDasharray="24 44"
              />
            </g>
          </svg>
        </div>

        {/* Left HUD panel (ref-driven, zero re-renders) */}
        <aside className="armor-panel armor-chamfer pointer-events-none absolute top-1/2 left-6 z-20 hidden w-44 -translate-y-1/2 flex-col gap-3 p-4 lg:flex">
          <div className="border-b border-white/10 pb-2">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#E2AF56]">
              REACTOR CORE
            </p>
            <p ref={powerTextRef} className="mt-0.5 font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
              42%
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] text-[#A1A1AA]">
              <span>CORE</span>
              <span ref={coreStatusRef} className="text-[#F7D488]">ACTIVE</span>
            </div>
            <div className="h-1 w-full overflow-hidden bg-white/10">
              <div
                ref={powerBarRef}
                className="h-full bg-gradient-to-r from-[#B91C1C] via-[#E2AF56] to-[#FFF7E6]"
                style={{ width: '42%' }}
              />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#A1A1AA]">
            <span>PHASE</span>
            <span ref={phaseRef} className="text-[#F4F4F5]">IGNITION</span>
          </div>
        </aside>

        {/* Right HUD panel (ref-driven, zero re-renders) */}
        <aside className="armor-panel armor-chamfer pointer-events-none absolute top-1/2 right-6 z-20 hidden w-44 -translate-y-1/2 flex-col gap-3 p-4 lg:flex">
          <div className="border-b border-white/10 pb-2">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#E2AF56]">
              TELEMETRY
            </p>
            <p ref={assemblyTextRef} className="mt-0.5 font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
              0%
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] text-[#A1A1AA]">
              <span>GANTRY</span>
              <span ref={gantryStatusRef} className="text-[#F7D488]">READY</span>
            </div>
            <div className="h-1 w-full overflow-hidden bg-white/10">
              <div
                ref={assemblyBarRef}
                className="h-full bg-gradient-to-r from-[#E2AF56] to-[#FFF7E6]"
                style={{ width: '0%' }}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] text-[#A1A1AA]">
              <span>OPTICS</span>
              <span ref={opticsStatusRef} className="text-[#F4F4F5]">STANDBY</span>
            </div>
            <div className="h-1 w-full overflow-hidden bg-white/10">
              <div
                ref={opticsBarRef}
                className="h-full bg-gradient-to-r from-[#991B1B] to-[#E2AF56]"
                style={{ width: '0%' }}
              />
            </div>
          </div>
        </aside>

        {/* ACT I */}
        <div
          ref={act1Ref}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center sm:px-6"
        >
          <p className="font-mono text-[11px] tracking-[0.26em] text-[#E2AF56] sm:text-xs">
            THE BLUEPRINT FOR YOUR FUTURE
          </p>
          <h1
            className="font-display text-metallic-sweep mt-3 max-w-3xl font-bold tracking-[0.06em]"
            style={{
              fontSize: 'clamp(2.2rem, 8.5vw, 4.9rem)',
              lineHeight: 1.04,
              textWrap: 'balance',
            }}
          >
            INSPIRIA 6.0
          </h1>
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenRegister}
              className="btn-sheen group inline-flex h-11 items-center gap-2 rounded-lg bg-[#E2AF56] px-7 font-mono text-xs font-semibold tracking-[0.14em] text-[#060709] hover:bg-[#F7D488] active:bg-[#F7D488] cursor-pointer"
            >
              <span>REGISTER</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* ACT II */}
        <div
          ref={act2Ref}
          style={{ opacity: 0, pointerEvents: 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-end px-4 pb-24 text-center sm:pb-28"
        >
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#E2AF56]">
            ACT II · ASSEMBLY
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wider text-[#F4F4F5] sm:text-3xl">
            TPC-PCE · New Panvel
          </h2>
        </div>

        {/* ACT III */}
        <div
          ref={act3Ref}
          style={{ opacity: 0, pointerEvents: 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-end px-4 pb-24 text-center sm:pb-28"
        >
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#E2AF56]">
            ACT III · READY
          </p>
          <button
            type="button"
            onClick={onSkipToEvents}
            className="btn-sheen mt-3 inline-flex h-11 items-center gap-2 rounded-lg bg-[#E2AF56] px-7 font-mono text-xs font-semibold tracking-[0.14em] text-[#060709] hover:bg-[#F7D488] active:bg-[#F7D488] cursor-pointer"
          >
            <span>ENTER</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

        {/* Chapter Scrubber with generous thumb tap targets */}
        <div className="absolute inset-x-0 bottom-5 z-30 mx-auto flex max-w-md flex-col items-center gap-1 px-4">
          <div className="flex w-full items-center justify-between font-mono text-[11px] text-[#D4D4D8]">
            <button type="button" onClick={() => jumpToProgress(0)} className="rounded px-2 py-2 hover:text-[#E2AF56] active:bg-white/[0.08] active:text-[#E2AF56] cursor-pointer">
              I · Core
            </button>
            <button type="button" onClick={() => jumpToProgress(0.49)} className="rounded px-2 py-2 hover:text-[#E2AF56] active:bg-white/[0.08] active:text-[#E2AF56] cursor-pointer">
              II · Armor
            </button>
            <button type="button" onClick={() => jumpToProgress(0.92)} className="rounded px-2 py-2 hover:text-[#E2AF56] active:bg-white/[0.08] active:text-[#E2AF56] cursor-pointer">
              III · HUD
            </button>
            <button type="button" onClick={onSkipToEvents} className="rounded px-2 py-2 text-[#E2AF56] hover:text-[#F7D488] active:bg-[#E2AF56]/15 cursor-pointer">
              Skip
            </button>
          </div>
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-gradient-to-r from-[#991B1B] via-[#E2AF56] to-[#FFF7E6]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
