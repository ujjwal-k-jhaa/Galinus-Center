export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface SpecialtyItem {
  id: string;
  number: string;
  metaLabel: BilingualText;
  name: BilingualText;
  shortDesc: BilingualText;
  conditions: BilingualText[];
  image?: string;
  imageAlt?: BilingualText;
  recoveryPhases?: BilingualText[];
}

export interface ModalityItem {
  id: string;
  number: string;
  name: BilingualText;
  category: 'hands-on' | 'electro' | 'neuro-tech';
  categoryLabel: BilingualText;
  description: BilingualText;
}

export interface PractitionerItem {
  id: string;
  name: BilingualText;
  initials: string;
  role: BilingualText;
  focus: BilingualText;
  languages: BilingualText;
}

export interface InsurancePlan {
  id: string;
  name: string;
  shortLabel: string;
}

export interface DayOption {
  id: string;
  isoDate: string;
  dayLabel: BilingualText;
  dateLabel: BilingualText;
}

export interface HowItWorksStep {
  id: string;
  number: string;
  shortTitle: BilingualText;
  title: BilingualText;
  description: BilingualText;
  detailPoints: BilingualText[];
}

export interface CareOption {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  highlightLabel: BilingualText;
  description: BilingualText;
  features: BilingualText[];
  featured?: boolean;
  ctaLabel: BilingualText;
  ctaAction: 'book' | 'whatsapp';
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const CLINIC_INFO = {
  website: 'https://galinusphysio.ae/',
  phoneDisplay: '+971 4 227 7700',
  phoneHref: 'tel:+97142277700',
  whatsappNumber: '97142277700',
  secondaryPhoneDisplay: '+971 56 936 9793',
  secondaryPhoneHref: 'tel:+971569369793',
  secondaryWhatsappNumber: '971569369793',
  email: 'info@galinusphysio.ae',
  secondaryEmail: 'galinusphysio@gmail.com',
  coordinates: {
    lat: 25.2561156,
    lng: 55.4123843,
  },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=25.2561156,55.4123843&z=16&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=25.2561156,55.4123843',
  heroImage: '/src/assets/images/hero_physio_dubai_1798541107752.jpg',
  modalitiesImage: '/src/assets/images/modalities_therapy_room_1798541107877.jpg',
};

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'orthopedic',
    number: '01',
    metaLabel: { en: 'Spine & Joints · 1-on-1', ar: 'العمود الفقري والمفاصل' },
    name: {
      en: 'Orthopedic Physiotherapy',
      ar: 'العلاج الطبيعي للعظام والمفاصل',
    },
    shortDesc: {
      en: 'Hands-on therapy and structured strengthening for back, neck, shoulder, and joint pain that keeps returning.',
      ar: 'علاج يدوي وتمارين تقوية منظمة لآلام الظهر والرقبة والكتف والمفاصل المتكررة.',
    },
    conditions: [
      { en: 'Back & neck pain', ar: 'آلام الظهر والرقبة' },
      { en: 'Disc prolapse', ar: 'الانزلاق الغضروفي' },
      { en: 'Shoulder, elbow & knee pain', ar: 'آلام الكتف والمرفق والركبة' },
      { en: 'Osteoarthritis & rheumatoid arthritis', ar: 'خشونة والتهاب المفاصل' },
      { en: 'Carpal tunnel syndrome', ar: 'متلازمة النفق الرسغي' },
      { en: 'Myofascial pain syndrome', ar: 'متلازمة الألم العضلي الليفي' },
    ],
    image: '/src/assets/images/orthopedic_manual_therapy_1798541109547.jpg',
    imageAlt: {
      en: 'Physiotherapist performing gentle neck and shoulder manual therapy',
      ar: 'أخصائي علاج طبيعي يقدم علاجاً يدوياً للرقبة والكتف',
    },
  },
  {
    id: 'neuro',
    number: '02',
    metaLabel: { en: 'Balance & Gait · Adult', ar: 'التوازن والمشي · البالغون' },
    name: {
      en: 'Neuro Physiotherapy',
      ar: 'العلاج الطبيعي للأعصاب',
    },
    shortDesc: {
      en: 'Guided balance, coordination, and gait retraining built around restoring everyday independence.',
      ar: 'إعادة تدريب التوازن والتنسيق والمشي لاستعادة الاستقلالية في الحياة اليومية.',
    },
    conditions: [
      { en: 'Stroke (hemiplegia)', ar: 'السكتة الدماغية والشلل النصفي' },
      { en: 'Head & spinal cord injuries', ar: 'إصابات الرأس والحبل الشوكي' },
      { en: 'Facial palsy', ar: 'شلل العصب الوجهي' },
      { en: 'Multiple sclerosis (MS)', ar: 'التصلب اللويحي المتعدد' },
      { en: 'Guillain-Barré syndrome (GBS)', ar: 'متلازمة غيلان باريه' },
      { en: 'Peripheral nerve injuries', ar: 'إصابات الأعصاب الطرفية' },
    ],
    image: '/src/assets/images/neuro_rehab_session_1798541108304.jpg',
    imageAlt: {
      en: 'Patient walking with parallel bars during neurological rehabilitation',
      ar: 'مريض يتدرب على المشي والتوازن خلال جلسة تأهيل الأعصاب',
    },
  },
  {
    id: 'sports',
    number: '03',
    metaLabel: { en: 'Return to Sport · Active Rehab', ar: 'تأهيل الرياضيين' },
    name: {
      en: 'Sports Injuries Rehabilitation',
      ar: 'تأهيل الإصابات الرياضية',
    },
    shortDesc: {
      en: 'ACL sprains, shoulder cuffs, ankle stability, and a clear progressive plan back to training.',
      ar: 'إصابات الرباط الصليبي والكتف والكاحل مع خطة تدريجية واضحة للعودة إلى التمرين.',
    },
    conditions: [
      { en: 'ACL injuries', ar: 'إصابات الرباط الصليبي الأمامي' },
      { en: 'Ankle injuries', ar: 'إصابات والتواء الكاحل' },
      { en: "Tennis & golfer's elbow", ar: 'مرفق التنس والغولف' },
      { en: 'Rotator cuff injuries', ar: 'إصابات الكفة المدورة للكتف' },
      { en: 'Return-to-sport conditioning', ar: 'إعداد بدني للعودة للملاعب' },
    ],
    image: '/src/assets/images/sports_rehab_conditioning_1798541109335.jpg',
    imageAlt: {
      en: 'Guided knee rehabilitation lunge inside a Dubai sports physiotherapy room',
      ar: 'تمرين تأهيلي للركبة بإشراف أخصائي العلاج الرياضي',
    },
  },
  {
    id: 'pediatric',
    number: '04',
    metaLabel: { en: 'Children & Milestones', ar: 'الأطفال والنمو الحركي' },
    name: {
      en: 'Pediatric Physiotherapy',
      ar: 'العلاج الطبيعي للأطفال',
    },
    shortDesc: {
      en: 'Calm, playful movement sessions supporting motor development, strength, and coordination.',
      ar: 'جلسات حركية هادئة ومشجعة لدعم النمو الحركي والقوة والتنسيق لدى الأطفال.',
    },
    conditions: [
      { en: 'Cerebral palsy', ar: 'الشلل الدماغي' },
      { en: 'Developmental delays', ar: 'تأخر النمو الحركي' },
      { en: 'Post-polio syndrome', ar: 'متلازمة ما بعد شلل الأطفال' },
      { en: 'Spinal muscular atrophy (SMA)', ar: 'ضمور العضلات الشوكي' },
    ],
    image: '/src/assets/images/pediatric_physio_care_1798541109259.jpg',
    imageAlt: {
      en: 'Female physiotherapist guiding a young child through playful balance exercises',
      ar: 'أخصائية علاج طبيعي تساعد طفلة في تمارين التوازن والتنسيق',
    },
  },
  {
    id: 'post-op',
    number: '05',
    metaLabel: { en: 'TKR · THR · Fractures', ar: 'ما بعد العمليات والكسور' },
    name: {
      en: 'Post-Operative Rehabilitation',
      ar: 'إعادة التأهيل بعد العمليات الجراحية',
    },
    shortDesc: {
      en: 'Guided recovery protocols after knee replacement, hip replacement, and fracture fixation.',
      ar: 'برامج تعافٍ موجهة بعد عمليات استبدال الركبة والورك وتثبيت الكسور.',
    },
    conditions: [
      { en: 'Fracture rehabilitation', ar: 'تأهيل ما بعد الكسور' },
      { en: 'Total Knee Replacement (TKR)', ar: 'استبدال مفصل الركبة الكلي' },
      { en: 'Total Hip Replacement (THR)', ar: 'استبدال مفصل الورك الكلي' },
    ],
    recoveryPhases: [
      {
        en: 'Phase 1 · Pain & swelling control with gentle early mobilization',
        ar: 'المرحلة 1 · تخفيف الألم والتورم مع تحريك لطيف مبكر',
      },
      {
        en: 'Phase 2 · Guided range of motion and progressive joint loading',
        ar: 'المرحلة 2 · استعادة المدى الحركي وتدرج تحميل المفصل',
      },
      {
        en: 'Phase 3 · Functional walking, stairs, and everyday strength',
        ar: 'المرحلة 3 · المشي الوظيفي وصعود الدرج والقوة اليومية',
      },
    ],
  },
];

