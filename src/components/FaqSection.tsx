import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CLINIC_INFO, FAQ_ITEMS, Language, UI_COPY } from '../data/clinicData';
import { RestriaButton } from './RestriaButton';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const faqWhatsAppUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً مركز جالينوس للعلاج الطبيعي، لدي سؤال قبل زيارتي الأولى.'
      : 'Hello Galinus Center for Physiotherapy, I have a question before my first visit.'
  )}`;

  return (
    <section id="faq" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div>
            <p className="text-xs font-semibold text-[#2e7e7e]">
              {UI_COPY.faqSection.eyebrow[lang]}
            </p>
            <div className="mt-3 h-px w-full bg-[#d5dddb]" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <Reveal className="lg:col-span-5">
            <h2 className="balance-text text-[clamp(2rem,4.6vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[#0b2a33]">
              <span>{UI_COPY.faqSection.titleLead[lang]} </span>
              <span className="font-serif-italic block text-[1.12em] text-[#0e4a51]">
                {UI_COPY.faqSection.titleAccent[lang]}
              </span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5b6f73] sm:text-base">
              {UI_COPY.faqSection.description[lang]}
            </p>

            <p className="mt-7 border-t border-[#d5dddb] pt-5 text-xs leading-relaxed text-[#5b6f73] sm:mt-8">
              {UI_COPY.faqSection.replyNote[lang]}
            </p>
            <div className="mt-4">
              <RestriaButton
                label={UI_COPY.faqSection.askWhatsApp[lang]}
                lang={lang}
                variant="outline"
                size="md"
                href={faqWhatsAppUrl}
                external
              />
            </div>
          </Reveal>

          {/* Right Smooth Animated Accordion */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="divide-y divide-[#d5dddb] border-y border-[#d5dddb]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-start transition-colors hover:text-[#0e4a51] sm:py-5 cursor-pointer"
                    >
                      <span className="text-sm font-bold leading-snug text-[#0b2a33] sm:text-base">
                        {item.question[lang]}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'border-[#0e4a51] bg-[#0e4a51] text-[#c6f432]'
                            : 'border-[#d5dddb] text-[#0e4a51]'
                        }`}
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                      <div className="accordion-inner">
                        <p className="pb-5 pe-8 text-sm leading-relaxed text-[#5b6f73]">
                          {item.answer[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
