import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface HoloProjectionStageProps {
  /** Optional custom logo or React node rendered inside the floating 3D hologram field */
  logoSlot?: ReactNode;
  /** Primary title displayed inside the default emblem */
  label?: string;
  /** Secondary monospace descriptor */
  sublabel?: string;
  /** Small emitter readout badge */
  badge?: string;
  /** Compact mode for embedding inside tabs (e.g. Speaker announce bay) */
  compact?: boolean;
  /** Standalone section wrapper id when rendered as its own page band */
  sectionId?: string;
}

/**
 * Reusable 3D Glassy Holographic Projection Chamber.
 * Sculpted circular emitter puck + soft feathered volumetric beam + frosted floating glass pane
 * with moving specular light sweep + layered 3D orbital gyro rings.
 * Pass any future SVG or <img> via `logoSlot` without modifying gallery images.
 */
export function HoloProjectionStage({
  logoSlot,
  label = 'INSPIRIA 6.0',
  sublabel = 'TPC-PCE · NEW PANVEL',
  badge = 'HOLO // 06',
  compact = false,
  sectionId,
}: HoloProjectionStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { ref: sectionRef, revealed } = useRevealOnScroll<HTMLDivElement>(0.15);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [chargeCount, setChargeCount] = useState(0);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const handleChargeTap = () => setChargeCount((c) => c + 1);
  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const projector = (
    <div
      ref={stageRef}
      role="button"
      tabIndex={0}
      aria-label={`Pulse ${label} hologram projection`}
      onClick={handleChargeTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleChargeTap();
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className={`relative mx-auto flex cursor-pointer flex-col items-center justify-end select-none ${
        compact
          ? 'h-[235px] w-full max-w-[270px]'
          : 'h-[280px] w-full max-w-[300px] sm:h-[320px] sm:max-w-[350px]'
      }`}
    >
      {/* Ambient feathered room glow (no hard edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-4"
        style={{
          background:
            'radial-gradient(56% 52% at 50% 60%, rgba(186,230,253,0.16) 0%, rgba(226,175,86,0.08) 46%, transparent 78%)',
        }}
      />

      {/* Feathered Volumetric Light Cone (soft CSS mask eliminates sharp trapezoid cut) */}
      <div
        aria-hidden="true"
        className="holo-beam-shimmer pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2"
        style={{
          width: compact ? '210px' : '270px',
          height: compact ? '170px' : '225px',
          background:
            'radial-gradient(ellipse 52% 95% at 50% 100%, rgba(214,240,252,0.34) 0%, rgba(186,230,253,0.14) 42%, rgba(226,175,86,0.05) 68%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.95) 14%, rgba(0,0,0,0.75) 68%, transparent 100%)',
          maskImage:
            'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.95) 14%, rgba(0,0,0,0.75) 68%, transparent 100%)',
          clipPath: 'polygon(22% 100%, 78% 100%, 100% 0%, 0% 0%)',
        }}
      />

      {/* Vertical moving light rays inside projection beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 left-1/2 flex -translate-x-1/2 items-end justify-center gap-7 opacity-40"
      >
        <span className="holo-ray-rise h-24 w-px bg-gradient-to-t from-[#E6F4FA]/70 via-[#E2AF56]/30 to-transparent" />
        <span className="holo-ray-rise h-32 w-px bg-gradient-to-t from-[#FFFFFF]/80 via-[#C8DCE8]/35 to-transparent [animation-delay:1.1s]" />
        <span className="holo-ray-rise h-24 w-px bg-gradient-to-t from-[#E6F4FA]/70 via-[#E2AF56]/30 to-transparent [animation-delay:2.1s]" />
      </div>

      {/* Floating 3D Glassy Hologram Chamber */}
      <div
        className={`relative z-10 flex w-full flex-col items-center justify-center transition-transform duration-300 ease-out ${
          compact ? 'mb-11' : 'mb-14'
        }`}
        style={{
          transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className={`holo-float holo-glass-pane relative flex flex-col items-center justify-center overflow-hidden rounded-2xl ${
            compact
              ? 'h-[142px] w-[205px] px-4'
              : 'h-[178px] w-[245px] px-5 sm:h-[196px] sm:w-[278px]'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Moving diagonal glass specular light sheen */}
          <div
            aria-hidden="true"
            className="holo-glass-sweep pointer-events-none absolute inset-y-0 left-0 w-24"
          />

          {/* Top & bottom crisp refractive glass edge highlights */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FFFFFF]/75 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E2AF56]/70 to-transparent"
          />

          {/* Corner machined micro-brackets */}
          <span
            aria-hidden="true"
            className="absolute top-2 left-2 h-3 w-3 rounded-tl border-t-[1.5px] border-l-[1.5px] border-[#E6F4FA]/80"
          />
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 h-3 w-3 rounded-tr border-t-[1.5px] border-r-[1.5px] border-[#E6F4FA]/80"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-2 h-3 w-3 rounded-bl border-b-[1.5px] border-l-[1.5px] border-[#E2AF56]/80"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 h-3 w-3 rounded-br border-b-[1.5px] border-r-[1.5px] border-[#E2AF56]/80"
          />

          {/* Horizontal laser scan sweep */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="holo-scan-line h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#E6F4FA]/85 to-transparent" />
          </div>

          {/* Tap-to-charge burst ring */}
          {chargeCount > 0 && (
            <span
              key={chargeCount}
              aria-hidden="true"
              className="holo-charge-burst pointer-events-none absolute inset-3 rounded-full border-2 border-[#E6F4FA]/85"
            />
          )}

          {/* Replaceable logo slot OR 3D layered geometric emblem */}
          {logoSlot ? (
            <div className="relative z-10 flex items-center justify-center">
              {logoSlot}
            </div>
          ) : (
            <div
              className="relative z-10 flex flex-col items-center text-center"
              style={{ transform: 'translateZ(26px)' }}
            >
              {/* Layered 3D Orbital Gyro Emblem */}
              <div
                className={`relative flex items-center justify-center ${
                  compact ? 'h-16 w-16' : 'h-22 w-22 sm:h-24 sm:w-24'
                }`}
              >
                {/* Tilted 3D ice-cyan orbital ring */}
                <span
                  aria-hidden="true"
                  className="holo-orbit-a pointer-events-none absolute inset-0 rounded-full border border-[#C8DCE8]/65"
                />
                {/* Tilted 3D warm-gold orbital ring */}
                <span
                  aria-hidden="true"
                  className="holo-orbit-b pointer-events-none absolute inset-1 rounded-full border border-dashed border-[#E2AF56]/80"
                />

                <svg
                  viewBox="0 0 120 120"
                  className={compact ? 'h-14 w-14' : 'h-18 w-18 sm:h-20 sm:w-20'}
                  fill="none"
                >
                  <defs>
                    <radialGradient id="holoCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                      <stop offset="35%" stopColor="#E2AF56" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#E2AF56" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="60" cy="60" r="44" fill="url(#holoCoreGlow)" />
                  <polygon
                    points="60,16 98,38 98,82 60,104 22,82 22,38"
                    fill="rgba(200,220,232,0.08)"
                    stroke="#E6F4FA"
                    strokeOpacity="0.85"
                    strokeWidth="1.4"
                  />
                  <polygon
                    points="60,33 84,76 36,76"
                    fill="rgba(226,175,86,0.22)"
                    stroke="#F7D488"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points="60,46 73,70 47,70"
                    fill="rgba(255,247,230,0.45)"
                  />
                  <circle cx="60" cy="63" r="4" fill="#FFFFFF" />
                </svg>
              </div>

              <p
                className={`font-display font-bold tracking-[0.2em] text-[#F4F8FB] ${
                  compact ? 'mt-1.5 text-sm' : 'mt-2 text-base sm:text-lg'
                }`}
                style={{ textShadow: '0 0 20px rgba(200,220,232,0.55)' }}
              >
                {label}
              </p>
              {sublabel && (
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.22em] text-[#F7D488]/90">
                  {sublabel}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sculpted 3D Brushed-Metal & Optical Glass Emitter Base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center"
      >
        {/* Upper glowing optical lens ellipse */}
        <div
          className={`relative flex items-center justify-center ${
            compact ? 'h-32 w-32 -mb-[66px]' : 'h-44 w-44 -mb-[88px] sm:h-48 sm:w-48 sm:-mb-[96px]'
          }`}
          style={{ transform: 'perspective(540px) rotateX(74deg)' }}
        >
          {/* Outer metallic bevel housing */}
          <div className="absolute inset-0 rounded-full border-[3px] border-[#525866]/80 bg-[radial-gradient(circle,rgba(186,230,253,0.22)_0%,rgba(14,17,24,0.92)_68%)] shadow-[0_14px_30px_rgba(0,0,0,0.75)]" />
          {/* Counter-rotating laser calibration ring */}
          <div className="hud-spin-slow absolute inset-2.5 rounded-full border-2 border-dashed border-[#E2AF56]/80" />
          {/* Secondary crisp ice ring */}
          <div className="hud-spin-mid absolute inset-5 rounded-full border border-[#E6F4FA]/75" />
          {/* Inner emitter glass lens */}
          <div className="absolute inset-9 rounded-full border border-[#FFFFFF]/80 bg-[radial-gradient(circle,rgba(255,255,255,0.88)_0%,rgba(186,230,253,0.52)_45%,transparent_80%)]" />
        </div>

        {/* Metallic pedestal rim thickness */}
        <div
          className={`rounded-b-full border-x border-b border-[#C8DCE8]/25 bg-gradient-to-b from-[#232730] via-[#11141A] to-[#060709] ${
            compact ? 'h-3.5 w-[132px]' : 'h-4 w-[176px] sm:w-[192px]'
          }`}
          style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.7), inset 0 -1px 0 rgba(226,175,86,0.35)' }}
        />
      </div>

      {/* Micro emitter badge */}
      <div className="relative z-10 mt-auto pb-0 font-mono text-[10px] tracking-[0.22em] text-[#C8DCE8]/75">
        {badge}
      </div>
    </div>
  );

  if (!sectionId) {
    return projector;
  }

  return (
    <section
      id={sectionId}
      className="relative z-10 overflow-hidden border-y border-white/[0.06] bg-[#07090E]/55 py-12 sm:py-16"
    >
      {/* Faint horizontal horizon line tying into movie workshop aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#C8DCE8]/[0.08] to-transparent"
      />

      <div
        ref={sectionRef}
        className={`scroll-reveal mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 text-center sm:flex-row sm:justify-between sm:gap-10 sm:px-6 sm:text-left ${
          revealed ? 'is-revealed' : ''
        }`}
      >
        <div className="max-w-md">
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#E2AF56]">
            CORE IDENTITY · 2026
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
            Engineering the Next Frontier
          </h2>
          <p className="mt-2.5 text-sm leading-[1.68] text-[#A1A1AA]">
            A flagship technical symposium by Pillai College of Engineering, New
            Panvel—built to turn classroom theory into real-world clarity.
          </p>
          <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#C8DCE8]/70">
            TAP EMITTER TO PULSE CORE
          </p>
        </div>

        <div className="w-full shrink-0 sm:w-auto">{projector}</div>
      </div>
    </section>
  );
}
