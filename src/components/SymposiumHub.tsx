import { ASSETS, CAMPUS_CONTACT } from '../data/symposiumData';
import { GalleryCarousel } from './GalleryCarousel';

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
  return (
    <section
      id="events"
      className="relative z-10 scroll-mt-20 overflow-hidden py-14 sm:py-20"
    >
      {/* Hall of Armor Vertical Backlit Pilasters + Tilted Base Ring (lightweight pure CSS/SVG) */}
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
        <div className="absolute inset-0 flex items-center justify-center opacity-40">
          <svg viewBox="0 0 800 800" className="h-[min(90vw,680px)] w-[min(90vw,680px)]" fill="none">
            <g className="hud-spin-slow">
              <circle cx="400" cy="400" r="356" stroke="rgba(200,220,232,0.18)" strokeWidth="1" strokeDasharray="6 16" />
              <path d="M 400 36 A 364 364 0 0 1 700 190" stroke="#DC2626" strokeWidth="3" strokeOpacity="0.6" />
              <path d="M 400 764 A 364 364 0 0 1 100 610" stroke="#E2AF56" strokeWidth="2.8" strokeOpacity="0.65" />
            </g>
            <g className="hud-spin-mid">
              <circle cx="400" cy="400" r="298" stroke="rgba(226,175,86,0.2)" strokeWidth="1" strokeDasharray="28 24" />
            </g>
          </svg>
        </div>

        {/* Tilted 3D Hologram Base Ring */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center overflow-hidden opacity-50">
          <div className="holo-stage-ring relative h-32 w-[min(90vw,620px)]">
            <div className="absolute inset-0 rounded-full border border-[#C8DCE8]/45" />
            <div className="absolute inset-5 rounded-full border-2 border-dashed border-[#E2AF56]/55" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Inspiria information tabs"
            className="armor-panel inline-flex max-w-full flex-wrap justify-center gap-1 rounded-xl p-1.5"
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
                  className={`rounded-lg px-4 py-2 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-xs ${
                    isActive
                      ? 'bg-[#E2AF56] text-[#060709]'
                      : 'text-[#C8DCE8] hover:bg-white/[0.06] hover:text-[#F4F4F5]'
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
            <div className="panel-enter armor-panel armor-chamfer overflow-hidden">
              <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
                <div className="flex flex-col justify-center p-6 sm:p-9 md:col-span-7">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#E2AF56]">
                    INSPIRIA 6.0 · {CAMPUS_CONTACT.organization}
                  </p>
                  <h2 className="font-display mt-2.5 text-2xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
                    Classroom Learning Meets Industry
                  </h2>
                  <p className="mt-3.5 text-sm leading-[1.7] text-[#E4E4E7] sm:text-[15px]">
                    The flagship annual symposium by {CAMPUS_CONTACT.college},{' '}
                    {CAMPUS_CONTACT.location}—inspiring young engineering minds
                    with real corporate perspectives.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-5 font-mono text-[11px] text-[#C8DCE8]">
                    <span>EDITION 6.0</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#E2AF56]">TPC-PCE</span>
                  </div>
                </div>

                <div className="relative min-h-[210px] overflow-hidden border-t border-white/10 bg-[#040507] md:col-span-5 md:border-t-0 md:border-l">
                  <img
                    src={ASSETS.hologramArmorBust}
                    alt="Silver wireframe CAD hologram bust with glowing chest reactor"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute right-3 bottom-3 font-mono text-[10px] tracking-widest text-[#C8DCE8]/90">
                    CAD // 01
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'speaker' && (
            <div className="panel-enter armor-panel armor-chamfer flex min-h-[240px] flex-col items-center justify-center p-8 text-center">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#E2AF56]">
                SPEAKER LINEUP
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-[#F4F4F5] sm:text-3xl">
                Announcing Soon
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
                Guest speakers for Inspiria 6.0 will be revealed here.
              </p>
            </div>
          )}

          {activeTab === 'gallery' && <GalleryCarousel />}

          {activeTab === 'about' && (
            <div className="panel-enter armor-panel armor-chamfer flex min-h-[240px] flex-col justify-center p-6 sm:p-9">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#E2AF56]">
                {CAMPUS_CONTACT.organization}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-[#F4F4F5]">
                {CAMPUS_CONTACT.college}, {CAMPUS_CONTACT.location}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[#E4E4E7] sm:text-[15px]">
                The Training &amp; Placement Student Committee connecting students
                with industry mentors, real engineering expectations, and career
                readiness.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
