import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CLINIC_INFO,
  Language,
  MODALITIES,
  SPECIALTIES,
  UI_COPY,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { RestriaButton } from './RestriaButton';
import { Reveal } from './Reveal';

interface SpecialtiesSectionProps {
  lang: Language;
  activeTab: 'specialties' | 'modalities';
  onTabChange: (tab: 'specialties' | 'modalities') => void;
  onBookService: (serviceName: string, kind: 'specialty' | 'modality', id: string) => void;
}

type ModalityFilter = 'all' | 'hands-on' | 'electro' | 'neuro-tech';

export function SpecialtiesSection({
  lang,
  activeTab,
  onTabChange,
  onBookService,
}: SpecialtiesSectionProps) {
  const [modalityFilter, setModalityFilter] = useState<ModalityFilter>('all');

  const filteredModalities =
    modalityFilter === 'all'
      ? MODALITIES
      : MODALITIES.filter((item) => item.category === modalityFilter);

  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="specialties" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div>
            <p className="text-xs font-semibold text-[#2e7e7e]">
              {UI_COPY.specialtiesSection.eyebrow[lang]}
            </p>
            <div className="mt-3 h-px w-full bg-[#d5dddb]" aria-hidden="true" />
          </div>

          <div className="mt-7 grid items-end gap-6 sm:mt-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="balance-text text-[clamp(2rem,4.6vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[#0b2a33]">
                <span>{UI_COPY.specialtiesSection.titleLead[lang]} </span>
                <span className="font-serif-italic block text-[1.12em] text-[#0e4a51]">
                  {UI_COPY.specialtiesSection.titleAccent[lang]}
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 sm:gap-5 lg:col-span-5 lg:items-end lg:text-end">
              <p className="max-w-md text-sm leading-relaxed text-[#5b6f73] sm:text-base">
                {UI_COPY.specialtiesSection.description[lang]}
              </p>

              <div
                role="tablist"
                aria-label={UI_COPY.specialtiesSection.eyebrow[lang]}
                className="inline-flex w-full rounded-full border border-[#d5dddb] bg-[#eef7f6] p-1 sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'specialties'}
                  onClick={() => onTabChange('specialties')}
                  className={`h-10 flex-1 rounded-full px-3 text-xs font-bold whitespace-nowrap transition-all duration-200 sm:h-9 sm:flex-none sm:px-4 cursor-pointer ${
                    activeTab === 'specialties'
                      ? 'bg-[#0e4a51] text-white shadow-sm'
                      : 'text-[#0b2a33] hover:text-[#0e4a51]'
                  }`}
                >
                  {UI_COPY.specialtiesSection.tabSpecialties[lang]}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'modalities'}
                  onClick={() => onTabChange('modalities')}
                  className={`h-10 flex-1 rounded-full px-3 text-xs font-bold whitespace-nowrap transition-all duration-200 sm:h-9 sm:flex-none sm:px-4 cursor-pointer ${
                    activeTab === 'modalities'
                      ? 'bg-[#0e4a51] text-white shadow-sm'
                      : 'text-[#0b2a33] hover:text-[#0e4a51]'
                  }`}
                >
                  {UI_COPY.specialtiesSection.tabModalities[lang]}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tab 1: 5 Core Specialties */}
        {activeTab === 'specialties' ? (
          <div
            key="tab-specialties"
            className="animate-surface-enter mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2"
          >
            {SPECIALTIES.map((specialty, index) => {
              const isPostOp = specialty.id === 'post-op';

              if (isPostOp) {
                return (
                  <Reveal
                    key={specialty.id}
                    delayMs={120}
                    className="md:col-span-2"
                  >
                    <article className="flex flex-col justify-between gap-6 rounded-[20px] border border-[#bcd9d5] bg-[#eef7f6] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0e4a51]/40 sm:p-8 lg:flex-row lg:items-center">
                      <div className="max-w-xl">
                        <div className="flex items-center justify-between gap-3 border-b border-[#bcd9d5] pb-3.5 text-xs font-semibold tabular-nums">
                          <span className="text-[#0e4a51]">{specialty.number}</span>
                          <span className="text-end text-[#5b6f73]">
                            {specialty.metaLabel[lang]}
                          </span>
                        </div>
                        <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0b2a33] sm:text-3xl">
                          {specialty.name[lang]}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#5b6f73] sm:text-base">
                          {specialty.shortDesc[lang]}
                        </p>
                        <p className="mt-4 text-sm font-medium text-[#0e4a51]">
                          {specialty.conditions.map((c) => c[lang]).join(' · ')}
                        </p>
                      </div>

                      <div className="flex flex-col gap-5 lg:w-[360px] lg:shrink-0">
                        {specialty.recoveryPhases && (
                          <ol className="divide-y divide-[#bcd9d5] border-y border-[#bcd9d5]">
                            {specialty.recoveryPhases.map((phase) => (
                              <li
                                key={phase.en}
                                className="py-3 text-xs leading-relaxed text-[#0b2a33]"
                              >
                                {phase[lang]}
                              </li>
                            ))}
                          </ol>
                        )}
                        <div>
                          <RestriaButton
                            label={UI_COPY.specialtiesSection.bookService[lang]}
                            lang={lang}
                            variant="petrol"
                            size="md"
                            onClick={() =>
                              onBookService(specialty.name[lang], 'specialty', specialty.id)
                            }
                            className="w-full sm:w-auto"
                          />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              }

              return (
                <Reveal key={specialty.id} delayMs={(index % 2) * 90}>
                  <article className="group flex h-full flex-col justify-between rounded-[20px] border border-[#d5dddb] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0e4a51]/45 hover:shadow-lg hover:shadow-[#0e4a51]/8 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3 pb-3.5 text-xs font-semibold tabular-nums sm:pb-4">
                        <span className="text-[#0e4a51]">{specialty.number}</span>
                        <span className="text-end text-[#5b6f73]">
                          {specialty.metaLabel[lang]}
                        </span>
                      </div>

                      {specialty.image && (
                        <div className="aspect-[16/10] overflow-hidden rounded-[14px] bg-[#eef7f6]">
                          <ClinicImage
                            src={specialty.image}
                            alt={
                              specialty.imageAlt ? specialty.imageAlt[lang] : specialty.name[lang]
                            }
                            fallbackTitle={specialty.name[lang]}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      )}

                      <div className="mt-5">
                        <h3 className="text-xl font-bold tracking-tight text-[#0b2a33] sm:text-2xl">
                          {specialty.name[lang]}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5b6f73]">
                          {specialty.shortDesc[lang]}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-[#8a9a9c]">
                          {specialty.conditions.map((c) => c[lang]).join(' · ')}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onBookService(specialty.name[lang], 'specialty', specialty.id)
                      }
                      className="mt-6 inline-flex min-h-11 items-center justify-between border-t border-[#d5dddb] pt-3.5 text-sm font-bold text-[#0e4a51] transition-colors hover:text-[#0b2a33] cursor-pointer"
                    >
                      <span>{UI_COPY.specialtiesSection.bookService[lang]}</span>
                      <DirectionalArrow
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          /* Tab 2: All 12 Modalities */
          <div key="tab-modalities" className="animate-surface-enter mt-10 space-y-6 sm:mt-12 sm:space-y-8">
            <div className="grid items-stretch overflow-hidden rounded-[20px] border border-[#d5dddb] bg-[#eef7f6] lg:grid-cols-12">
              <div className="aspect-[16/10] lg:col-span-5 lg:aspect-auto">
                <ClinicImage
                  src={CLINIC_INFO.modalitiesImage}
                  alt={
                    lang === 'ar'
                      ? 'غرفة العلاج والأجهزة الطبية في مركز جالينوس'
                      : 'Modern physiotherapy treatment room with ultrasound unit at Galinus Center'
                  }
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#0b2a33] sm:text-2xl">
                    {UI_COPY.specialtiesSection.modalitiesSuiteTitle[lang]}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#5b6f73] sm:text-base">
                    {UI_COPY.specialtiesSection.modalitiesSuiteText[lang]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">
                  {(
                    [
                      { id: 'all', label: UI_COPY.specialtiesSection.filterAll[lang] },
                      {
                        id: 'hands-on',
                        label: UI_COPY.specialtiesSection.filterHandsOn[lang],
                      },
                      {
                        id: 'electro',
                        label: UI_COPY.specialtiesSection.filterElectro[lang],
                      },
                      {
                        id: 'neuro-tech',
                        label: UI_COPY.specialtiesSection.filterNeuroTech[lang],
                      },
                    ] as { id: ModalityFilter; label: string }[]
                  ).map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setModalityFilter(filter.id)}
                      className={`h-9 rounded-full border px-3.5 text-xs font-bold whitespace-nowrap transition-all duration-200 active:scale-95 sm:px-4 cursor-pointer ${
                        modalityFilter === filter.id
                          ? 'border-[#0e4a51] bg-[#0e4a51] text-white'
                          : 'border-[#bcd9d5] bg-white text-[#0b2a33] hover:border-[#0e4a51]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              key={modalityFilter}
              className="animate-surface-enter grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredModalities.map((modality) => (
                <article
                  key={modality.id}
                  className="group flex flex-col justify-between rounded-[20px] border border-[#d5dddb] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0e4a51]/45 hover:shadow-md hover:shadow-[#0e4a51]/8 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                      <span className="text-[#0e4a51]">{modality.number}</span>
                      <span className="text-[#5b6f73]">{modality.categoryLabel[lang]}</span>
                    </div>
                    <h4 className="mt-3.5 text-lg font-bold tracking-tight text-[#0b2a33]">
                      {modality.name[lang]}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#5b6f73]">
                      {modality.description[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBookService(modality.name[lang], 'modality', modality.id)
                    }
                    className="mt-5 inline-flex min-h-10 items-center justify-between border-t border-[#eef7f6] pt-3.5 text-sm font-bold text-[#0e4a51] transition-colors hover:text-[#0b2a33] cursor-pointer"
                  >
                    <span>{UI_COPY.specialtiesSection.bookService[lang]}</span>
                    <DirectionalArrow
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
