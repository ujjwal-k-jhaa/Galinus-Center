import { Language } from '../data/clinicData';

interface WordTickerProps {
  lang: Language;
}

const TICKER_ITEMS_EN = [
  'Orthopedic Physiotherapy',
  'Neuro Rehabilitation',
  'Pediatric Care',
  'Sports Injury Rehab',
  'Post-Operative Recovery',
  'Manual Therapy',
  'Dry Cupping',
  'PEMF Therapy',
  'Therapeutic Ultrasound',
  'Mechanical Traction',
];

const TICKER_ITEMS_AR = [
  'العلاج الطبيعي للعظام',
  'تأهيل الأعصاب',
  'العلاج الطبيعي للأطفال',
  'الإصابات الرياضية',
  'التأهيل بعد الجراحة',
  'العلاج اليدوي',
  'الحجامة الجافة',
  'العلاج الكهرومغناطيسي PEMF',
  'الموجات فوق الصوتية',
  'الشد الميكانيكي للعمود الفقري',
];

export function WordTicker({ lang }: WordTickerProps) {
  const items = lang === 'ar' ? TICKER_ITEMS_AR : TICKER_ITEMS_EN;

  return (
    <div
      className="overflow-hidden border-y border-[#0e4a51]/15 bg-[#c6f432] py-4 text-[#0b2a33]"
      aria-label={lang === 'ar' ? 'تخصصاتنا وخدماتنا' : 'Specialties and treatments'}
    >
      <div className="animate-ticker flex items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {items.map((word) => (
              <span
                key={`${dup}-${word}`}
                className="flex items-center whitespace-nowrap text-sm font-bold tracking-tight sm:text-base"
              >
                <span className="px-5 sm:px-7">{word}</span>
                <span className="text-[#0e4a51]/50" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
