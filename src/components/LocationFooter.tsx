import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, Language, UI_COPY } from '../data/clinicData';
import { RestriaButton } from './RestriaButton';
import { Reveal } from './Reveal';

interface LocationFooterProps {
  lang: Language;
  onOpenBooking: () => void;
  onSelectTreatmentsTab: () => void;
}

const GALINUS_LOGO_PATH = '/assets/aistudio/logo_66bb6200.png';

export function LocationFooter({
  lang,
  onOpenBooking,
  onSelectTreatmentsTab,
}: LocationFooterProps) {
  const whatsappDirectUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً مركز جالينوس للعلاج الطبيعي، أود حجز موعد في فرع المحيصنة 2.'
      : 'Hello Galinus Center for Physiotherapy, I would like to book an appointment at Muhaisnah 2.'
  )}`;

  return (
    <div id="location" className="bg-[#0d3b42] text-white">
      {/* Closing CTA Band */}
      <section className="border-b border-white/10 bg-[#0e4a51] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end lg:gap-8">
              <div className="max-w-2xl">
                <h2 className="balance-text text-[clamp(2.15rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
                  <span className="block">{UI_COPY.finalCta.titleLead[lang]}</span>
                  <span className="font-serif-italic mt-1 block text-[1.12em] text-[#c6f432]">
                    {UI_COPY.finalCta.titleAccent[lang]}
                  </span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                  {UI_COPY.finalCta.description[lang]}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                <RestriaButton
                  label={UI_COPY.finalCta.primaryBtn[lang]}
                  lang={lang}
                  variant="lime"
                  size="lg"
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto"
                />
                <RestriaButton
                  label={UI_COPY.finalCta.secondaryBtn[lang]}
                  lang={lang}
                  variant="outline-light"
                  size="lg"
                  href={whatsappDirectUrl}
                  external
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dark Petrol Footer with Real Uploaded Galinus Logo + Embedded Map */}
      <footer className="pb-28 pt-14 sm:pt-16 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
                <div>
                  <div className="inline-flex rounded-[14px] bg-white px-4 py-2.5 shadow-sm transition-transform duration-200 hover:scale-[1.02]">
                    <img
                      src={GALINUS_LOGO_PATH}
                      alt="Galinus Center for Physiotherapy & Rehabilitation"
                      className="h-8 w-auto object-contain sm:h-9"
                    />
                  </div>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
                    {UI_COPY.brand.tagline[lang]}
                  </p>

                  <div className="mt-6 space-y-2.5 text-sm text-white/85">
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="flex min-h-8 items-center gap-2 font-semibold transition-colors hover:text-[#c6f432] tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#c6f432]" aria-hidden="true" />
                      <span dir="ltr">{CLINIC_INFO.phoneDisplay}</span>
                    </a>
                    <p className="text-xs text-white/60">
                      {UI_COPY.locationSection.secondaryLine[lang]}:{' '}
                      <a
                        href={CLINIC_INFO.secondaryPhoneHref}
                        className="text-white/85 hover:text-[#c6f432] tabular-nums"
                        dir="ltr"
                      >
                        {CLINIC_INFO.secondaryPhoneDisplay}
                      </a>
                    </p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="flex min-h-8 items-center gap-2 break-all text-sm text-white/80 transition-colors hover:text-[#c6f432]"
                      dir="ltr"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#c6f432]" aria-hidden="true" />
                      <span>{CLINIC_INFO.email}</span>
                    </a>
                    <a
                      href={`mailto:${CLINIC_INFO.secondaryEmail}`}
                      className="block break-all text-xs text-white/55 hover:text-[#c6f432]"
                      dir="ltr"
                    >
                      {CLINIC_INFO.secondaryEmail}
                    </a>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold text-[#c6f432]">
                      {UI_COPY.locationSection.addressHeading[lang]}
                    </h3>
                    <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-white/80">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#c6f432]" aria-hidden="true" />
                      <span>
                        {UI_COPY.locationSection.addressLine1[lang]}
                        <br />
                        {UI_COPY.locationSection.addressLine2[lang]}
                        <br />
                        {UI_COPY.locationSection.addressLine3[lang]}
                      </span>
                    </p>
                    <a
                      href={CLINIC_INFO.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c6f432] hover:underline underline-offset-4"
                    >
                      <span>{UI_COPY.locationSection.getDirections[lang]}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-[#c6f432]">
                      {UI_COPY.locationSection.hoursHeading[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-white/90">
                      {UI_COPY.locationSection.hoursLine1[lang]}
                    </p>
                    <p className="text-sm text-white/70 tabular-nums">
                      {UI_COPY.locationSection.hoursLine2[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-[20px] border border-white/15 bg-[#0e4a51] lg:col-span-6">
                <iframe
                  title={
                    lang === 'ar'
                      ? 'موقع مركز جالينوس للعلاج الطبيعي على خرائط جوجل'
                      : 'Galinus Center for Physiotherapy & Rehabilitation location on Google Maps'
                  }
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-72 lg:h-full lg:min-h-[290px]"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:mt-14 sm:flex-row sm:items-center">
            <p>{UI_COPY.footer.rights[lang]}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-white/75">
              <a href="#specialties" className="hover:text-[#c6f432]">
                {UI_COPY.nav.specialties[lang]}
              </a>
              <a
                href="#specialties"
                onClick={onSelectTreatmentsTab}
                className="hover:text-[#c6f432]"
              >
                {UI_COPY.specialtiesSection.tabModalities[lang]}
              </a>
              <a href="#team" className="hover:text-[#c6f432]">
                {UI_COPY.nav.team[lang]}
              </a>
              <a href="#insurance" className="hover:text-[#c6f432]">
                {UI_COPY.nav.insurance[lang]}
              </a>
              <a
                href={CLINIC_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c6f432] hover:underline underline-offset-4"
                dir="ltr"
              >
                galinusphysio.ae
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
