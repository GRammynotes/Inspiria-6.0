import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { GALLERY_SLIDES } from '../data/symposiumData';
import { BorderBeam } from './BorderBeam';

export function GalleryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const total = GALLERY_SLIDES.length;
  const activeSlide = GALLERY_SLIDES[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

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
      aria-label="Hologram image gallery"
      className="panel-enter focus:outline-none"
    >
      <div className="grid grid-cols-1 items-center gap-3.5 lg:grid-cols-12">
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Previous: ${GALLERY_SLIDES[prevIndex].title}`}
          className="armor-panel hidden overflow-hidden rounded-xl opacity-40 transition-opacity duration-200 hover:opacity-80 lg:col-span-2 lg:block cursor-pointer"
        >
          <div className="aspect-[4/3] w-full overflow-hidden">
            {renderMedia(GALLERY_SLIDES[prevIndex], 'h-full w-full')}
          </div>
        </button>

        <div className="armor-panel relative overflow-hidden rounded-xl lg:col-span-8">
          <BorderBeam />
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050608]">
            {renderMedia(activeSlide, 'h-full w-full')}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3.5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#C8DCE8]">
                {activeSlide.edition} · 0{activeIndex + 1} / 0{total}
              </p>
              <h3 className="font-display mt-0.5 text-base font-semibold tracking-wide text-[#F4F4F5]">
                {activeSlide.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-[#060709] text-[#F4F4F5] hover:border-[#E2AF56] hover:text-[#E2AF56] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-[#060709] text-[#F4F4F5] hover:border-[#E2AF56] hover:text-[#E2AF56] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={`Next: ${GALLERY_SLIDES[nextIndex].title}`}
          className="armor-panel hidden overflow-hidden rounded-xl opacity-40 transition-opacity duration-200 hover:opacity-80 lg:col-span-2 lg:block cursor-pointer"
        >
          <div className="aspect-[4/3] w-full overflow-hidden">
            {renderMedia(GALLERY_SLIDES[nextIndex], 'h-full w-full')}
          </div>
        </button>
      </div>

      {/* Interactive slide indicator dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {GALLERY_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`View slide ${idx + 1}: ${slide.title}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              idx === activeIndex ? 'w-7 bg-[#E2AF56]' : 'w-2 bg-white/25 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
