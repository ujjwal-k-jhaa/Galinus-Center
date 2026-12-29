import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CLINIC_INFO,
  INSURANCE_PLANS,
  Language,
  SPECIALTIES,
  TIME_SLOTS,
  UI_COPY,
  buildWhatsAppBookingUrl,
  getUpcomingDays,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { RestriaButton } from './RestriaButton';

interface HeroSectionProps {
  lang: Language;
  onOpenBookingWithPreset: (specialtyId: string, timeSlotId: string) => void;
}

export function HeroSection({ lang, onOpenBookingWithPreset }: HeroSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingDays(2), []);
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<string>(SPECIALTIES[0].id);
  const [selectedTimeId, setSelectedTimeId] = useState<string>(TIME_SLOTS[1].id);

  const selectedSpecialty =
    SPECIALTIES.find((item) => item.id === selectedSpecialtyId) ?? SPECIALTIES[0];
  const selectedTime =
    TIME_SLOTS.find((item) => item.id === selectedTimeId) ?? TIME_SLOTS[1];

  const nextDay = upcomingDays[0];
  const whatsappUrl = buildWhatsAppBookingUrl({
    lang,
    service: selectedSpecialty.name[lang],
    day: `${nextDay.dayLabel[lang]} (${nextDay.dateLabel[lang]})`,
    time: selectedTime.label[lang],
  });

  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <>
      <section
        id="top"
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0d3b42] pb-10 pt-24 sm:min-h-[92vh] sm:pb-16 sm:pt-32 lg:pb-20"
      >
        {/* Hero Image with gentle Ken Burns drift + 3-layer scrim */}
        <div className="absolute inset-0 overflow-hidden">
          <ClinicImage
            src={CLINIC_INFO.heroImage}
            alt={
              lang === 'ar'
                ? 'غرفة العلاج الطبيعي في مركز جالينوس في دبي'
                : 'Calm sunlit physiotherapy session at Galinus Center in Dubai'
            }
            className="animate-hero-photo h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0e4a51]/42" aria-hidden="true" />
          <div
            className={`absolute inset-0 ${
              lang === 'ar'
                ? 'bg-gradient-to-l from-[#0d3b42]/94 via-[#0d3b42]/60 to-transparent'
                : 'bg-gradient-to-r from-[#0d3b42]/94 via-[#0d3b42]/60 to-transparent'
            }`}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0d3b42] via-transparent to-[#0d3b42]/50"
            aria-hidden="true"
          />
        </div>

        {/* Content Container */}
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:gap-12 sm:px-6 lg:gap-16">
          {/* Headline Block */}
          <div className="max-w-4xl">
            <p className="animate-hero-1 mb-3 text-xs font-semibold text-[#c6f432] sm:mb-4 sm:text-sm">
              {UI_COPY.hero.eyebrow[lang]}
            </p>

            <h1 className="animate-hero-2 balance-text text-[clamp(2.35rem,7.2vw,5.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
              <span className="block">{UI_COPY.hero.headlineLead[lang]}</span>
              <span className="font-serif-italic mt-1 block text-[1.12em] leading-[0.98] text-[#eef7f6]">
                {UI_COPY.hero.headlineAccent[lang]}
              </span>
            </h1>

            <p className="animate-hero-3 mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
              {UI_COPY.hero.subheadline[lang]}
            </p>
          </div>

          {/* Bottom Row: Stats (Start) + Next Opening Card (End) */}
          <div className="grid items-end gap-7 lg:grid-cols-12 lg:gap-8">
            {/* 3-Column Metrics */}
            <div className="animate-hero-3 lg:col-span-7">
              <div className="grid max-w-md grid-cols-3 divide-x divide-white/20 border-t border-white/20 pt-4 sm:pt-5 rtl:divide-x-reverse">
                {UI_COPY.hero.metrics.map((metric) => (
                  <div
                    key={metric.label.en}
                    className="min-w-0 pe-2.5 first:ps-0 last:pe-0 sm:pe-4 [&:not(:first-child)]:ps-2.5 sm:[&:not(:first-child)]:ps-4"
                  >
                    <p className="text-xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-white/75 sm:text-xs">
                      {metric.label[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Restria Next Opening Card (20px radius, comfortable mobile touch targets) */}
            <div className="animate-hero-4 lg:col-span-5 lg:w-full lg:max-w-[390px] lg:justify-self-end">
              <div className="rounded-[20px] border border-white/25 bg-white/98 p-5 text-[#0b2a33] shadow-2xl shadow-[#0b2a33]/35 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-15px_rgba(11,42,51,0.45)] sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0e4a51]">
                    {UI_COPY.hero.cardEyebrow[lang]}
                  </span>
                  <span className="text-xs font-medium text-[#5b6f73] tabular-nums">
                    {nextDay.dayLabel[lang]}, {nextDay.dateLabel[lang]}
                  </span>
                </div>

                <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#0b2a33] tabular-nums">
                  {selectedTime.label[lang]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5b6f73]">
                  {UI_COPY.hero.cardSubtext[lang]}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-[#d5dddb] pt-4">
                  <select
                    aria-label={lang === 'ar' ? 'اختر التخصص' : 'Select specialty'}
                    value={selectedSpecialtyId}
                    onChange={(e) => setSelectedSpecialtyId(e.target.value)}
                    className="h-11 w-full rounded-[12px] border border-[#d5dddb] bg-[#eef7f6]/65 px-3 text-sm font-medium text-[#0b2a33] transition-colors focus:border-[#0e4a51] focus:bg-white focus:outline-none sm:h-10"
                  >
                    {SPECIALTIES.map((spec) => (
                      <option key={spec.id} value={spec.id}>
                        {spec.name[lang]}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = slot.id === selectedTimeId;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setSelectedTimeId(slot.id)}
                          className={`h-9.5 rounded-lg border text-[11px] font-semibold tabular-nums whitespace-nowrap transition-all duration-150 active:scale-95 sm:h-8.5 cursor-pointer ${
                            active
                              ? 'border-[#0e4a51] bg-[#0e4a51] text-white'
                              : 'border-[#d5dddb] bg-white text-[#0b2a33] hover:border-[#0e4a51]/50 hover:bg-[#eef7f6]'
                          }`}
                        >
                          {slot.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4">
                  <RestriaButton
                    label={UI_COPY.hero.reserveBtn[lang]}
                    lang={lang}
                    variant="lime"
                    size="lg"
                    href={whatsappUrl}
                    external
                    className="w-full"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBookingWithPreset(selectedSpecialtyId, selectedTimeId)}
                  className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#0e4a51] transition-colors hover:text-[#0b2a33] cursor-pointer"
                >
                  <span>{UI_COPY.hero.moreOptions[lang]}</span>
                  <DirectionalArrow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Networks Strip */}
      <section className="border-b border-[#d5dddb] bg-[#eef7f6] py-5 sm:py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-4 sm:gap-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 text-xs font-semibold text-[#5b6f73] whitespace-nowrap">
            {UI_COPY.insuranceStrip.label[lang]}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold tracking-tight text-[#0e4a51]/85 sm:gap-x-7 sm:text-sm lg:justify-end">
            {INSURANCE_PLANS.slice(0, 7).map((plan) => (
              <span key={plan.id} className="whitespace-nowrap">
                {plan.name.split(' (')[0]}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
