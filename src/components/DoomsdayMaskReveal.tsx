import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BorderBeam } from './BorderBeam';

interface DoomsdayMaskRevealProps {
  onOpenRegister: () => void;
}

export function DoomsdayMaskReveal({ onOpenRegister }: DoomsdayMaskRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isLifted, setIsLifted] = useState(false);

  // Trigger reveal cleanly once when scrolled into view (zero per-pixel React state churn!)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLifted(true);
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="finale"
      className="relative z-10 overflow-hidden py-12 sm:py-16"
    >
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <div
          className={`relative overflow-hidden rounded-2xl p-6 text-center transition-colors duration-500 sm:p-10 ${
            isLifted ? 'armor-panel' : 'doom-panel'
          }`}
        >
          {isLifted && <BorderBeam />}

          <p
            className={`font-mono text-[11px] tracking-[0.26em] transition-colors duration-500 ${
              isLifted ? 'text-[#E2AF56]' : 'text-[#10B981]'
            }`}
          >
            {isLifted ? 'SAME MIND · NEW ERA' : 'DOOMSDAY PROTOCOL'}
          </p>

          {/* Hooded Steel Mask -> Golden Arc Reactor Reveal */}
          <div className="relative mx-auto mt-5 flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60">
            {/* Underlying Golden Reactor Echo */}
            <div
              className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-out ${
                isLifted ? 'scale-100 opacity-100' : 'scale-90 opacity-15'
              }`}
            >
              <svg viewBox="0 0 220 220" className="h-40 w-40" fill="none">
                <circle
                  cx="110"
                  cy="110"
                  r="88"
                  stroke="#E2AF56"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                  className="hud-spin-slow"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="64"
                  stroke="#F7D488"
                  strokeWidth="3"
                  strokeDasharray="24 12"
                  className="hud-spin-mid"
                />
                <polygon
                  points="110,64 152,138 68,138"
                  fill="rgba(255,247,230,0.18)"
                  stroke="#FFF7E6"
                  strokeWidth="2"
                />
              </svg>
              <span className="mt-1 font-display text-sm font-bold tracking-[0.2em] text-[#F7D488]">
                INSPIRIA 6.0
              </span>
            </div>

            {/* Lifting Brushed-Steel Dr. Doom Mask */}
            <div
              className={`relative z-10 flex h-full w-full items-center justify-center transition-all duration-700 ease-out ${
                isLifted
                  ? '-translate-y-24 scale-90 opacity-0 pointer-events-none'
                  : 'translate-y-0 scale-100 opacity-100'
              }`}
            >
              <svg viewBox="0 0 240 240" className="h-48 w-48 sm:h-56 sm:w-56" fill="none">
                <defs>
                  <linearGradient id="doomHood" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#064E3B" />
                    <stop offset="50%" stopColor="#022C22" />
                    <stop offset="100%" stopColor="#090D0C" />
                  </linearGradient>
                  <linearGradient id="doomSteel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E4E4E7" />
                    <stop offset="50%" stopColor="#71717A" />
                    <stop offset="100%" stopColor="#27272A" />
                  </linearGradient>
                </defs>
                <path
                  d="M120 14 C62 14, 34 62, 30 132 L46 218 L194 218 L210 132 C206 62, 178 14, 120 14 Z"
                  fill="url(#doomHood)"
                  stroke="#10B981"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <path
                  d="M120 48 L164 68 L172 132 L154 184 L120 202 L86 184 L68 132 L76 68 Z"
                  fill="url(#doomSteel)"
                  stroke="#D4D4D8"
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                />
                <line x1="120" y1="50" x2="120" y2="200" stroke="#18181B" strokeWidth="1.4" />
                <polygon points="82,118 110,126 108,136 86,129" fill="#10B981" />
                <polygon points="158,118 130,126 132,136 154,129" fill="#10B981" />
                <path
                  d="M94 156 L146 156 M97 166 L143 166 M101 176 L139 176"
                  stroke="#09090B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <h2 className="font-display mt-2 text-xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
            {isLifted ? 'Behind Every Mask Is a Builder' : 'Every Era Needs a Mask'}
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsLifted((prev) => !prev)}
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
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#E2AF56] px-5 font-mono text-xs font-semibold tracking-wider text-[#060709] hover:bg-[#F7D488] cursor-pointer"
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
