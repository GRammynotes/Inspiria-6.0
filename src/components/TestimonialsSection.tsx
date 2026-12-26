import { TESTIMONIALS } from '../data/symposiumData';

export function TestimonialsSection() {
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="relative z-10 overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#E2AF56]">
          TESTIMONIALS
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
          Student Voices
        </h2>
      </div>

      <div className="relative mt-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#060709] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#060709] to-transparent sm:w-20"
        />

        <div className="testimonial-track gap-4 px-4 sm:px-6">
          {marqueeItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              aria-hidden={idx >= TESTIMONIALS.length}
              className="armor-panel armor-chamfer flex w-[285px] shrink-0 flex-col justify-between p-5 transition-colors hover:border-[#E2AF56]/40 sm:w-[345px] sm:p-6"
            >
              <blockquote className="text-sm leading-relaxed text-[#E4E4E7]">
                “{item.quote}”
              </blockquote>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                  {item.name}
                </p>
                <p className="font-mono text-[11px] text-[#E2AF56]">
                  {item.credential}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
