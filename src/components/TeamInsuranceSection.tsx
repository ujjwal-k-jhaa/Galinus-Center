import { ArrowLeft, ArrowRight, Check, Globe, ShieldCheck } from 'lucide-react';
import {
  CARE_OPTIONS,
  CLINIC_INFO,
  INSURANCE_PLANS,
  Language,
  PRACTITIONERS,
  SPOKEN_LANGUAGES,
  UI_COPY,
} from '../data/clinicData';
import { RestriaButton } from './RestriaButton';
import { Reveal } from './Reveal';

interface TeamInsuranceSectionProps {
  lang: Language;
  onBookPractitioner: (practitionerId: string, practitionerName: string) => void;
  onOpenBooking: () => void;
}

export function TeamInsuranceSection({
  lang,
  onBookPractitioner,
  onOpenBooking,
}: TeamInsuranceSectionProps) {
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const insuranceVerifyMessage =
    lang === 'ar'
      ? 'مرحباً مركز جالينوس للعلاج الطبيعي، أود التحقق من تغطية التأمين الطبي الخاص بي لجلسات العلاج الطبيعي.'
      : 'Hello Galinus Center for Physiotherapy, I would like to verify my health insurance coverage and pre-approval requirements for physiotherapy.';

  const insuranceWhatsAppUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(insuranceVerifyMessage)}`;

  return (
    <>
      {/* Team Section */}
      <section id="team" className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div>
              <p className="text-xs font-semibold text-[#2e7e7e]">
                {UI_COPY.teamSection.eyebrow[lang]}
              </p>
              <div className="mt-3 h-px w-full bg-[#d5dddb]" aria-hidden="true" />
            </div>

            <div className="mt-7 grid items-end gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="balance-text text-[clamp(2rem,4.6vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[#0b2a33]">
                  <span>{UI_COPY.teamSection.titleLead[lang]} </span>
                  <span className="font-serif-italic block text-[1.12em] text-[#0e4a51]">
                    {UI_COPY.teamSection.titleAccent[lang]}
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5b6f73] sm:text-base lg:col-span-5 lg:justify-self-end lg:text-end">
                {UI_COPY.teamSection.description[lang]}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {PRACTITIONERS.map((clinician, idx) => (
              <Reveal key={clinician.id} delayMs={idx * 70}>
                <article className="group flex h-full flex-col justify-between rounded-[20px] border border-[#d5dddb] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0e4a51]/45 hover:bg-[#eef7f6]/40 hover:shadow-lg hover:shadow-[#0e4a51]/8 sm:p-6">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#0e4a51] text-sm font-bold tracking-tight text-[#c6f432] transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14 sm:text-base">
                      {clinician.initials}
                    </div>
                    <h3 className="mt-4 text-base font-bold tracking-tight text-[#0b2a33] sm:mt-5">
                      {clinician.name[lang]}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#2e7e7e]">
                      {clinician.role[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5b6f73]">
                      {clinician.focus[lang]}
                    </p>
                    <p className="mt-4 border-t border-[#eef7f6] pt-3 text-xs leading-relaxed text-[#8a9a9c]">
                      {clinician.languages[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookPractitioner(clinician.id, clinician.name[lang])}
                    className="mt-5 inline-flex min-h-10 items-center justify-between border-t border-[#d5dddb] pt-3.5 text-xs font-bold text-[#0e4a51] transition-colors hover:text-[#0b2a33] cursor-pointer"
                  >
                    <span>{UI_COPY.teamSection.bookWith[lang]}</span>
                    <DirectionalArrow
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-8 flex flex-col justify-between gap-4 rounded-[20px] border border-[#bcd9d5] bg-[#eef7f6] p-5 sm:mt-10 sm:flex-row sm:items-center sm:px-8 sm:py-6">
              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#0e4a51]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0b2a33]">
                    {UI_COPY.teamSection.languagesHeading[lang]}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5b6f73]">
                    {UI_COPY.teamSection.languagesSub[lang]}
                  </p>
                </div>
              </div>
              <p className="text-sm font-bold leading-relaxed text-[#0e4a51] sm:text-end">
                {SPOKEN_LANGUAGES.map((l) => l[lang]).join(' · ')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Coverage & Care Section */}
      <section
        id="insurance"
        className="border-y border-[#d5dddb] bg-[#eef7f6] py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div>
              <p className="text-xs font-semibold text-[#2e7e7e]">
                {UI_COPY.coverageSection.eyebrow[lang]}
              </p>
              <div className="mt-3 h-px w-full bg-[#bcd9d5]" aria-hidden="true" />
            </div>

            <div className="mt-7 grid items-end gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="balance-text text-[clamp(2rem,4.6vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[#0b2a33]">
                  <span>{UI_COPY.coverageSection.titleLead[lang]} </span>
                  <span className="font-serif-italic block text-[1.12em] text-[#0e4a51]">
                    {UI_COPY.coverageSection.titleAccent[lang]}
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5b6f73] sm:text-base lg:col-span-5 lg:justify-self-end lg:text-end">
                {UI_COPY.coverageSection.description[lang]}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {CARE_OPTIONS.map((option, idx) => {
              const isFeatured = Boolean(option.featured);
              return (
                <Reveal key={option.id} delayMs={idx * 90}>
                  <article
                    className={`flex h-full flex-col justify-between rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                      isFeatured
                        ? 'bg-[#0e4a51] text-white shadow-xl shadow-[#0b2a33]/15'
                        : 'border border-[#d5dddb] bg-white text-[#0b2a33] hover:border-[#0e4a51]/40 hover:shadow-lg hover:shadow-[#0e4a51]/8'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          isFeatured ? 'text-[#c6f432]' : 'text-[#2e7e7e]'
                        }`}
                      >
                        {option.highlightLabel[lang]}
                      </p>
                      <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                        {option.name[lang]}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          isFeatured ? 'text-white/75' : 'text-[#8a9a9c]'
                        }`}
                      >
                        {option.subtitle[lang]}
                      </p>
                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          isFeatured ? 'text-white/85' : 'text-[#5b6f73]'
                        }`}
                      >
                        {option.description[lang]}
                      </p>

                      <ul
                        className={`mt-6 space-y-2.5 border-t pt-5 ${
                          isFeatured ? 'border-white/15' : 'border-[#eef7f6]'
                        }`}
                      >
                        {option.features.map((feat) => (
                          <li
                            key={feat.en}
                            className="flex items-start gap-2.5 text-sm leading-snug"
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isFeatured ? 'text-[#c6f432]' : 'text-[#0e4a51]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className={isFeatured ? 'text-white/90' : 'text-[#0b2a33]'}>
                              {feat[lang]}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 sm:mt-8">
                      <RestriaButton
                        label={option.ctaLabel[lang]}
                        lang={lang}
                        variant={isFeatured ? 'lime' : 'outline'}
                        size="lg"
                        href={option.ctaAction === 'whatsapp' ? insuranceWhatsAppUrl : undefined}
                        external={option.ctaAction === 'whatsapp'}
                        onClick={option.ctaAction === 'book' ? onOpenBooking : undefined}
                        className="w-full"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
              {INSURANCE_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className="flex min-h-16 min-w-0 items-center justify-between gap-2 rounded-[16px] border border-[#bcd9d5] bg-white px-3.5 py-3 transition-colors duration-200 hover:border-[#0e4a51]/45 sm:min-h-18 sm:rounded-[20px] sm:px-4"
                >
                  <span className="min-w-0 break-words text-xs font-bold leading-snug text-[#0b2a33]">
                    {plan.name}
                  </span>
                  <span className="shrink-0 text-[10px] font-bold text-[#2e7e7e] sm:text-[11px]">
                    {plan.shortLabel}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[#5b6f73]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0e4a51]" aria-hidden="true" />
              <p>{UI_COPY.coverageSection.note[lang]}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
