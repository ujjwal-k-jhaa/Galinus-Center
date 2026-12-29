/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BookingModal, BookingPreset } from './components/BookingModal';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LocationFooter } from './components/LocationFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { TeamInsuranceSection } from './components/TeamInsuranceSection';
import { WordTicker } from './components/WordTicker';
import { Language } from './data/clinicData';

const LANG_STORAGE_KEY = 'galinus_preferred_lang';

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'ar' || paramLang === 'en') return paramLang;

    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeServicesTab, setActiveServicesTab] = useState<'specialties' | 'modalities'>(
    'specialties'
  );
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | null>(null);

  // Sync document direction, language, and localized page title on toggle
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'مركز جالينوس للعلاج الطبيعي وإعادة التأهيل – دبي'
        : 'Galinus Center – Physiotherapy & Rehabilitation in Dubai';

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleOpenBooking = (preset: BookingPreset | null = null) => {
    setBookingPreset(preset);
    setIsBookingOpen(true);
  };

  const handleHeroPresetBooking = (specialtyId: string, timeSlotId: string) => {
    handleOpenBooking({
      step: 2,
      specialtyId,
      timeSlotId,
      sourceTab: 'specialty',
    });
  };

  const handleBookService = (
    serviceName: string,
    kind: 'specialty' | 'modality',
    id: string
  ) => {
    handleOpenBooking({
      step: 2,
      serviceName,
      specialtyId: kind === 'specialty' ? id : undefined,
      sourceTab: kind,
    });
  };

  const handleBookPractitioner = (practitionerId: string) => {
    handleOpenBooking({
      step: 2,
      practitionerId,
      sourceTab: 'practitioner',
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#0b2a33]">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenBooking={() => handleOpenBooking({ step: 1 })}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenBookingWithPreset={handleHeroPresetBooking}
        />

        <SpecialtiesSection
          lang={lang}
          activeTab={activeServicesTab}
          onTabChange={setActiveServicesTab}
          onBookService={handleBookService}
        />

        <HowItWorksSection
          lang={lang}
          onOpenBooking={() => handleOpenBooking({ step: 1 })}
        />

        <WordTicker lang={lang} />

        <TeamInsuranceSection
          lang={lang}
          onBookPractitioner={handleBookPractitioner}
          onOpenBooking={() => handleOpenBooking({ step: 1 })}
        />

        <FaqSection lang={lang} />
      </main>

      <LocationFooter
        lang={lang}
        onOpenBooking={() => handleOpenBooking({ step: 1 })}
        onSelectTreatmentsTab={() => setActiveServicesTab('modalities')}
      />

      <MobileStickyBar
        lang={lang}
        onOpenBooking={() => handleOpenBooking({ step: 1 })}
      />

      <BookingModal
        isOpen={isBookingOpen}
        lang={lang}
        preset={bookingPreset}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
