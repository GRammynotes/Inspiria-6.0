import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';
import { GALLERY_SLIDES } from '../data/symposiumData';
import { BorderBeam } from './BorderBeam';

/**
 * Movie-inspired Curved Holographic Display Deck (Iron Man floating glass workspace).
 * Angled 3D perspective side wings + glassy active bezel with moving specular light sweep
 * + responsive filmstrip preview rail & smooth mobile touch swiping.
 */
export function GalleryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const swipeStartX = useRef<number | null>(null);

  const total = GALLERY_SLIDES.length;
  const activeSlide = GALLERY_SLIDES[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const progressPct = ((activeIndex + 1) / total) * 100;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleSwipeStart = (e: PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const handleSwipeEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const renderMedia = (slide: (typeof GALLERY_SLIDES)[number], className: string) => {
    if (brokenIds[slide.id]) {
      return (
        <div
          className={`flex flex-col items-center justify-center bg-[#0D0F14] text-[#A1A1AA] ${className}`}
        >
          <ImageIcon className="mb-2 h-6 w-6 text-[#C8DCE8]/70" />
          <span className="font-mono text-xs">{slide.title}</span>
        </div>
      );
    }

    return (
      <img
        src={slide.imageUrl}
        alt={slide.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setBrokenIds((prev) => ({ ...prev, [slide.id]: true }))}
        className={`object-cover ${className}`}
      />
    );
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === 'ArrowRight') goNext();
      }}
      aria-label="Holographic archive display deck"
      className="panel-enter focus:outline-none"
    >
      {/* Curved 3D Arc Workspace (Stark floating glass monitors) */}
      <div
        className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12"
        style={{ perspective: '1200px' }}
      >
        {/* Left Angled Wing Pane (desktop) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Previous: ${GALLERY_SLIDES[prevIndex].title}`}
          className="holo-glass-pane group relative hidden overflow-hidden rounded-xl opacity-55 transition-all duration-300 hover:opacity-95 lg:col-span-2 lg:block cursor-pointer"
          style={{ transform: 'rotateY(18deg) translateZ(-18px)' }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            {renderMedia(GALLERY_SLIDES[prevIndex], 'h-full w-full transition-transform duration-300 group-hover:scale-105')}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/85 via-transparent to-[#C8DCE8]/10" />
            <span className="absolute bottom-2 left-2.5 font-mono text-[10px] tracking-widest text-[#C8DCE8]/90">
              0{prevIndex + 1}
            </span>
          </div>
        </button>

        {/* Active Center Holographic Glass Bezel */}
        <div
          className="armor-panel relative overflow-hidden rounded-2xl border border-[#C8DCE8]/22 lg:col-span-8"
          style={{
            touchAction: 'pan-y',
            boxShadow:
              '0 20px 55px rgba(0,0,0,0.62), inset 0 1px 0 rgba(230,244,250,0.28), 0 0 36px rgba(200,220,232,0.06)',
          }}
          onPointerDown={handleSwipeStart}
          onPointerUp={handleSwipeEnd}
          onPointerCancel={() => {
            swipeStartX.current = null;
          }}
        >
          <BorderBeam />

          {/* Active Image Viewport (device-flexible height so phones stay crisp) */}
          <div
            key={activeSlide.id}
            className="panel-enter relative aspect-[16/10] max-h-[48vh] w-full overflow-hidden bg-[#050608] select-none sm:aspect-[16/9] sm:max-h-[420px]"
          >
            {renderMedia(activeSlide, 'h-full w-full pointer-events-none')}

            {/* Cinematic vignette + moving glass specular sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/85 via-transparent to-[#060709]/25"
            />
            <div
              aria-hidden="true"
              className="holo-glass-sweep pointer-events-none absolute inset-y-0 left-0 w-32 opacity-75"
            />

            {/* Machined corner optical brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-[1.5px] border-l-[1.5px] border-[#E6F4FA]/75" />
            <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-[1.5px] border-r-[1.5px] border-[#E6F4FA]/75" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-[1.5px] border-l-[1.5px] border-[#E2AF56]/80" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-[1.5px] border-r-[1.5px] border-[#E2AF56]/80" />

            {/* Subtle top-left deck badge */}
            <div className="pointer-events-none absolute top-3.5 left-9 font-mono text-[10px] tracking-[0.2em] text-[#E6F4FA]/85 drop-shadow">
              ARCHIVE // 0{activeIndex + 1}
            </div>
          </div>

          {/* Laser progress bar along glass split */}
          <div aria-hidden="true" className="h-[2px] w-full bg-white/[0.08]">
            <div
              className="h-full bg-gradient-to-r from-[#C8DCE8] via-[#E2AF56] to-[#FFF7E6] transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Caption & Controls Bar */}
          <div className="flex items-center justify-between gap-3 bg-[#090B10]/90 px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] tracking-[0.18em] text-[#E2AF56]">
                {activeSlide.edition} · 0{activeIndex + 1} / 0{total}
              </p>
              <h3 className="font-display mt-0.5 truncate text-base font-semibold tracking-wide text-[#F4F4F5] sm:text-lg">
                {activeSlide.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8DCE8]/20 bg-[#0D1016] text-[#F4F4F5] hover:border-[#E2AF56] hover:text-[#E2AF56] active:border-[#E2AF56] active:bg-[#E2AF56]/15 active:text-[#E2AF56] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8DCE8]/20 bg-[#0D1016] text-[#F4F4F5] hover:border-[#E2AF56] hover:text-[#E2AF56] active:border-[#E2AF56] active:bg-[#E2AF56]/15 active:text-[#E2AF56] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Angled Wing Pane (desktop) */}
        <button
          type="button"
          onClick={goNext}
          aria-label={`Next: ${GALLERY_SLIDES[nextIndex].title}`}
          className="holo-glass-pane group relative hidden overflow-hidden rounded-xl opacity-55 transition-all duration-300 hover:opacity-95 lg:col-span-2 lg:block cursor-pointer"
          style={{ transform: 'rotateY(-18deg) translateZ(-18px)' }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            {renderMedia(GALLERY_SLIDES[nextIndex], 'h-full w-full transition-transform duration-300 group-hover:scale-105')}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/85 via-transparent to-[#C8DCE8]/10" />
            <span className="absolute right-2.5 bottom-2 font-mono text-[10px] tracking-widest text-[#C8DCE8]/90">
              0{nextIndex + 1}
            </span>
          </div>
        </button>
      </div>

      {/* Interactive Filmstrip Thumbnail Rail (device-flexible & tactile on phones!) */}
      <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto pb-1">
        {GALLERY_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              aria-label={`View slide ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`relative shrink-0 overflow-hidden rounded-lg border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'h-12 w-20 border-[#E2AF56] shadow-[0_0_16px_rgba(226,175,86,0.38)] sm:h-14 sm:w-24'
                  : 'h-10 w-15 border-white/15 opacity-55 hover:opacity-90 sm:h-12 sm:w-20'
              }`}
            >
              {renderMedia(slide, 'h-full w-full pointer-events-none')}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#E2AF56]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
