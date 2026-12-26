import { useEffect, useRef } from 'react';

/**
 * Lightweight imperative DOM overlay that spawns a crisp Stark-inspired
 * concentric target pulse at every tap/click point (zero React re-renders).
 * Context-aware tint: emerald in #finale, ice-cyan in #hologram, gold elsewhere.
 */
export function TapPulseOverlay() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('button, a, [role="button"], [role="tab"], input, select')
      );

      // Subtle micro-haptic tick on supported Android phones for real tactile feel
      if (isInteractive && e.pointerType === 'touch' && typeof navigator !== 'undefined') {
        try {
          navigator.vibrate?.(8);
        } catch {
          // Ignore unsupported environments
        }
      }

      const inFinale = Boolean(target?.closest('#finale'));
      const inHolo = Boolean(target?.closest('#hologram'));
      const color = inFinale ? '#10B981' : inHolo ? '#C8DCE8' : '#E2AF56';

      const node = document.createElement('span');
      node.className = isInteractive ? 'tap-pulse tap-pulse-strong' : 'tap-pulse';
      node.style.left = `${e.clientX}px`;
      node.style.top = `${e.clientY}px`;
      node.style.setProperty('--pulse-color', color);

      if (isInteractive) {
        node.innerHTML =
          '<span class="tap-pulse-core"></span><span class="tap-pulse-ring"></span>';
      } else {
        node.innerHTML = '<span class="tap-pulse-ring"></span>';
      }

      host.appendChild(node);
      window.setTimeout(() => {
        node.remove();
      }, 540);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    />
  );
}
