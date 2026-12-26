import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { BorderBeam } from './BorderBeam';

interface DoomsdayMaskRevealProps {
  onOpenRegister: () => void;
}

export function DoomsdayMaskReveal({ onOpenRegister }: DoomsdayMaskRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isLifted, setIsLifted] = useState(false);
  const [seamActive, setSeamActive] = useState(false);
  const [shockCount, setShockCount] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeamActive(true);
          window.setTimeout(() => {
            setIsLifted(true);
            setShockCount((c) => c + 1);
          }, 220);
          window.setTimeout(() => setSeamActive(false), 950);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleMask = () => {
    setSeamActive(true);
    setShockCount((c) => c + 1);
    setIsLifted((prev) => !prev);
    window.setTimeout(() => setSeamActive(false), 820);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      ref={sectionRef}
      id="finale"
      className="relative z-10 overflow-hidden py-14 sm:py-20"
    >
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <div
          className={`relative overflow-hidden rounded-2xl px-6 py-8 text-center transition-colors duration-700 sm:px-10 sm:py-11 ${
            isLifted ? 'armor-panel' : 'doom-panel'
          }`}
        >
          {isLifted && <BorderBeam />}

          {/* Subtle ambient radial shift: Latverian emerald -> Stark warm gold */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: isLifted ? 0 : 1,
              background:
                'radial-gradient(circle at 50% 42%, rgba(16,185,129,0.22), rgba(6,78,59,0.12) 38%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: isLifted ? 1 : 0,
              background:
                'radial-gradient(circle at 50% 42%, rgba(226,175,86,0.22), rgba(153,27,27,0.1) 42%, transparent 72%)',
            }}
          />

          <p
            className={`relative z-10 font-mono text-[11px] tracking-[0.26em] transition-colors duration-700 ${
              isLifted ? 'text-[#E2AF56]' : 'text-[#10B981]'
            }`}
          >
            {isLifted ? 'SAME MIND · NEW ERA' : 'DOOMSDAY PROTOCOL'}
          </p>

          {/* Interactive Sculpted Hooded Mask Assembly */}
          <div
            role="button"
            tabIndex={0}
            aria-label={isLifted ? 'Seal forged mask' : 'Lift forged mask to reveal core'}
            onClick={toggleMask}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMask();
              }
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="group relative z-10 mx-auto mt-4 flex h-[240px] w-[228px] cursor-pointer items-center justify-center sm:h-[300px] sm:w-[280px] md:h-[330px] md:w-[310px] focus-visible:rounded-2xl"
          >
            <div
              className="relative h-full w-full transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Expanding emerald/gold shockwave ring on toggle */}
              {shockCount > 0 && (
                <span
                  key={shockCount}
                  aria-hidden="true"
                  className={`doom-shockwave pointer-events-none absolute top-1/2 left-1/2 z-20 -mt-28 -ml-28 h-56 w-56 rounded-full border-2 ${
                    isLifted ? 'border-[#E2AF56]/80' : 'border-[#10B981]/80'
                  }`}
                />
              )}
              {/* Layer A: Sculpted Latverian Emerald Cloak & Hood (stays framing the reveal!) */}
              <svg
                viewBox="0 0 360 380"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="cowlOuter" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor={isLifted ? '#1A2421' : '#0B4A38'} />
                    <stop offset="45%" stopColor={isLifted ? '#0F1413' : '#063326'} />
                    <stop offset="100%" stopColor="#040607" />
                  </linearGradient>
                  <linearGradient id="cowlLeftDrape" x1="0" y1="0" x2="1" y2="0.7">
                    <stop offset="0%" stopColor={isLifted ? '#1B201F' : '#0C543E'} />
                    <stop offset="70%" stopColor={isLifted ? '#0B0E0E' : '#032018'} />
                    <stop offset="100%" stopColor="#020605" />
                  </linearGradient>
                  <linearGradient id="cowlRightDrape" x1="1" y1="0" x2="0" y2="0.7">
                    <stop offset="0%" stopColor={isLifted ? '#1B201F' : '#0C543E'} />
                    <stop offset="70%" stopColor={isLifted ? '#0B0E0E' : '#032018'} />
                    <stop offset="100%" stopColor="#020605" />
                  </linearGradient>
                  <radialGradient id="cavityGlow" cx="50%" cy="46%" r="52%">
                    <stop
                      offset="0%"
                      stopColor={isLifted ? 'rgba(226,175,86,0.34)' : 'rgba(16,185,129,0.22)'}
                    />
                    <stop offset="55%" stopColor="rgba(4,6,8,0.88)" />
                    <stop offset="100%" stopColor="#030506" />
                  </radialGradient>
                </defs>

                {/* Draped shoulder mantle fading into bottom */}
                <path
                  d="M180 18 C92 18 46 84 36 196 L18 358 L342 358 L324 196 C314 84 268 18 180 18 Z"
                  fill="url(#cowlOuter)"
                  stroke={isLifted ? 'rgba(226,175,86,0.32)' : 'rgba(16,185,129,0.38)'}
                  strokeWidth="1.5"
                />

                {/* Inner shadow hood cavity */}
                <path
                  d="M180 48 C118 48 82 104 82 192 C82 262 118 312 180 318 C242 312 278 262 278 192 C278 104 242 48 180 48 Z"
                  fill="url(#cavityGlow)"
                />

                {/* Left layered cloth fold */}
                <path
                  d="M180 22 C110 28 66 94 56 202 C50 258 46 312 36 356 L98 356 C92 310 86 254 88 196 C90 112 126 56 180 46 Z"
                  fill="url(#cowlLeftDrape)"
                />
                <path
                  d="M180 46 C126 56 90 112 88 196 C86 252 91 298 98 340"
                  stroke={isLifted ? '#E2AF56' : '#10B981'}
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <path
                  d="M114 78 C90 128 76 198 72 288"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.2"
                />

                {/* Right layered cloth fold */}
                <path
                  d="M180 22 C250 28 294 94 304 202 C310 258 314 312 324 356 L262 356 C268 310 274 254 272 196 C270 112 234 56 180 46 Z"
                  fill="url(#cowlRightDrape)"
                />
                <path
                  d="M180 46 C234 56 270 112 272 196 C274 252 269 298 262 340"
                  stroke={isLifted ? '#E2AF56' : '#10B981'}
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <path
                  d="M246 78 C270 128 284 198 288 288"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.2"
                />

                {/* Subtle inner gold-emerald cloak clasps */}
                <circle
                  cx="106"
                  cy="318"
                  r="10"
                  fill="#17191E"
                  stroke={isLifted ? '#E2AF56' : '#10B981'}
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                />
                <circle
                  cx="254"
                  cy="318"
                  r="10"
                  fill="#17191E"
                  stroke={isLifted ? '#E2AF56' : '#10B981'}
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                />
                <path
                  d="M116 320 Q180 342 244 320"
                  stroke={isLifted ? 'rgba(226,175,86,0.45)' : 'rgba(16,185,129,0.45)'}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Layer B: Luminous Golden Arc Reactor Core Inside Hood */}
              <div
                className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-4 transition-all duration-700 ease-out ${
                  isLifted ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
              >
                <svg viewBox="0 0 220 220" className="h-44 w-44 sm:h-48 sm:w-48" fill="none">
                  <defs>
                    <radialGradient id="coreBloom" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.55" />
                      <stop offset="40%" stopColor="#E2AF56" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#E2AF56" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="110" cy="110" r="92" fill="url(#coreBloom)" />
                  <circle
                    cx="110"
                    cy="110"
                    r="76"
                    stroke="#E2AF56"
                    strokeOpacity="0.48"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    className="hud-spin-slow"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="60"
                    stroke="#F7D488"
                    strokeWidth="5"
                    strokeDasharray="16 10"
                    className="hud-spin-mid"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="44"
                    stroke="#FFF7E6"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  {/* New-element triangular Stark core */}
                  <polygon
                    points="110,68 148,136 72,136"
                    fill="rgba(255,247,230,0.22)"
                    stroke="#FFF7E6"
                    strokeWidth="2.4"
                  />
                  <polygon
                    points="110,84 132,124 88,124"
                    fill="#FFF7E6"
                    fillOpacity="0.72"
                  />
                </svg>
                <span className="font-display -mt-1 text-xs font-bold tracking-[0.28em] text-[#F7D488]">
                  INSPIRIA 6.0
                </span>
              </div>

              {/* Layer C: Articulated Forged-Steel Dr. Doom Faceplate */}
              <svg
                viewBox="0 0 360 380"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  <linearGradient id="ironPlate" x1="0.15" y1="0" x2="0.85" y2="1">
                    <stop offset="0%" stopColor="#F4F4F5" />
                    <stop offset="22%" stopColor="#B8BCC4" />
                    <stop offset="52%" stopColor="#6E737D" />
                    <stop offset="82%" stopColor="#3F444D" />
                    <stop offset="100%" stopColor="#1E2025" />
                  </linearGradient>
                  <linearGradient id="ironDark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#717782" />
                    <stop offset="55%" stopColor="#3B3F47" />
                    <stop offset="100%" stopColor="#17191D" />
                  </linearGradient>
                  <linearGradient id="ironLeftBevel" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#373B42" />
                    <stop offset="45%" stopColor="#A6ABB3" />
                    <stop offset="100%" stopColor="#E4E4E7" />
                  </linearGradient>
                  <linearGradient id="ironRightBevel" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="#26292E" />
                    <stop offset="45%" stopColor="#7B808A" />
                    <stop offset="100%" stopColor="#D4D4D8" />
                  </linearGradient>
                  <linearGradient id="doomEye" x1="0" y1="0" x2="1" y2="0.5">
                    <stop offset="0%" stopColor="#A7F3D0" />
                    <stop offset="45%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <pattern id="brushedGrain" width="40" height="4" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="1" x2="40" y2="1" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6" />
                    <line x1="0" y1="3" x2="40" y2="3" stroke="rgba(0,0,0,0.14)" strokeWidth="0.6" />
                  </pattern>
                  <clipPath id="faceClip">
                    <path d="M180 68 L238 86 L258 136 L252 214 L228 272 L180 298 L132 272 L108 214 L102 136 L122 86 Z" />
                  </clipPath>
                </defs>

                {/* PIECE 1: Forehead / Sculpted Brow Crown (lifts upward) */}
                <g
                  className={`doom-piece ${isLifted ? 'doom-brow-open' : ''}`}
                  style={{ transformOrigin: '180px 128px' }}
                >
                  <path
                    d="M180 66 L236 84 L256 130 L226 146 L180 138 L134 146 L104 130 L124 84 Z"
                    fill="url(#ironPlate)"
                    stroke="#111317"
                    strokeWidth="2"
                  />
                  {/* Center forehead crest & highlight */}
                  <path
                    d="M180 68 L202 88 L194 139 L180 144 L166 139 L158 88 Z"
                    fill="url(#ironLeftBevel)"
                    opacity="0.72"
                  />
                  {/* Heavy angled brow ridges */}
                  <path
                    d="M112 128 L176 144 L176 156 L114 142 Z"
                    fill="url(#ironDark)"
                    stroke="#181B20"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M248 128 L184 144 L184 156 L246 142 Z"
                    fill="url(#ironDark)"
                    stroke="#181B20"
                    strokeWidth="1.2"
                  />
                  {/* Temple bevel rivets */}
                  <circle cx="131" cy="96" r="2.6" fill="#272A30" stroke="#D4D4D8" strokeWidth="0.6" />
                  <circle cx="229" cy="96" r="2.6" fill="#272A30" stroke="#D4D4D8" strokeWidth="0.6" />
                  {/* Subtle brushed metal grain overlay */}
                  <path
                    d="M180 66 L236 84 L256 130 L226 146 L180 138 L134 146 L104 130 L124 84 Z"
                    fill="url(#brushedGrain)"
                  />
                  {/* Sharp top rim gleam */}
                  <path d="M126 85 L180 68 L234 85" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" />
                </g>

                {/* PIECE 2: Left Cheek, Orbital Socket & Glowing Emerald Eye (splits left) */}
                <g
                  className={`doom-piece ${isLifted ? 'doom-left-open' : ''}`}
                  style={{ transformOrigin: '132px 190px' }}
                >
                  <path
                    d="M104 132 L134 146 L174 154 L174 226 L124 236 L106 206 Z"
                    fill="url(#ironLeftBevel)"
                    stroke="#111317"
                    strokeWidth="2"
                  />
                  {/* Recessed dark cheekbone plane */}
                  <path
                    d="M112 186 L168 178 L168 214 L124 224 Z"
                    fill="url(#ironDark)"
                    opacity="0.72"
                  />
                  {/* Deep angular eye cavity */}
                  <path
                    d="M118 156 L166 164 L162 182 L124 176 Z"
                    fill="#040807"
                    stroke="#27272A"
                    strokeWidth="1.4"
                  />
                  {/* Glowing emerald lens slit */}
                  <path
                    d="M124 162 L160 168 L158 176 L128 171 Z"
                    fill="url(#doomEye)"
                    className={isLifted ? '' : 'doom-eye-pulse'}
                  />
                  <line x1="130" y1="167" x2="156" y2="171" stroke="#ECFDF5" strokeWidth="1.2" opacity="0.85" />
                  {/* Cheek rivet */}
                  <circle cx="117" cy="202" r="2.4" fill="#272A30" stroke="#D4D4D8" strokeWidth="0.6" />
                </g>

                {/* PIECE 3: Right Cheek, Orbital Socket & Glowing Emerald Eye (splits right) */}
                <g
                  className={`doom-piece ${isLifted ? 'doom-right-open' : ''}`}
                  style={{ transformOrigin: '228px 190px' }}
                >
                  <path
                    d="M256 132 L226 146 L186 154 L186 226 L236 236 L254 206 Z"
                    fill="url(#ironRightBevel)"
                    stroke="#111317"
                    strokeWidth="2"
                  />
                  {/* Recessed dark cheekbone plane */}
                  <path
                    d="M248 186 L192 178 L192 214 L236 224 Z"
                    fill="url(#ironDark)"
                    opacity="0.72"
                  />
                  {/* Deep angular eye cavity */}
                  <path
                    d="M242 156 L194 164 L198 182 L236 176 Z"
                    fill="#040807"
                    stroke="#27272A"
                    strokeWidth="1.4"
                  />
                  {/* Glowing emerald lens slit */}
                  <path
                    d="M236 162 L200 168 L202 176 L232 171 Z"
                    fill="url(#doomEye)"
                    className={isLifted ? '' : 'doom-eye-pulse'}
                  />
                  <line x1="230" y1="167" x2="204" y2="171" stroke="#ECFDF5" strokeWidth="1.2" opacity="0.85" />
                  {/* Cheek rivet */}
                  <circle cx="243" cy="202" r="2.4" fill="#272A30" stroke="#D4D4D8" strokeWidth="0.6" />
                </g>

                {/* PIECE 4: Sculpted Nose Bridge Spine (retracts with brow) */}
                <g
                  className={`doom-piece ${isLifted ? 'doom-nose-open' : ''}`}
                  style={{ transformOrigin: '180px 178px' }}
                >
                  <path
                    d="M172 138 L188 138 L196 206 L180 218 L164 206 Z"
                    fill="url(#ironPlate)"
                    stroke="#14161B"
                    strokeWidth="1.6"
                  />
                  <line x1="180" y1="140" x2="180" y2="215" stroke="#FFFFFF" strokeOpacity="0.62" strokeWidth="1.2" />
                  {/* Nostril vents */}
                  <path d="M167 204 L176 210" stroke="#090B0D" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M193 204 L184 210" stroke="#090B0D" strokeWidth="2.8" strokeLinecap="round" />
                </g>

                {/* PIECE 5: Armored Respirator Jaw & 7-Slat Mouth Grille (drops downward) */}
                <g
                  className={`doom-piece ${isLifted ? 'doom-jaw-open' : ''}`}
                  style={{ transformOrigin: '180px 256px' }}
                >
                  <path
                    d="M120 226 L180 216 L240 226 L228 274 L180 298 L132 274 Z"
                    fill="url(#ironPlate)"
                    stroke="#111317"
                    strokeWidth="2"
                  />
                  {/* Recessed mouthpiece cavity */}
                  <path
                    d="M138 234 L222 234 L216 268 L144 268 Z"
                    fill="#0D0F12"
                    stroke="#52525B"
                    strokeWidth="1.4"
                  />
                  {/* 7 machined vertical breather grille slats */}
                  {[147, 158, 169, 180, 191, 202, 213].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="238"
                      x2={x}
                      y2="264"
                      stroke="#A1A1AA"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Chin guard bevel & rivets */}
                  <path
                    d="M150 274 L180 290 L210 274"
                    stroke="#E4E4E7"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <circle cx="132" cy="240" r="2.2" fill="#272A30" stroke="#D4D4D8" strokeWidth="0.6" />
                  <circle cx="228" cy="240" r="2.2" fill="#272A30" stroke="#D4D4D8" strokeWidth="0.6" />
                  <path
                    d="M120 226 L180 216 L240 226 L228 274 L180 298 L132 274 Z"
                    fill="url(#brushedGrain)"
                  />
                </g>

                {/* Metallic sheen sweep across sealed mask */}
                {!isLifted && (
                  <g clipPath="url(#faceClip)">
                    <rect
                      x="0"
                      y="50"
                      width="70"
                      height="260"
                      fill="rgba(255,255,255,0.22)"
                      className="doom-sheen-sweep"
                    />
                  </g>
                )}

                {/* Mechanical energy seam flash during transition */}
                {seamActive && (
                  <line
                    x1="180"
                    y1="62"
                    x2="180"
                    y2="302"
                    stroke={isLifted ? '#F7D488' : '#34D399'}
                    strokeWidth="3.5"
                    className="doom-seam-flash"
                  />
                )}
              </svg>
            </div>
          </div>

          <h2 className="relative z-10 font-display mt-2 text-2xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
            {isLifted ? 'Behind Every Mask Is a Builder' : 'Every Era Needs a Mask'}
          </h2>
          <p className="relative z-10 mt-1.5 font-mono text-[11px] text-[#A1A1AA]">
            {isLifted ? 'Click the core or button to seal' : 'Click the mask or button to disengage'}
          </p>

          <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={toggleMask}
              className={`h-10 rounded-lg border px-5 font-mono text-xs tracking-wider transition-colors cursor-pointer ${
                isLifted
                  ? 'border-[#E2AF56]/60 text-[#E2AF56] hover:bg-[#E2AF56]/14'
                  : 'border-[#10B981]/60 text-[#10B981] hover:bg-[#10B981]/14'
              }`}
            >
              {isLifted ? 'SEAL MASK' : 'LIFT MASK'}
            </button>

            <button
              type="button"
              onClick={onOpenRegister}
              className="btn-sheen inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#E2AF56] px-6 font-mono text-xs font-semibold tracking-wider text-[#060709] hover:bg-[#F7D488] active:bg-[#F7D488] cursor-pointer"
            >
              <span>REGISTER</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
