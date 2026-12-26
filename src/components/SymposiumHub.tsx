import { ASSETS, CAMPUS_CONTACT } from '../data/symposiumData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { GalleryCarousel } from './GalleryCarousel';
import { HoloProjectionStage } from './HoloProjectionStage';

export type HubTab = 'inspiria' | 'speaker' | 'gallery' | 'about';

interface SymposiumHubProps {
  activeTab: HubTab;
  onTabChange: (tab: HubTab) => void;
}

const HUB_TABS: { id: HubTab; label: string }[] = [
  { id: 'inspiria', label: 'INSPIRIA 6.0' },
  { id: 'speaker', label: 'SPEAKER' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'about', label: 'ABOUT TPC-PCE' },
];

export function SymposiumHub({ activeTab, onTabChange }: SymposiumHubProps) {
  const { ref, revealed } = useRevealOnScroll<HTMLDivElement>(0.12);

  return (
    <section
      id="events"
      className="relative z-10 scroll-mt-20 overflow-hidden py-14 sm:py-20"
    >
      {/* Hall of Armor Vertical Backlit Pilasters + Single Crisp Mark VII Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="mx-auto flex h-full max-w-7xl justify-between px-4 opacity-50">
          <div className="hidden items-center gap-3 lg:flex">
            <div className="relative h-[78%] w-8 border border-[#C8DCE8]/20 bg-gradient-to-b from-transparent via-[#C8DCE8]/10 to-transparent">
              <div className="absolute inset-y-8 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E6F4FA]/70 to-transparent" />
            </div>
            <div className="relative h-[64%] w-6 border border-[#C8DCE8]/15 bg-gradient-to-b from-transparent via-[#C8DCE8]/8 to-transparent">
              <div className="absolute inset-y-6 left-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E6F4FA]/50 to-transparent" />
            </div>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="relative h-[64%] w-6 border border-[#C8DCE8]/15 bg-gradient-to-b from-transparent via-[#C8DCE8]/8 to-transparent">
              <div className="absolute inset-y-6 left-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E6F4FA]/50 to-transparent" />
            </div>
            <div className="relative h-[78%] w-8 border border-[#C8DCE8]/20 bg-gradient-to-b from-transparent via-[#C8DCE8]/10 to-transparent">
              <div className="absolute inset-y-8 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E6F4FA]/70 to-transparent" />
            </div>
          </div>
        </div>

        {/* Single calm Mark VII diagnostic ring */}
        <div className="absolute inset-0 flex items-center justify-center opacity-35">
          <svg viewBox="0 0 800 800" className="h-[min(90vw,680px)] w-[min(90vw,680px)]" fill="none">
            <g className="hud-spin-slow">
              <circle cx="400" cy="400" r="356" stroke="rgba(200,220,232,0.18)" strokeWidth="1" strokeDasharray="6 16" />
              <path d="M 400 36 A 364 364 0 0 1 700 190" stroke="#DC2626" strokeWidth="3" strokeOpacity="0.55" />
              <path d="M 400 764 A 364 364 0 0 1 100 610" stroke="#E2AF56" strokeWidth="2.8" strokeOpacity="0.6" />
            </g>
            <g className="hud-spin-mid">
              <circle cx="400" cy="400" r="298" stroke="rgba(226,175,86,0.2)" strokeWidth="1" strokeDasharray="28 24" />
            </g>
          </svg>
        </div>

        {/* Crisp horizontal Hall-of-Armor datum rail instead of stretched oval */}
        <div className="absolute inset-x-0 bottom-4 mx-auto flex max-w-3xl items-center gap-3 px-6 opacity-50">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8DCE8]/35" />
          <span className="h-1 w-1 rotate-45 bg-[#E2AF56]/75" />
          <span className="h-px w-16 bg-[#E2AF56]/45" />
          <span className="h-1 w-1 rotate-45 bg-[#E2AF56]/75" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8DCE8]/35" />
        </div>
      </div>

      <div
        ref={ref}
        className={`scroll-reveal relative z-10 mx-auto max-w-5xl px-4 sm:px-6 ${
          revealed ? 'is-revealed' : ''
        }`}
      >
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Inspiria information tabs"
            className="holo-glass-pane inline-flex max-w-full flex-wrap justify-center gap-1 rounded-2xl p-1.5"
          >
            {HUB_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-xl px-3.5 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:py-2 sm:text-xs ${
                    isActive
                      ? 'bg-[#E2AF56] text-[#060709] shadow-[0_0_18px_rgba(226,175,86,0.34)]'
                      : 'text-[#C8DCE8] hover:bg-white/[0.06] hover:text-[#F4F4F5] active:bg-white/[0.1] active:text-[#E2AF56]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          {activeTab === 'inspiria' && (
            <div className="panel-enter armor-panel armor-chamfer relative overflow-hidden">
              <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
                <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-7 md:p-9">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#E2AF56]">
                    INSPIRIA 6.0 · {CAMPUS_CONTACT.organization}
                  </p>
                  <h2 className="font-display mt-2.5 text-xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
                    Classroom Learning Meets Industry
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-[#E4E4E7] sm:text-[15px]">
                    The flagship annual symposium by {CAMPUS_CONTACT.college},{' '}
                    {CAMPUS_CONTACT.location}—inspiring young engineering minds
                    with real corporate perspectives.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-[11px] text-[#C8DCE8]">
                    <span>EDITION 6.0</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#E2AF56]">TPC-PCE</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span>NEW PANVEL</span>
                  </div>
                </div>

                <div className="relative aspect-[16/10] max-h-[240px] w-full overflow-hidden border-t border-white/10 bg-[#040507] sm:max-h-[280px] md:col-span-5 md:aspect-auto md:max-h-none md:min-h-[260px] md:border-t-0 md:border-l">
                  <img
                    src={ASSETS.keynoteAuditorium}
                    alt="Pillai College of Engineering auditorium during an Inspiria keynote session"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="holo-glass-sweep pointer-events-none absolute inset-y-0 left-0 w-24 opacity-60"
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-[#E6F4FA]/75" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r border-[#E2AF56]/80" />
                  <div className="pointer-events-none absolute left-3 bottom-3 rounded bg-[#060709]/75 px-2 py-0.5 font-mono text-[10px] tracking-widest text-[#C8DCE8]/90">
                    MEDIA // 01
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'speaker' && (
            <div className="panel-enter armor-panel armor-chamfer flex min-h-[260px] flex-col items-center justify-center gap-5 px-5 py-7 text-center md:flex-row md:justify-around md:px-8 md:text-left">
              <div className="max-w-sm">
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#E2AF56]">
                  SPEAKER LINEUP
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
                  Announcing Soon
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Guest speakers for Inspiria 6.0 will be projected here once
                  revealed.
                </p>
              </div>
              <HoloProjectionStage
                compact
                label="SPEAKER TBA"
                sublabel="INSPIRIA 6.0"
                badge="SLOT // 01"
              />
            </div>
          )}

          {activeTab === 'gallery' && <GalleryCarousel />}

          {activeTab === 'about' && (
            <div className="panel-enter armor-panel armor-chamfer relative overflow-hidden p-5 sm:p-8 md:p-9">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-8">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#E2AF56]">
                    {CAMPUS_CONTACT.organization}
                  </p>
                  <h2 className="font-display mt-2 text-xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
                    {CAMPUS_CONTACT.college}, {CAMPUS_CONTACT.location}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[#E4E4E7] sm:text-[15px]">
                    The Training &amp; Placement Student Committee connecting students
                    with industry mentors, real engineering expectations, and career
                    readiness.
                  </p>
                </div>

                <div className="holo-glass-pane flex flex-col gap-2.5 rounded-xl p-4 font-mono text-[11px] md:col-span-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[#A1A1AA]">CAMPUS</span>
                    <span className="text-[#F4F4F5]">PCE NEW PANVEL</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[#A1A1AA]">UNIT</span>
                    <span className="text-[#E2AF56]">TPC-PCE</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A1A1AA]">EMAIL</span>
                    <span className="truncate text-[#C8DCE8]">{CAMPUS_CONTACT.email}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
