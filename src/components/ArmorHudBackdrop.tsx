import { useEffect, useRef } from 'react';

/**
 * Movie-matched Stark Workshop Drafting Table & 1974 Expo Astrolabe background.
 * Uses pure CSS data-URI crosshair blueprint pattern + two scroll-coupled SVG rings
 * driven directly via DOM transform refs (zero React re-renders, 60fps).
 */
export function ArmorHudBackdrop() {
  const outerRingRef = useRef<SVGGElement>(null);
  const innerRingRef = useRef<SVGGElement>(null);
  const gridParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = y / maxScroll;

      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `rotate(${(progress * 90).toFixed(2)}deg)`;
      }
      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `rotate(${(-progress * 140).toFixed(2)}deg)`;
      }
      if (gridParallaxRef.current) {
        // Subtle parallax shift matching Tony's transparent blueprint glass
        gridParallaxRef.current.style.transform = `translate3d(0, ${(-y * 0.06).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Layer 1: Stark Expo Architectural Blueprint Crosshair Grid (parallax-linked) */}
      <div
        ref={gridParallaxRef}
        className="stark-blueprint-grid absolute -inset-y-48 inset-x-0 opacity-80 will-change-transform"
      />

      {/* Layer 2: Subtle Movie-Accurate Arc Astrolabe & Element Synthesis Lattice */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1000 1000"
          className="h-[min(125vw,980px)] w-[min(125vw,980px)] opacity-[0.16]"
          fill="none"
        >
          {/* Fixed cardinal axis lines (Stark drafting table hairlines) */}
          <line x1="500" y1="30" x2="500" y2="970" stroke="#C8DCE8" strokeWidth="0.6" strokeOpacity="0.4" />
          <line x1="30" y1="500" x2="970" y2="500" stroke="#C8DCE8" strokeWidth="0.6" strokeOpacity="0.4" />

          {/* Outer scroll-driven degree calibration ring */}
          <g ref={outerRingRef} style={{ transformOrigin: '500px 500px', willChange: 'transform' }}>
            <circle cx="500" cy="500" r="440" stroke="#C8DCE8" strokeWidth="0.9" strokeDasharray="3 14" />
            <circle cx="500" cy="500" r="418" stroke="#E2AF56" strokeWidth="0.8" strokeOpacity="0.65" />
            <path d="M 500 82 A 418 418 0 0 1 862 291" stroke="#E2AF56" strokeWidth="2.4" strokeOpacity="0.85" />
            <path d="M 500 918 A 418 418 0 0 1 138 709" stroke="#C8DCE8" strokeWidth="2" strokeOpacity="0.7" />
            {/* Azimuth crosshair notches */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="500"
                y1="52"
                x2="500"
                y2={deg % 90 === 0 ? '88' : '72'}
                stroke="#E2AF56"
                strokeWidth={deg % 90 === 0 ? '1.8' : '1'}
                transform={`rotate(${deg} 500 500)`}
              />
            ))}
          </g>

          {/* Inner counter-rotating new-element prism lattice */}
          <g ref={innerRingRef} style={{ transformOrigin: '500px 500px', willChange: 'transform' }}>
            <circle cx="500" cy="500" r="295" stroke="#C8DCE8" strokeWidth="0.8" strokeDasharray="24 22" />
            {/* Inverted triangular Stark Mark VI / Expo prism */}
            <polygon
              points="500,220 742,640 258,640"
              stroke="#E2AF56"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <polygon
              points="500,780 258,360 742,360"
              stroke="#C8DCE8"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
            <circle cx="500" cy="500" r="170" stroke="#C8DCE8" strokeWidth="0.7" strokeDasharray="4 10" />
          </g>
        </svg>
      </div>

      {/* Layer 3: Subtle viewport visor corner calibration ticks */}
      <span className="absolute top-5 left-5 h-5 w-5 border-t border-l border-[#C8DCE8]/20" />
      <span className="absolute top-5 right-5 h-5 w-5 border-t border-r border-[#C8DCE8]/20" />
      <span className="absolute bottom-5 left-5 h-5 w-5 border-b border-l border-[#E2AF56]/25" />
      <span className="absolute bottom-5 right-5 h-5 w-5 border-b border-r border-[#10B981]/25" />

      {/* Layer 4: Quiet atmospheric studio lighting (warm gold core -> emerald lower horizon) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 42% at 50% 35%, rgba(226,175,86,0.065) 0%, transparent 72%), radial-gradient(50% 42% at 88% 90%, rgba(16,185,129,0.07) 0%, transparent 72%), radial-gradient(45% 40% at 10% 75%, rgba(200,220,232,0.04) 0%, transparent 72%)',
        }}
      />
    </div>
  );
}