export const MODALITIES: ModalityItem[] = [
  {
    id: 'manual-therapy',
    number: '01',
    name: { en: 'Manual Therapy', ar: 'العلاج اليدوي' },
    category: 'hands-on',
    categoryLabel: { en: 'Hands-On', ar: 'يدوي' },
    description: {
      en: 'Skilled joint mobilization and soft-tissue work to ease stiffness and restore natural movement.',
      ar: 'تقنيات تحريك المفاصل والأنسجة الرخوة لتخفيف التيبس واستعادة الحركة الطبيعية.',
    },
  },
  {
    id: 'trigger-point',
    number: '02',
    name: { en: 'Trigger Point Therapy', ar: 'علاج نقاط الزناد' },
    category: 'hands-on',
    categoryLabel: { en: 'Hands-On', ar: 'يدوي' },
    description: {
      en: 'Focused pressure release for tight muscle knots causing referred neck, back, or shoulder pain.',
      ar: 'تحرير دقيق للعقد العضلية المسببة للألم الرجيع في الرقبة والظهر والكتف.',
    },
  },
  {
    id: 'spine-adjustments',
    number: '03',
    name: { en: 'Spine Adjustments', ar: 'تقويم العمود الفقري' },
    category: 'hands-on',
    categoryLabel: { en: 'Hands-On', ar: 'يدوي' },
    description: {
      en: 'Controlled spinal alignment techniques supporting posture and segmental mobility.',
      ar: 'تقنيات دقيقة لمحاذاة الفقرات تدعم استقامة القوام ومرونة الظهر.',
    },
  },
  {
    id: 'dry-cupping',
    number: '04',
    name: { en: 'Dry Cupping', ar: 'الحجامة الجافة' },
    category: 'hands-on',
    categoryLabel: { en: 'Hands-On', ar: 'يدوي' },
    description: {
      en: 'Gentle decompression cups promoting local circulation and relieving stubborn muscular tension.',
      ar: 'كؤوس تفريغ لطيفة لتنشيط الدورة الدموية الموضعية وتخفيف الشد العضلي المزمن.',
    },
  },
  {
    id: 'deep-heat',
    number: '05',
    name: { en: 'Deep Heat Therapy', ar: 'العلاج الحراري العميق' },
    category: 'electro',
    categoryLabel: { en: 'Electrotherapy', ar: 'أجهزة علاجية' },
    description: {
      en: 'Targeted thermal comfort to relax guarded muscles and prepare tissues for active rehab.',
      ar: 'حرارة علاجية موجهة لإرخاء العضلات المتشنجة وتهيئة الأنسجة للتمارين.',
    },
  },
  {
    id: 'spider-web',
    number: '06',
    name: { en: 'Spider Web Therapy', ar: 'العلاج بشبكة العنكبوت' },
    category: 'neuro-tech',
    categoryLabel: { en: 'Neuro & Mobility', ar: 'تأهيل عصبي' },
    description: {
      en: 'Supportive elastic suspension aiding weight-bearing, balance, and safe pediatric or neuro movement.',
      ar: 'دعم حركي مرن يساعد في التوازن وتحمل الوزن وتأهيل الأطفال والأعصاب بأمان.',
    },
  },
  {
    id: 'pemf',
    number: '07',
    name: { en: 'PEMF Therapy', ar: 'العلاج بالمجال الكهرومغناطيسي النابض' },
    category: 'electro',
    categoryLabel: { en: 'Electrotherapy', ar: 'أجهزة علاجية' },
    description: {
      en: 'Pulsed Electromagnetic Field sessions supporting cellular recovery and chronic pain calm.',
      ar: 'جلسات المجال الكهرومغناطيسي النابض لدعم تعافي الأنسجة وتهدئة الآلام المزمنة.',
    },
  },
  {
    id: 'ultrasound',
    number: '08',
    name: { en: 'Therapeutic Ultrasound', ar: 'الموجات فوق الصوتية العلاجية' },
    category: 'electro',
    categoryLabel: { en: 'Electrotherapy', ar: 'أجهزة علاجية' },
    description: {
      en: 'Sound-wave treatment targeting deep tendons and ligaments to reduce localized inflammation.',
      ar: 'موجات صوتية دقيقة تستهدف الأوتار والأربطة العميقة لتخفيف الالتهاب الموضعي.',
    },
  },
  {
    id: 'kinesiotaping',
    number: '09',
    name: { en: 'Kinesiotaping', ar: 'الأشرطة اللاصقة العلاجية' },
    category: 'hands-on',
    categoryLabel: { en: 'Hands-On', ar: 'يدوي' },
    description: {
      en: 'Breathable elastic taping providing dynamic joint support without limiting healthy motion.',
      ar: 'أشرطة مرنة مسامية توفر دعماً ديناميكياً للمفاصل دون تقييد الحركة الطبيعية.',
    },
  },
  {
    id: 'ndt',
    number: '10',
    name: { en: 'NDT (Neuro-Developmental)', ar: 'العلاج النمائي العصبي (NDT)' },
    category: 'neuro-tech',
    categoryLabel: { en: 'Neuro & Mobility', ar: 'تأهيل عصبي' },
    description: {
      en: 'Hands-on facilitation helping adults and children relearn smooth, coordinated posture.',
      ar: 'تقنيات توجيه حركي تساعد الكبار والأطفال على إعادة تعلم القوام والتنسيق السلس.',
    },
  },
  {
    id: 'pnf',
    number: '11',
    name: { en: 'PNF Stretching & Patterns', ar: 'التسهيل العصبي العضلي (PNF)' },
    category: 'neuro-tech',
    categoryLabel: { en: 'Neuro & Mobility', ar: 'تأهيل عصبي' },
    description: {
      en: 'Guided diagonal resistance patterns improving flexibility, neuromuscular control, and strength.',
      ar: 'أنماط مقاومة قطرية موجهة لتحسين المرونة والتحكم العصبي العضلي والقوة.',
    },
  },
  {
    id: 'traction',
    number: '12',
    name: { en: 'Mechanical Traction', ar: 'الشد الميكانيكي للعمود الفقري' },
    category: 'electro',
    categoryLabel: { en: 'Electrotherapy', ar: 'أجهزة علاجية' },
    description: {
      en: 'Gentle automated cervical or lumbar decompression relieving disc and nerve root pressure.',
      ar: 'شد آلي لطيف للفقرات العنقية أو القطنية لتخفيف الضغط عن الأقراص والأعصاب.',
    },
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: 'book',
    number: '01',
    shortTitle: { en: 'Book', ar: 'احجز' },
    title: {
      en: 'Book in one tap via WhatsApp or call.',
      ar: 'احجز بنقرة واحدة عبر واتساب أو الهاتف.',
    },
    description: {
      en: 'Pick your specialty or preferred clinician and choose a day between Monday and Sunday, 9:00 AM to 8:00 PM.',
      ar: 'اختر التخصص أو الأخصائي المفضل وحدد اليوم المناسب من الإثنين إلى الأحد بين 9 صباحاً و8 مساءً.',
    },
    detailPoints: [
      {
        en: 'Pre-filled WhatsApp booking straight to reception',
        ar: 'رسالة واتساب جاهزة وموجهة مباشرة إلى الاستقبال',
      },
      {
        en: 'Optional insurance check before you visit',
        ar: 'إمكانية التحقق من تغطية التأمين قبل الزيارة',
      },
      {
        en: 'Same-week appointments across Muhaisnah 2',
        ar: 'مواعيد متوفرة خلال نفس الأسبوع في المحيصنة 2',
      },
    ],
  },
  {
    id: 'assess',
    number: '02',
    shortTitle: { en: 'Assess', ar: 'التقييم' },
    title: {
      en: 'A thorough one-on-one movement assessment.',
      ar: 'تقييم حركي شامل وجلسة فردية هادئة.',
    },
    description: {
      en: 'We listen to your story in your preferred language, evaluate joint and muscle mechanics, and begin targeted relief right away.',
      ar: 'نستمع لحالتك بلغتك المفضلة، ونقيّم حركة المفاصل والعضلات، ونبدأ التخفيف العلاجي مباشرة.',
    },
    detailPoints: [
      {
        en: '7 languages spoken clearly in clinic',
        ar: 'التواصل بسبع لغات داخل المركز بوضوح',
      },
      {
        en: 'Hands-on evaluation of pain triggers and posture',
        ar: 'فحص دقيق لمسببات الألم والقوام الحركي',
      },
      {
        en: 'Clear explanation of your recovery roadmap',
        ar: 'شرح مبسط وواضح لخطة التعافي المتوقعة',
      },
    ],
  },
  {
    id: 'recover',
    number: '03',
    shortTitle: { en: 'Recover', ar: 'التعافي' },
    title: {
      en: 'Structured sessions built for lasting recovery.',
      ar: 'جلسات منظمة لنتائج طويلة الأمد.',
    },
    description: {
      en: 'Your clinician combines manual therapy, modalities like PEMF or ultrasound, and simple home exercises so progress sticks.',
      ar: 'يدمج الأخصائي العلاج اليدوي والأجهزة الحديثة مع تمارين منزلية بسيطة لضمان استمرارية التحسن.',
    },
    detailPoints: [
      {
        en: 'Progressive strengthening tailored to your pace',
        ar: 'تقوية تدريجية تناسب قدرتك وهدفك اليومي',
      },
      {
        en: 'Manual therapy, cupping, traction & electrotherapy',
        ar: 'العلاج اليدوي والحجامة والشد الميكانيكي والأجهزة',
      },
      {
        en: 'Ongoing milestone tracking back to pain-free life',
        ar: 'متابعة مستمرة لمراحل التحسن حتى العودة لنشاطك',
      },
    ],
  },
];

