import { useState } from 'react';
import { Check } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, Language, UI_COPY } from '../data/clinicData';
import { RestriaButton } from './RestriaButton';
import { Reveal } from './Reveal';

interface HowItWorksSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function HowItWorksSection({ lang, onOpenBooking }: HowItWorksSectionProps) {
  const [activeId, setActiveId] = useState<string>(HOW_IT_WORKS_STEPS[0].id);
  const activeStep =
    HOW_IT_WORKS_STEPS.find((step) => step.id === activeId) ?? HOW_IT_WORKS_STEPS[0];

  return (
    <section id="how-it-works" className="bg-[#0e4a51] py-16 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div>
            <p className="text-xs font-semibold text-[#c6f432]">
              {UI_COPY.howItWorksSection.eyebrow[lang]}
            </p>
            <div className="mt-3 h-px w-full bg-white/15" aria-hidden="true" />
          </div>

          <div className="mt-7 flex flex-col justify-between gap-6 sm:mt-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="balance-text text-[clamp(2rem,4.6vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                <span className="block">{UI_COPY.howItWorksSection.titleLead[lang]}</span>
                <span className="font-serif-italic mt-1 block text-[1.12em] text-[#eef7f6]">
                  {UI_COPY.howItWorksSection.titleAccent[lang]}
                </span>
              </h2>
            </div>

            <RestriaButton
              label={UI_COPY.howItWorksSection.ctaBtn[lang]}
              lang={lang}
              variant="lime"
              size="lg"
              onClick={onOpenBooking}
              className="self-start lg:self-auto"
            />
          </div>
        </Reveal>

        {/* Interactive 01 / 02 / 03 Tabs — clean 3-column row even on mobile */}
        <Reveal delayMs={80}>
          <div className="mt-10 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-4">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const isActive = step.id === activeId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  className={`flex flex-col items-start justify-between gap-1 rounded-[16px] border px-3 py-3.5 text-start transition-all duration-200 active:scale-[0.98] sm:flex-row sm:items-baseline sm:rounded-[20px] sm:px-6 sm:py-5 cursor-pointer ${
                    isActive
                      ? 'border-[#c6f432] bg-[#0f5c63] text-white shadow-lg shadow-[#0b2a33]/20'
                      : 'border-white/15 bg-transparent text-white/70 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span className="text-sm font-bold tracking-tight sm:text-xl">
                    {step.shortTitle[lang]}
                  </span>
                  <span
                    className={`text-xs font-bold tabular-nums sm:text-sm ${
                      isActive ? 'text-[#c6f432]' : 'text-white/45'
                    }`}
                  >
                    {step.number}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Step Detail Panel with smooth swap animation */}
        <div
          key={activeStep.id}
          className="animate-surface-enter mt-5 grid gap-6 rounded-[20px] border border-white/15 bg-[#0d3b42]/80 p-5 sm:mt-6 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#c6f432] tabular-nums">
              {activeStep.number} · {activeStep.shortTitle[lang]}
            </p>
            <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white sm:text-3xl">
              {activeStep.title[lang]}
            </h3>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-3 sm:text-base">
              {activeStep.description[lang]}
            </p>
          </div>

          <ul className="space-y-3 border-t border-white/15 pt-5 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
            {activeStep.detailPoints.map((point) => (
              <li key={point.en} className="flex items-start gap-3 text-sm text-white/90">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#c6f432]"
                  aria-hidden="true"
                />
                <span>{point[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
