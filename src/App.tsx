/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArmorHudBackdrop } from './components/ArmorHudBackdrop';
import { BackToTop } from './components/BackToTop';
import { DoomsdayMaskReveal } from './components/DoomsdayMaskReveal';
import { Footer } from './components/Footer';
import { HoloProjectionStage } from './components/HoloProjectionStage';
import { MobileOrientationPrompt } from './components/MobileOrientationPrompt';
import { Navbar } from './components/Navbar';
import { RegistrationModal } from './components/RegistrationModal';
import { SuitUpStoryStage } from './components/SuitUpStoryStage';
import { SymposiumHub, type HubTab } from './components/SymposiumHub';
import { TapPulseOverlay } from './components/TapPulseOverlay';
import { TestimonialsSection } from './components/TestimonialsSection';
import { usePassStorage } from './hooks/usePassStorage';

export default function App() {
  const { registrations, addRegistration, deleteRegistration } = usePassStorage();
  const [activeTab, setActiveTab] = useState<HubTab>('inspiria');
  const [activeSection, setActiveSection] = useState('hero');
  const [registerOpen, setRegisterOpen] = useState(false);

  // IntersectionObserver updates active nav tab without firing on every scroll pixel
  useEffect(() => {
    const ids = ['hero', 'events', 'testimonials', 'finale'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string, tab?: HubTab) => {
    if (tab) setActiveTab(tab);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060709] text-[#F4F4F5]">
      <ArmorHudBackdrop />
      <TapPulseOverlay />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenRegister={() => setRegisterOpen(true)}
      />

      <main className="relative z-10">
        <SuitUpStoryStage
          onOpenRegister={() => setRegisterOpen(true)}
          onSkipToEvents={() => handleNavigate('events', 'inspiria')}
        />

        <SymposiumHub activeTab={activeTab} onTabChange={setActiveTab} />

        <HoloProjectionStage sectionId="hologram" />

        <TestimonialsSection />

        <DoomsdayMaskReveal onOpenRegister={() => setRegisterOpen(true)} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <BackToTop />

      <MobileOrientationPrompt />

      <RegistrationModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        registrations={registrations}
        onSubmitRegistration={addRegistration}
        onDeleteRegistration={deleteRegistration}
      />
    </div>
  );
}