export const PRACTITIONERS: PractitionerItem[] = [
  {
    id: 'mohammed-saaly',
    name: { en: 'Mr. / Dr. Mohammed Saaly', ar: 'د. محمد سالي' },
    initials: 'MS',
    role: { en: 'Physiotherapist', ar: 'أخصائي علاج طبيعي' },
    focus: {
      en: 'Orthopedic, Spine & Post-Operative Care',
      ar: 'العظام والعمود الفقري وتأهيل ما بعد الجراحة',
    },
    languages: {
      en: 'English · Hindi · Malayalam',
      ar: 'الإنجليزية · الهندية · الماليالامية',
    },
  },
  {
    id: 'alfia-jabir',
    name: { en: 'Dr. Alfia Jabir', ar: 'د. ألفيا جابر' },
    initials: 'AJ',
    role: { en: 'Physiotherapist', ar: 'أخصائية علاج طبيعي' },
    focus: {
      en: 'Musculoskeletal & Neurological Rehabilitation',
      ar: 'تأهيل الجهاز العضلي الهيكلي والأعصاب',
    },
    languages: {
      en: 'English · Hindi · Urdu · Malayalam',
      ar: 'الإنجليزية · الهندية · الأردية · الماليالامية',
    },
  },
  {
    id: 'faiziya-amjathkhan',
    name: { en: 'Dr. Faiziya Amjathkhan', ar: 'د. فايزية أمجد خان' },
    initials: 'FA',
    role: { en: 'Physiotherapist', ar: 'أخصائية علاج طبيعي' },
    focus: {
      en: 'Women’s Mobility, Orthopedic & Manual Therapy',
      ar: 'صحة الحركة للنساء والعلاج اليدوي والعظام',
    },
    languages: {
      en: 'English · Hindi · Urdu',
      ar: 'الإنجليزية · الهندية · الأردية',
    },
  },
  {
    id: 'rathika-rajan',
    name: { en: 'Ms. Rathika Rajan', ar: 'أ. راثيكا راجان' },
    initials: 'RR',
    role: { en: 'Physiotherapist', ar: 'أخصائية علاج طبيعي' },
    focus: {
      en: 'Pediatric, Sports & Functional Recovery',
      ar: 'العلاج الطبيعي للأطفال والإصابات الرياضية',
    },
    languages: {
      en: 'English · Hindi · Malayalam',
      ar: 'الإنجليزية · الهندية · الماليالامية',
    },
  },
];

