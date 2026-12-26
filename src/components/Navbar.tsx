import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenRegister: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'events', label: 'Events' },
  { id: 'testimonials', label: 'Voices' },
  { id: 'finale', label: 'Finale' },
];

export function Navbar({
  activeSection,
  onNavigate,
  onOpenRegister,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  // Direct DOM transform update via RAF — zero React re-renders on scroll
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(window.scrollY / max, 0), 1);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-3 pt-2.5 sm:px-6 sm:pt-3.5">
        <div className="armor-glass-chrome relative overflow-hidden rounded-xl">
          <div className="flex h-13 items-center justify-between gap-6 px-4 sm:h-14 sm:px-6">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('hero');
              }}
              className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F4F5] transition-colors hover:text-[#E2AF56] whitespace-nowrap shrink-0 sm:text-base"
            >
              INSPIRIA 6.0
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative py-1 font-mono text-xs tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-px transition-transform duration-200 origin-left ${
                        link.id === 'finale' ? 'bg-[#10B981]' : 'bg-[#E2AF56]'
                      } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenRegister}
                className="btn-sheen rounded-lg border border-[#E2AF56]/75 bg-[#E2AF56]/14 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#F4F4F5] transition-colors duration-200 hover:bg-[#E2AF56] hover:text-[#060709] active:bg-[#E2AF56] active:text-[#060709] whitespace-nowrap shrink-0 cursor-pointer"
              >
                REGISTER
              </button>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[#D4D4D8] active:border-[#E2AF56]/40 active:bg-white/[0.06] active:text-[#E2AF56] hover:text-[#F4F4F5] md:hidden cursor-pointer"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div aria-hidden="true" className="h-[2px] w-full overflow-hidden bg-white/[0.04]">
            <div
              ref={progressRef}
              className="h-full origin-left bg-gradient-to-r from-[#991B1B] via-[#E2AF56] to-[#10B981]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mobile-menu-enter armor-panel mt-2 flex flex-col gap-1 rounded-xl p-2 md:hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex h-11 items-center justify-between rounded-lg px-4 text-left font-mono text-xs tracking-wider active:bg-white/[0.08] cursor-pointer ${
                    isActive
                      ? link.id === 'finale'
                        ? 'bg-[#10B981]/12 text-[#10B981]'
                        : 'bg-[#E2AF56]/12 text-[#E2AF56]'
                      : 'text-[#D4D4D8] hover:bg-white/[0.04] hover:text-[#F4F4F5]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        link.id === 'finale' ? 'bg-[#10B981]' : 'bg-[#E2AF56]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
