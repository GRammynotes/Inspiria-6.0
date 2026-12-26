import { RotateCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const DISMISS_KEY = 'inspiria6_landscape_prompt_dismissed';

export function MobileOrientationPrompt() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = window.sessionStorage.getItem(DISMISS_KEY) === '1';
    if (dismissed) return;

    const checkOrientation = () => {
      const isNarrow = window.innerWidth < 768;
      const isPortrait = window.innerHeight > window.innerWidth;
      setVisible(isNarrow && isPortrait);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore sessionStorage errors
    }
  };

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-3 bottom-4 z-50 md:hidden"
    >
      <div className="armor-panel flex items-center justify-between gap-3 rounded-xl border border-[#E2AF56]/40 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2AF56]/40 bg-[#E2AF56]/10 text-[#E2AF56]">
            <RotateCw className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-xs font-semibold tracking-wide text-[#F4F4F5]">
              Rotate for full HUD simulation
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
              Landscape unlocks widescreen assembly
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Continue in portrait mode"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