export const SPOKEN_LANGUAGES: BilingualText[] = [
  { en: 'Arabic', ar: 'العربية' },
  { en: 'English', ar: 'الإنجليزية' },
  { en: 'Hindi', ar: 'الهندية' },
  { en: 'Urdu', ar: 'الأردية' },
  { en: 'Malayalam', ar: 'الماليالامية' },
  { en: 'Kannada', ar: 'الكانادا' },
  { en: 'Tulu', ar: 'التولو' },
];

export const INSURANCE_PLANS: InsurancePlan[] = [
  { id: 'nextcare', name: 'NextCare', shortLabel: 'NC' },
  { id: 'neuron', name: 'Neuron', shortLabel: 'NR' },
  { id: 'oic', name: 'Oman Insurance (OIC)', shortLabel: 'OIC' },
  { id: 'almadallah', name: 'Almadallah', shortLabel: 'AM' },
  { id: 'abnic', name: 'ABNIC (Al Buhaira)', shortLabel: 'AB' },
  { id: 'alliance', name: 'Alliance', shortLabel: 'AL' },
  { id: 'saada', name: 'Saada', shortLabel: 'SD' },
  { id: 'saico', name: 'SAICO', shortLabel: 'SC' },
  { id: 'amity', name: 'Amity', shortLabel: 'AT' },
  { id: 'iris', name: 'IRIS', shortLabel: 'IR' },
];

