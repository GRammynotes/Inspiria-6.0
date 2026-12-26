import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const circleRef = useRef<SVGCircleElement>(null);
  const radius = 18;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(y / max, 0), 1);
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
      }
      setVisible((prev) => (y > 420 ? true : prev ? false : prev));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [circumference]);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className={`armor-panel fixed right-4 bottom-4 z-30 flex h-11 w-11 items-center justify-center rounded-full text-[#F4F4F5] transition-opacity duration-200 hover:text-[#E2AF56] cursor-pointer sm:right-5 sm:bottom-5 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <svg
        viewBox="0 0 44 44"
        className="absolute inset-0 h-11 w-11 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
        <circle
          ref={circleRef}
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#E2AF56"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      <ArrowUp className="relative h-4 w-4" />
    </button>
  );
}
