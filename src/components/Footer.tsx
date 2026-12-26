import { CAMPUS_CONTACT } from '../data/symposiumData';
import type { HubTab } from './SymposiumHub';

interface FooterProps {
  onNavigate: (sectionId: string, tab?: HubTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="contact" className="relative z-10 pb-8 pt-2">
      <div className="mx-auto max-w-6xl px-4 pr-16 sm:px-6 lg:pr-20">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#10B981]/45 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 py-5 text-center md:flex-row md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#A1A1AA]">
            <span className="font-display text-sm font-semibold tracking-wider text-[#F4F4F5]">
              INSPIRIA 6.0
            </span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span>{CAMPUS_CONTACT.organization}</span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span>
              {CAMPUS_CONTACT.college}, {CAMPUS_CONTACT.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-[11px] text-[#A1A1AA]">
            <button type="button" onClick={() => onNavigate('hero')} className="hover:text-[#F4F4F5] cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => onNavigate('events', 'inspiria')} className="hover:text-[#F4F4F5] cursor-pointer">
              Events
            </button>
            <button type="button" onClick={() => onNavigate('events', 'about')} className="hover:text-[#F4F4F5] cursor-pointer">
              About
            </button>
            <button type="button" onClick={() => onNavigate('testimonials')} className="hover:text-[#F4F4F5] cursor-pointer">
              Voices
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
            <a href="tel:02227456100" className="text-[#D4D4D8] hover:text-[#F4F4F5]">
              {CAMPUS_CONTACT.phones[0]}
            </a>
            <span aria-hidden="true" className="text-white/20">·</span>
            <a href="tel:02227482400" className="text-[#D4D4D8] hover:text-[#F4F4F5]">
              {CAMPUS_CONTACT.phones[1]}
            </a>
            <span aria-hidden="true" className="text-white/20">·</span>
            <a href={`mailto:${CAMPUS_CONTACT.email}`} className="text-[#10B981] hover:underline">
              {CAMPUS_CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