export const CARE_OPTIONS: CareOption[] = [
  {
    id: 'single-session',
    name: { en: 'Individual Session', ar: 'جلسة فردية' },
    subtitle: { en: 'Direct Self-Pay', ar: 'دفع مباشر' },
    highlightLabel: { en: 'Transparent clinic fees', ar: 'رسوم واضحة ومباشرة' },
    description: {
      en: 'One-on-one session with your physiotherapist, including hands-on therapy and guided home exercises.',
      ar: 'جلسة فردية كاملة مع الأخصائي تشمل العلاج اليدوي وتمارين منزلية موجهة.',
    },
    features: [
      { en: 'Full assessment & treatment plan', ar: 'تقييم شامل وخطة علاجية' },
      { en: 'Hands-on therapy & modalities', ar: 'علاج يدوي وأجهزة علاجية' },
      { en: 'No referral required to book', ar: 'لا يشترط تحويل طبي للحجز' },
    ],
    ctaLabel: { en: 'Book a Visit', ar: 'احجز جلسة' },
    ctaAction: 'book',
  },
  {
    id: 'insurance-billing',
    name: { en: 'Insurance Networks', ar: 'التأمين الطبي' },
    subtitle: { en: '10+ UAE Plans Listed', ar: 'أكثر من 10 شبكات تأمين' },
    highlightLabel: { en: 'Most popular choice', ar: 'الخيار الأكثر طلباً' },
    description: {
      en: 'Direct billing and reimbursement support across major Dubai health insurance networks with pre-approval guidance.',
      ar: 'دعم الفوترة المباشرة والمطالبات عبر أبرز شبكات التأمين الصحي في دبي مع المساعدة في الموافقة المسبقة.',
    },
    features: [
      {
        en: 'NextCare, Neuron, OIC & Almadallah',
        ar: 'نكست كير، نيورون، عُمان للتأمين والمظلة',
      },
      {
        en: 'ABNIC, Alliance, Saada, SAICO, Amity & IRIS',
        ar: 'البحيرة، أليانس، سعادة، سايكو، أميتي وآيريس',
      },
      {
        en: 'Fast pre-visit coverage verification via WhatsApp',
        ar: 'تحقق سريع من التغطية قبل الزيارة عبر واتساب',
      },
    ],
    featured: true,
    ctaLabel: { en: 'Check Coverage', ar: 'تحقق من التغطية' },
    ctaAction: 'whatsapp',
  },
  {
    id: 'rehab-plans',
    name: { en: 'Structured Rehab Care', ar: 'برامج التأهيل المتكاملة' },
    subtitle: { en: 'Post-Op · Neuro · Pediatric', ar: 'الجراحة · الأعصاب · الأطفال' },
    highlightLabel: { en: 'Multi-session recovery', ar: 'خطط تعافٍ متعددة الجلسات' },
    description: {
      en: 'Tailored progressive rehabilitation packages for knee/hip replacement, stroke recovery, sports ACL, and children.',
      ar: 'خطط تأهيل تدريجية مصممة لاستبدال الركبة والورك والسكتة الدماغية والرباط الصليبي والأطفال.',
    },
    features: [
      { en: 'Dedicated physiotherapist continuity', ar: 'متابعة مستمرة مع نفس الأخصائي' },
      { en: 'Phase-by-phase mobility milestones', ar: 'مراحل قياس واضحة لتطور الحركة' },
      { en: 'Convenient 7-day scheduling', ar: 'مواعيد مرنة طوال أيام الأسبوع' },
    ],
    ctaLabel: { en: 'Plan My Recovery', ar: 'ابدأ خطة التعافي' },
    ctaAction: 'book',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'referral',
    question: {
      en: 'Do I need a doctor’s referral to book?',
      ar: 'هل أحتاج إلى تحويل من طبيب لحجز موعد؟',
    },
    answer: {
      en: 'You can book directly with us for self-pay visits. If you plan to use health insurance, some policy tiers require a physician referral and pre-approval—send us your card photo on WhatsApp and we will confirm before your visit.',
      ar: 'يمكنك الحجز مباشرة للدفع الشخصي. أما عند استخدام التأمين الطبي فقد تتطلب بعض الفئات تحويلاً من طبيب وموافقة مسبقة؛ راسلنا عبر واتساب وسنؤكد ذلك قبل زيارتك.',
    },
  },
  {
    id: 'first-session',
    question: {
      en: 'What happens during my first session?',
      ar: 'ماذا يحدث في الجلسة الأولى؟',
    },
    answer: {
      en: 'Your physiotherapist reviews your symptoms and medical history, checks your movement and strength, starts calm hands-on or modality-based treatment, and outlines a clear home exercise plan.',
      ar: 'يراجع الأخصائي أعراضك وتاريخك الطبي، ويفحص الحركة والقوة العضلية، ثم يبدأ العلاج المناسب ويضع لك خطة تمارين منزلية مبسطة وواضحة.',
    },
  },
  {
    id: 'insurance',
    question: {
      en: 'Which insurance networks are listed at Galinus Center?',
      ar: 'ما هي شبكات التأمين المدرجة لدى مركز جالينوس؟',
    },
    answer: {
      en: 'Public directories list NextCare, Neuron, Oman Insurance (OIC), Almadallah, ABNIC, Alliance, Saada, SAICO, Amity, and IRIS. Please verify active network coverage for your specific policy tier during booking.',
      ar: 'تشمل القوائم العامة نكست كير، نيورون، عُمان للتأمين، المظلة، البحيرة، أليانس، سعادة، سايكو، أميتي، وآيريس. يُرجى تأكيد التغطية الفعّالة لفئة وثيقتك عند الحجز.',
    },
  },
  {
    id: 'languages',
    question: {
      en: 'Which languages does the team speak?',
      ar: 'ما هي اللغات التي يتحدث بها الفريق؟',
    },
    answer: {
      en: 'Our clinic team supports families across seven languages: Arabic, English, Hindi, Urdu, Malayalam, Kannada, and Tulu.',
      ar: 'يدعم فريقنا العائلات بسبع لغات: العربية والإنجليزية والهندية والأردية والماليالامية والكانادا والتولو.',
    },
  },
  {
    id: 'wear',
    question: {
      en: 'What should I wear to my visit?',
      ar: 'ماذا يجب أن أرتدي عند زيارة المركز؟',
    },
    answer: {
      en: 'Wear loose, comfortable clothing you can move freely in so your physiotherapist can examine the affected joint or muscle comfortably.',
      ar: 'ارتدِ ملابس مريحة وفضفاضة تسمح بالحركة الحرة حتى يتمكن الأخصائي من فحص المفصل أو العضلة المصابة براحة.',
    },
  },
  {
    id: 'hours-location',
    question: {
      en: 'Where are you located and when are you open?',
      ar: 'أين يقع المركز وما هي ساعات العمل؟',
    },
    answer: {
      en: 'We are at Dubai Charity Association Building, Office 408 (4th Floor), 32 Street 12, Muhaisnah 2, Dubai. Listed hours are Monday to Sunday, 9:00 AM – 8:00 PM (please verify seasonal or holiday hours with reception).',
      ar: 'نقع في مبنى جمعية دبي الخيرية، مكتب 408 (الطابق الرابع)، شارع 12، مبنى 32، المحيصنة 2، دبي. ساعات العمل من الإثنين إلى الأحد، 9:00 صباحاً – 8:00 مساءً.',
    },
  },
];

