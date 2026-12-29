import { CalendarCheck, Phone } from 'lucide-react';
import { CLINIC_INFO, Language, UI_COPY } from '../data/clinicData';

interface MobileStickyBarProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function MobileStickyBar({ lang, onOpenBooking }: MobileStickyBarProps) {
  return (
    <div
      className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#0d3b42]/95 px-3 pt-2 shadow-[0_-6px_24px_rgba(11,42,51,0.2)] backdrop-blur-md md:hidden"
      role="region"
      aria-label={lang === 'ar' ? 'إجراءات سريعة' : 'Quick actions'}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-150 active:scale-[0.97]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#c6f432]" aria-hidden="true" />
          <span>{UI_COPY.mobileBar.call[lang]}</span>
        </a>
        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#c6f432] px-3 text-sm font-bold text-[#0b2a33] whitespace-nowrap transition-transform duration-150 active:scale-[0.97] cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{UI_COPY.mobileBar.book[lang]}</span>
        </button>
      </div>
    </div>
  );
}