export const TIME_SLOTS: { id: string; label: BilingualText }[] = [
  { id: '09:30', label: { en: '9:30 AM', ar: '9:30 ص' } },
  { id: '11:00', label: { en: '11:00 AM', ar: '11:00 ص' } },
  { id: '13:00', label: { en: '1:00 PM', ar: '1:00 م' } },
  { id: '15:30', label: { en: '3:30 PM', ar: '3:30 م' } },
  { id: '17:30', label: { en: '5:30 PM', ar: '5:30 م' } },
  { id: '19:00', label: { en: '7:00 PM', ar: '7:00 م' } },
];

export function getUpcomingDays(count = 7): DayOption[] {
  const days: DayOption[] = [];
  const today = new Date();
  for (let i = 0; i < count; i += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const isoDate = date.toISOString().split('T')[0];

    const enWeekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
    const arWeekday = new Intl.DateTimeFormat('ar-AE', { weekday: 'short' }).format(date);
    const enDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
    const arDate = new Intl.DateTimeFormat('ar-AE', { month: 'short', day: 'numeric' }).format(date);

    let dayLabelEn = enWeekday;
    let dayLabelAr = arWeekday;
    if (i === 0) {
      dayLabelEn = 'Today';
      dayLabelAr = 'اليوم';
    } else if (i === 1) {
      dayLabelEn = 'Tomorrow';
      dayLabelAr = 'غداً';
    }

    days.push({
      id: isoDate,
      isoDate,
      dayLabel: { en: dayLabelEn, ar: dayLabelAr },
      dateLabel: { en: enDate, ar: arDate },
    });
  }
  return days;
}

export function buildWhatsAppBookingUrl(params: {
  lang: Language;
  service: string;
  practitioner?: string;
  day?: string;
  time?: string;
  patientName?: string;
  insurance?: string;
  useSecondary?: boolean;
}): string {
  const targetPhone = params.useSecondary
    ? CLINIC_INFO.secondaryWhatsappNumber
    : CLINIC_INFO.whatsappNumber;

  const lines =
    params.lang === 'ar'
      ? [
          'مرحباً مركز جالينوس للعلاج الطبيعي، أود حجز موعد:',
          `• الخدمة: ${params.service}`,
          params.practitioner ? `• الأخصائي المفضل: ${params.practitioner}` : '',
          params.day ? `• اليوم المفضل: ${params.day}` : '',
          params.time ? `• الوقت المفضل: ${params.time}` : '',
          params.patientName ? `• الاسم: ${params.patientName}` : '',
          params.insurance ? `• التأمين الطبي: ${params.insurance}` : '',
        ].filter(Boolean)
      : [
          'Hello Galinus Center for Physiotherapy, I would like to book an appointment:',
          `• Service: ${params.service}`,
          params.practitioner ? `• Preferred Specialist: ${params.practitioner}` : '',
          params.day ? `• Preferred Day: ${params.day}` : '',
          params.time ? `• Preferred Time: ${params.time}` : '',
          params.patientName ? `• Patient Name: ${params.patientName}` : '',
          params.insurance ? `• Insurance Plan: ${params.insurance}` : '',
        ].filter(Boolean);

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const UI_COPY = {
  brand: {
    name: { en: 'Galinus', ar: 'جالينوس' },
    fullName: {
      en: 'Galinus Center for Physiotherapy & Rehabilitation',
      ar: 'مركز جالينوس للعلاج الطبيعي وإعادة التأهيل',
    },
    tagline: {
      en: 'Physiotherapy and rehabilitation in Muhaisnah 2, Dubai.',
      ar: 'العلاج الطبيعي وإعادة التأهيل في المحيصنة 2، دبي.',
    },
  },
  nav: {
    specialties: { en: 'Treatments', ar: 'العلاجات' },
    howItWorks: { en: 'How it works', ar: 'كيف نعمل' },
    team: { en: 'Team', ar: 'الفريق الطبي' },
    insurance: { en: 'Coverage', ar: 'التأمين' },
    location: { en: 'Location', ar: 'الموقع' },
    bookCta: { en: 'Book Appointment', ar: 'حجز موعد سريع' },
    langToggle: { en: 'العربية', ar: 'EN' },
    menuLabel: { en: 'Menu', ar: 'القائمة' },
  },
  hero: {
    eyebrow: {
      en: 'Physiotherapy & rehabilitation · Muhaisnah 2, Dubai',
      ar: 'العلاج الطبيعي وإعادة التأهيل · المحيصنة 2، دبي',
    },
    headlineLead: { en: 'Move better,', ar: 'تحرك براحة،' },
    headlineAccent: { en: 'recover faster.', ar: 'وتعافَ بأمان.' },
    subheadline: {
      en: 'Evidence-based orthopedic, neurological, pediatric, sports, and post-operative physiotherapy delivered one-on-one for Dubai families.',
      ar: 'رعاية علاجية فردية مبنية على الأدلة للعظام والأعصاب والأطفال والإصابات الرياضية وما بعد الجراحة لعائلات دبي.',
    },
    metrics: [
      { value: '7 Days', label: { en: 'Open Mon–Sun', ar: 'مفتوح يومياً' } },
      { value: '7', label: { en: 'Languages spoken', ar: 'لغات متوفرة' } },
      { value: '10+', label: { en: 'Insurance networks', ar: 'شبكات تأمين' } },
    ],
    cardEyebrow: { en: 'Next opening', ar: 'الموعد الأقرب' },
    cardSubtext: {
      en: 'One-on-one assessment in Muhaisnah 2. Confirm instantly on WhatsApp.',
      ar: 'تقييم فردي في المحيصنة 2 مع تأكيد فوري عبر واتساب.',
    },
    reserveBtn: { en: 'Reserve this slot', ar: 'احجز هذا الموعد' },
    moreOptions: { en: 'Choose day or specialist', ar: 'اختر اليوم أو الأخصائي' },
  },
  insuranceStrip: {
    label: {
      en: 'Accepted UAE insurance networks',
      ar: 'شبكات التأمين الصحي المعتمدة في الإمارات',
    },
  },
  specialtiesSection: {
    eyebrow: { en: 'Our treatments', ar: 'علاجاتنا وتخصصاتنا' },
    titleLead: { en: 'Care for every kind of', ar: 'رعاية شاملة لكل أنواع' },
    titleAccent: { en: 'pain and injury.', ar: 'الآلام والإصابات.' },
    description: {
      en: 'From your first assessment to your last session, each plan is built around your body, your daily routine, and your goals.',
      ar: 'من التقييم الأول حتى الجلسة الأخيرة، نبني كل خطة حول جسمك وروتينك اليومي وأهدافك.',
    },
    tabSpecialties: { en: '5 Core Specialties', ar: 'التخصصات الخمسة' },
    tabModalities: { en: 'All 12 Modalities', ar: 'الوسائل العلاجية (12)' },
    bookService: { en: 'Book this service', ar: 'احجز هذه الخدمة' },
    filterAll: { en: 'All', ar: 'الكل' },
    filterHandsOn: { en: 'Hands-On', ar: 'يدوي' },
    filterElectro: { en: 'Electrotherapy', ar: 'أجهزة علاجية' },
    filterNeuroTech: { en: 'Neuro & Mobility', ar: 'تأهيل عصبي' },
    modalitiesSuiteTitle: {
      en: 'Private treatment suites & clinical equipment',
      ar: 'غرف علاج خاصة وتجهيزات طبية متكاملة',
    },
    modalitiesSuiteText: {
      en: 'Hands-on therapy paired with PEMF, therapeutic ultrasound, mechanical traction, dry cupping, and active rehabilitation.',
      ar: 'علاج يدوي مدمج مع أجهزة PEMF والموجات فوق الصوتية والشد الميكانيكي والحجامة الجافة والتمارين الفعّالة.',
    },
  },
  howItWorksSection: {
    eyebrow: { en: 'How it works', ar: 'كيف تسير رحلتك العلاجية' },
    titleLead: { en: 'Getting better should feel simple.', ar: 'التعافي يجب أن يكون بسيطاً.' },
    titleAccent: { en: 'Here is what happens when you book.', ar: 'إليك ما يحدث عند الحجز.' },
    ctaBtn: { en: 'Book Appointment', ar: 'حجز موعد سريع' },
  },
  teamSection: {
    eyebrow: { en: 'Our team', ar: 'فريقنا الطبي' },
    titleLead: { en: 'Meet the people', ar: 'تعرّف على الفريق' },
    titleAccent: { en: 'behind your recovery.', ar: 'الذي يرافق تعافيك.' },
    description: {
      en: 'Experienced physiotherapists caring for Emirati and expat families with clarity, patience, and calm one-on-one attention.',
      ar: 'أخصائيون ذوو خبرة يقدمون رعاية فردية هادئة وواضحة لجميع أفراد الأسرة في دبي.',
    },
    bookWith: { en: 'Book with specialist', ar: 'احجز مع الأخصائي' },
    languagesHeading: { en: 'Languages spoken in clinic', ar: 'اللغات المتوفرة في المركز' },
    languagesSub: {
      en: 'Clear explanations from first assessment to home exercise plans.',
      ar: 'شرح واضح ومريح من التقييم الأول حتى التمارين المنزلية.',
    },
  },
  coverageSection: {
    eyebrow: { en: 'Coverage & care', ar: 'التغطية وخيارات الرعاية' },
    titleLead: { en: 'Clear coverage,', ar: 'تغطية واضحة،' },
    titleAccent: { en: 'no surprises.', ar: 'دون مفاجآت.' },
    description: {
      en: 'Pay per visit, plan a full rehabilitation program, or use your listed UAE health insurance network with pre-approval support.',
      ar: 'ادفع لكل جلسة، أو اختر خطة تأهيل متكاملة، أو استخدم شبكة التأمين الصحي المعتمدة لديك.',
    },
    note: {
      en: 'Insurance list reflects public clinic directories. Please verify active network tier coverage and pre-approval requirements when booking.',
      ar: 'تستند القائمة إلى الأدلة العامة للمركز. يُرجى تأكيد التغطية الفعّالة لفئة وثيقتك ومتطلبات الموافقة المسبقة عند الحجز.',
    },
  },
  faqSection: {
    eyebrow: { en: 'FAQ', ar: 'الأسئلة الشائعة' },
    titleLead: { en: 'Questions,', ar: 'أسئلتك،' },
    titleAccent: { en: 'answered.', ar: 'بإجابات واضحة.' },
    description: {
      en: 'Everything you need to know before your first visit to Muhaisnah 2.',
      ar: 'كل ما تحتاج معرفته قبل زيارتك الأولى لفرع المحيصنة 2.',
    },
    replyNote: {
      en: 'Open 7 days a week (9:00 AM – 8:00 PM). Message reception anytime on WhatsApp.',
      ar: 'مفتوح طوال الأسبوع (9 ص – 8 م). تواصل مع الاستقبال في أي وقت عبر واتساب.',
    },
    askWhatsApp: { en: 'Ask on WhatsApp', ar: 'اسألنا عبر واتساب' },
  },
  finalCta: {
    titleLead: { en: 'Ready to move', ar: 'هل أنت مستعد للحركة' },
    titleAccent: { en: 'without pain?', ar: 'دون ألم؟' },
    description: {
      en: 'Book your one-on-one assessment today. Same-week visits are often available in Muhaisnah 2, Dubai.',
      ar: 'احجز تقييمك الفردي اليوم. تتوفر غالباً مواعيد خلال نفس الأسبوع في المحيصنة 2، دبي.',
    },
    primaryBtn: { en: 'Book Appointment', ar: 'حجز موعد سريع' },
    secondaryBtn: { en: 'WhatsApp Reception', ar: 'واتساب الاستقبال' },
  },
  locationSection: {
    addressHeading: { en: 'Visit us', ar: 'عنوان المركز' },
    addressLine1: {
      en: 'Dubai Charity Association Building',
      ar: 'مبنى جمعية دبي الخيرية',
    },
    addressLine2: {
      en: 'Office 408, 4th Floor · 32 Street 12',
      ar: 'مكتب 408، الطابق الرابع · شارع 12، مبنى 32',
    },
    addressLine3: {
      en: 'Muhaisnah 2, Dubai, UAE',
      ar: 'المحيصنة 2، دبي، الإمارات',
    },
    hoursHeading: { en: 'Hours', ar: 'ساعات العمل' },
    hoursLine1: { en: 'Mon – Sun (7 Days)', ar: 'الإثنين – الأحد (يومياً)' },
    hoursLine2: { en: '9:00 AM – 8:00 PM', ar: '9:00 ص – 8:00 م' },
    getDirections: { en: 'Open in Google Maps', ar: 'خرائط جوجل' },
    contactHeading: { en: 'Contact', ar: 'التواصل' },
    linksHeading: { en: 'Explore', ar: 'روابط سريعة' },
    secondaryLine: { en: 'Secondary', ar: 'خط إضافي' },
  },
  bookingModal: {
    title: { en: 'One-Tap Appointment Booking', ar: 'حجز موعد بنقرة واحدة' },
    close: { en: 'Close booking drawer', ar: 'إغلاق نافذة الحجز' },
    step1: { en: 'Service', ar: 'الخدمة' },
    step2: { en: 'Day & Time', ar: 'اليوم والوقت' },
    step3: { en: 'Confirm', ar: 'التأكيد' },
    step1Prompt: {
      en: 'Select a specialty, treatment modality, or preferred physiotherapist.',
      ar: 'اختر التخصص أو العلاج المطلوب أو الأخصائي المفضل.',
    },
    tabBySpecialty: { en: 'Specialties', ar: 'التخصصات' },
    tabByModality: { en: 'Modalities', ar: 'العلاجات' },
    tabByPractitioner: { en: 'Specialists', ar: 'الأخصائيون' },
    step2Prompt: {
      en: 'Tap a preferred day and time window.',
      ar: 'اختر اليوم والوقت الأنسب لك.',
    },
    selectDayLabel: { en: 'Preferred Day', ar: 'اليوم المفضل' },
    selectSlotLabel: { en: 'Preferred Time Slot', ar: 'الفترة الزمنية' },
    continueBtn: { en: 'Continue', ar: 'متابعة' },
    backBtn: { en: 'Back', ar: 'رجوع' },
    step3Prompt: {
      en: 'Confirm in one tap on WhatsApp, or leave your number for an instant callback.',
      ar: 'أكّد موعدك بنقرة واحدة عبر واتساب، أو اترك رقمك لمعاودة الاتصال فوراً.',
    },
    summaryService: { en: 'Selected Service', ar: 'الخدمة المختارة' },
    summarySpecialist: { en: 'Preferred Specialist', ar: 'الأخصائي المفضل' },
    summarySchedule: { en: 'Preferred Schedule', ar: 'الموعد المفضل' },
    anySpecialist: { en: 'First available clinician', ar: 'أول أخصائي متاح' },
    patientNameLabel: { en: 'Full name (optional for WhatsApp)', ar: 'الاسم الكامل (اختياري لواتساب)' },
    patientNamePlaceholder: { en: 'e.g., Fatima Al Mansoori', ar: 'مثال: فاطمة المنصوري' },
    phoneLabel: { en: 'UAE mobile or phone number', ar: 'رقم الهاتف أو الجوال في الإمارات' },
    phonePlaceholder: { en: '+971 50 000 0000', ar: '+971 50 000 0000' },
    insuranceLabel: { en: 'Insurance provider (optional)', ar: 'شركة التأمين (اختياري)' },
    insuranceNone: { en: 'Self-pay / Verify later', ar: 'دفع شخصي / التحقق لاحقاً' },
    whatsappBtn: { en: 'Confirm via WhatsApp', ar: 'تأكيد عبر واتساب' },
    whatsappSecondaryBtn: {
      en: 'Or message +971 56 936 9793',
      ar: 'أو راسل 9793 936 56 971+',
    },
    orDivider: { en: 'Or request a clinic callback', ar: 'أو اطلب معاودة الاتصال من الاستقبال' },
    callbackBtn: { en: 'Request Instant Callback', ar: 'اطلب اتصالاً فورياً' },
    validationError: {
      en: 'Please enter your name and a valid phone number so our reception team can call you back.',
      ar: 'يُرجى إدخال اسمك ورقم هاتف صحيح ليتمكن فريق الاستقبال من الاتصال بك.',
    },
    callbackSuccessTitle: {
      en: 'Callback request recorded',
      ar: 'تم تسجيل طلب معاودة الاتصال',
    },
    callbackSuccessText: {
      en: 'Thank you. For the fastest confirmation during clinic hours (9 AM – 8 PM), you can also tap WhatsApp or call us directly below.',
      ar: 'شكراً لك. للحصول على أسرع تأكيد خلال ساعات العمل (9 ص – 8 م)، يمكنك أيضاً المراسلة عبر واتساب أو الاتصال مباشرة أدناه.',
    },
    doneBtn: { en: 'Done', ar: 'تم' },
    bookAnother: { en: 'Book another appointment', ar: 'حجز موعد آخر' },
    recentCallbackNotice: {
      en: 'Latest callback request saved on this device:',
      ar: 'آخر طلب اتصال محفوظ على هذا الجهاز:',
    },
  },
  mobileBar: {
    call: { en: 'Call Clinic', ar: 'اتصال' },
    book: { en: 'One-Tap Book', ar: 'حجز سريع' },
  },
  footer: {
    rights: {
      en: '© 2026 Galinus Center for Physiotherapy & Rehabilitation. All rights reserved.',
      ar: '© 2026 مركز جالينوس للعلاج الطبيعي وإعادة التأهيل. جميع الحقوق محفوظة.',
    },
  },
};
