import { useEffect, useMemo, useState, FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  INSURANCE_PLANS,
  Language,
  MODALITIES,
  PRACTITIONERS,
  SPECIALTIES,
  TIME_SLOTS,
  UI_COPY,
  buildWhatsAppBookingUrl,
  getUpcomingDays,
} from '../data/clinicData';

export interface BookingPreset {
  step?: 1 | 2 | 3;
  serviceName?: string;
  specialtyId?: string;
  practitionerId?: string;
  timeSlotId?: string;
  sourceTab?: 'specialty' | 'modality' | 'practitioner';
}

interface SavedCallbackRecord {
  name: string;
  phone: string;
  service: string;
  schedule: string;
  submittedAt: string;
}

interface BookingModalProps {
  isOpen: boolean;
  lang: Language;
  preset: BookingPreset | null;
  onClose: () => void;
}

const CALLBACK_STORAGE_KEY = 'galinus_last_callback_request';

export function BookingModal({ isOpen, lang, preset, onClose }: BookingModalProps) {
  const upcomingDays = useMemo(() => getUpcomingDays(7), []);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectTab, setSelectTab] = useState<'specialty' | 'modality' | 'practitioner'>(
    'specialty'
  );
  const [selectedService, setSelectedService] = useState<string>(SPECIALTIES[0].name[lang]);
  const [selectedPractitionerId, setSelectedPractitionerId] = useState<string>('');
  const [selectedDayId, setSelectedDayId] = useState<string>(upcomingDays[0].id);
  const [selectedTimeId, setSelectedTimeId] = useState<string>(TIME_SLOTS[1].id);
  const [patientName, setPatientName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [insurancePlan, setInsurancePlan] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedRecord, setSubmittedRecord] = useState<SavedCallbackRecord | null>(null);
  const [lastSavedCallback, setLastSavedCallback] = useState<SavedCallbackRecord | null>(
    null
  );

  // Sync preset whenever modal opens
  useEffect(() => {
    if (!isOpen) return;

    setFormError('');
    setSubmittedRecord(null);

    try {
      const raw = localStorage.getItem(CALLBACK_STORAGE_KEY);
      setLastSavedCallback(raw ? (JSON.parse(raw) as SavedCallbackRecord) : null);
    } catch {
      setLastSavedCallback(null);
    }

    if (preset?.sourceTab) {
      setSelectTab(preset.sourceTab);
    } else {
      setSelectTab('specialty');
    }

    if (preset?.specialtyId) {
      const spec = SPECIALTIES.find((s) => s.id === preset.specialtyId);
      if (spec) setSelectedService(spec.name[lang]);
    } else if (preset?.serviceName) {
      setSelectedService(preset.serviceName);
    } else if (preset?.practitionerId) {
      setSelectedService(SPECIALTIES[0].name[lang]);
    } else {
      setSelectedService(SPECIALTIES[0].name[lang]);
    }

    setSelectedPractitionerId(preset?.practitionerId ?? '');
    setSelectedTimeId(preset?.timeSlotId ?? TIME_SLOTS[1].id);
    setSelectedDayId(upcomingDays[0].id);
    setStep(preset?.step ?? 1);
  }, [isOpen, preset, lang, upcomingDays]);

  // Escape key close and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedDay =
    upcomingDays.find((d) => d.id === selectedDayId) ?? upcomingDays[0];
  const selectedTime =
    TIME_SLOTS.find((t) => t.id === selectedTimeId) ?? TIME_SLOTS[0];
  const selectedPractitioner = PRACTITIONERS.find(
    (p) => p.id === selectedPractitionerId
  );

  const scheduleSummary = `${selectedDay.dayLabel[lang]} (${selectedDay.dateLabel[lang]}) · ${selectedTime.label[lang]}`;

  const primaryWhatsAppUrl = buildWhatsAppBookingUrl({
    lang,
    service: selectedService,
    practitioner: selectedPractitioner ? selectedPractitioner.name[lang] : undefined,
    day: `${selectedDay.dayLabel[lang]} (${selectedDay.dateLabel[lang]})`,
    time: selectedTime.label[lang],
    patientName: patientName.trim() || undefined,
    insurance: insurancePlan || undefined,
  });

  const secondaryWhatsAppUrl = buildWhatsAppBookingUrl({
    lang,
    service: selectedService,
    practitioner: selectedPractitioner ? selectedPractitioner.name[lang] : undefined,
    day: `${selectedDay.dayLabel[lang]} (${selectedDay.dateLabel[lang]})`,
    time: selectedTime.label[lang],
    patientName: patientName.trim() || undefined,
    insurance: insurancePlan || undefined,
    useSecondary: true,
  });

  const handleCallbackSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = patientName.trim();
    const cleanedPhone = phoneNumber.trim();
    const digitsOnly = cleanedPhone.replace(/\D/g, '');

    if (cleanedName.length < 2 || digitsOnly.length < 7) {
      setFormError(UI_COPY.bookingModal.validationError[lang]);
      return;
    }

    setFormError('');
    const record: SavedCallbackRecord = {
      name: cleanedName,
      phone: cleanedPhone,
      service: selectedService,
      schedule: scheduleSummary,
      submittedAt: new Date().toLocaleTimeString(lang === 'ar' ? 'ar-AE' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      localStorage.setItem(CALLBACK_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }

    setLastSavedCallback(record);
    setSubmittedRecord(record);
  };

  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const stepsMeta = [
    { id: 1 as const, label: UI_COPY.bookingModal.step1[lang] },
    { id: 2 as const, label: UI_COPY.bookingModal.step2[lang] },
    { id: 3 as const, label: UI_COPY.bookingModal.step3[lang] },
  ];

  return (
    <div
      className="animate-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-sheet-enter flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl sm:rounded-[24px]">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#d5dddb] bg-[#0e4a51] px-5 py-4 text-white sm:px-6">
          <h2
            id="booking-modal-title"
            className="text-lg font-bold tracking-tight text-white"
          >
            {UI_COPY.bookingModal.title[lang]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.bookingModal.close[lang]}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Step Progress Strip */}
        {!submittedRecord && (
          <div className="grid grid-cols-3 border-b border-[#d5dddb] bg-[#eef7f6] px-5 py-2.5 sm:px-6">
            {stepsMeta.map((item) => {
              const isActive = step === item.id;
              const isComplete = step > item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStep(item.id)}
                  className={`flex items-center justify-center gap-1.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0e4a51]'
                      : isComplete
                        ? 'text-[#0b2a33]'
                        : 'text-[#8a9a9c] hover:text-[#5b6f73]'
                  }`}
                >
                  <span className="tabular-nums">0{item.id}.</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Scrollable Content */}
        <div
          key={submittedRecord ? 'confirmed' : `step-${step}`}
          className="animate-surface-enter pb-safe flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6"
        >
          {submittedRecord ? (
            /* Confirmation View */
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {UI_COPY.bookingModal.callbackSuccessTitle[lang]}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                {UI_COPY.bookingModal.callbackSuccessText[lang]}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-start text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                  <span className="text-slate-500">
                    {UI_COPY.bookingModal.summaryService[lang]}
                  </span>
                  <span className="font-semibold text-slate-900 text-end">
                    {submittedRecord.service}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200/70 py-2.5">
                  <span className="text-slate-500">
                    {UI_COPY.bookingModal.summarySchedule[lang]}
                  </span>
                  <span className="font-semibold text-slate-900 text-end tabular-nums">
                    {submittedRecord.schedule}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pt-2.5">
                  <span className="text-slate-500">{submittedRecord.name}</span>
                  <span className="font-semibold text-slate-900 tabular-nums" dir="ltr">
                    {submittedRecord.phone}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#c6f432] px-4 text-sm font-bold text-[#0b2a33] transition-colors hover:bg-[#d4f75f]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.bookingModal.whatsappBtn[lang]}</span>
                </a>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setStep(1);
                  }}
                  className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
                >
                  {UI_COPY.bookingModal.bookAnother[lang]}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  {UI_COPY.bookingModal.doneBtn[lang]}
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            /* Step 1: Service or Practitioner */
            <div>
              <p className="text-sm text-slate-600">
                {UI_COPY.bookingModal.step1Prompt[lang]}
              </p>

              <div className="mt-4 inline-flex w-full rounded-xl border border-slate-200 bg-slate-50 p-1">
                {(
                  [
                    { id: 'specialty', label: UI_COPY.bookingModal.tabBySpecialty[lang] },
                    { id: 'modality', label: UI_COPY.bookingModal.tabByModality[lang] },
                    {
                      id: 'practitioner',
                      label: UI_COPY.bookingModal.tabByPractitioner[lang],
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectTab(tab.id)}
                    className={`h-9 flex-1 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selectTab === tab.id
                        ? 'bg-white text-teal-800 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                {selectTab === 'specialty' &&
                  SPECIALTIES.map((specialty) => {
                    const isSelected = selectedService === specialty.name[lang];
                    return (
                      <button
                        key={specialty.id}
                        type="button"
                        onClick={() => {
                          setSelectedService(specialty.name[lang]);
                          setStep(2);
                        }}
                        className={`flex w-full items-center justify-between rounded-2xl border p-4 text-start transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0e4a51] bg-[#eef7f6]'
                            : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {specialty.name[lang]}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                            {specialty.conditions
                              .slice(0, 3)
                              .map((c) => c[lang])
                              .join(' · ')}
                          </p>
                        </div>
                        <ForwardArrow
                          className="h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}

                {selectTab === 'modality' && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {MODALITIES.map((modality) => {
                      const isSelected = selectedService === modality.name[lang];
                      return (
                        <button
                          key={modality.id}
                          type="button"
                          onClick={() => {
                            setSelectedService(modality.name[lang]);
                            setStep(2);
                          }}
                          className={`flex flex-col items-start rounded-2xl border p-3.5 text-start transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#0e4a51] bg-[#eef7f6]'
                              : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-[11px] font-medium text-teal-700">
                            {modality.categoryLabel[lang]}
                          </span>
                          <span className="mt-1 text-sm font-semibold text-slate-900">
                            {modality.name[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectTab === 'practitioner' &&
                  PRACTITIONERS.map((clinician) => {
                    const isSelected = selectedPractitionerId === clinician.id;
                    return (
                      <button
                        key={clinician.id}
                        type="button"
                        onClick={() => {
                          setSelectedPractitionerId(clinician.id);
                          setStep(2);
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-start transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0e4a51] bg-[#eef7f6]'
                            : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0e4a51] text-xs font-bold text-[#c6f432]">
                            {clinician.initials}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {clinician.name[lang]}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {clinician.focus[lang]}
                            </p>
                          </div>
                        </div>
                        <ForwardArrow
                          className="h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
              </div>

              {lastSavedCallback && (
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  {UI_COPY.bookingModal.recentCallbackNotice[lang]}{' '}
                  <span className="font-semibold text-slate-700">
                    {lastSavedCallback.service} ({lastSavedCallback.submittedAt})
                  </span>
                </p>
              )}
            </div>
          ) : step === 2 ? (
            /* Step 2: Day & Time Slot */
            <div>
              <p className="text-sm text-slate-600">
                {UI_COPY.bookingModal.step2Prompt[lang]}
              </p>

              <div className="mt-5">
                <span className="mb-2.5 block text-xs font-semibold text-slate-700">
                  {UI_COPY.bookingModal.selectDayLabel[lang]}
                </span>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {upcomingDays.map((day) => {
                    const isSelected = day.id === selectedDayId;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => setSelectedDayId(day.id)}
                        className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0e4a51] bg-[#0e4a51] text-white'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:bg-teal-50'
                        }`}
                      >
                        <span className="text-xs font-bold">{day.dayLabel[lang]}</span>
                        <span
                          className={`mt-0.5 text-[11px] tabular-nums ${
                            isSelected ? 'text-teal-100' : 'text-slate-500'
                          }`}
                        >
                          {day.dateLabel[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <span className="mb-2.5 block text-xs font-semibold text-slate-700">
                  {UI_COPY.bookingModal.selectSlotLabel[lang]}
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = slot.id === selectedTimeId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedTimeId(slot.id)}
                        className={`flex h-11 items-center justify-center rounded-xl border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0e4a51] bg-[#0e4a51] text-white'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:bg-teal-50'
                        }`}
                      >
                        {slot.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <BackArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.bookingModal.backBtn[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0e4a51] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0f5c63] cursor-pointer sm:flex-none"
                >
                  <span>{UI_COPY.bookingModal.continueBtn[lang]}</span>
                  <ForwardArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* Step 3: Confirm via WhatsApp or Callback */
            <div>
              <p className="text-sm text-slate-600">
                {UI_COPY.bookingModal.step3Prompt[lang]}
              </p>

              {/* Summary */}
              <div className="mt-4 rounded-2xl border border-[#bcd9d5] bg-[#eef7f6] p-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#bcd9d5]/70 pb-2">
                  <span className="text-[#5b6f73]">
                    {UI_COPY.bookingModal.summaryService[lang]}
                  </span>
                  <span className="font-bold text-[#0b2a33] text-end">
                    {selectedService}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#bcd9d5]/70 py-2">
                  <span className="text-[#5b6f73]">
                    {UI_COPY.bookingModal.summarySpecialist[lang]}
                  </span>
                  <span className="font-semibold text-[#0b2a33] text-end">
                    {selectedPractitioner
                      ? selectedPractitioner.name[lang]
                      : UI_COPY.bookingModal.anySpecialist[lang]}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pt-2">
                  <span className="text-[#5b6f73]">
                    {UI_COPY.bookingModal.summarySchedule[lang]}
                  </span>
                  <span className="font-semibold text-[#0b2a33] text-end tabular-nums">
                    {scheduleSummary}
                  </span>
                </div>
              </div>

              {/* Optional Name & Insurance for pre-filled WhatsApp / Callback */}
              <form onSubmit={handleCallbackSubmit} className="mt-5 space-y-3.5" noValidate>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-patient-name"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      {UI_COPY.bookingModal.patientNameLabel[lang]}
                    </label>
                    <input
                      id="booking-patient-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder={UI_COPY.bookingModal.patientNamePlaceholder[lang]}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-insurance"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      {UI_COPY.bookingModal.insuranceLabel[lang]}
                    </label>
                    <select
                      id="booking-insurance"
                      value={insurancePlan}
                      onChange={(e) => setInsurancePlan(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    >
                      <option value="">{UI_COPY.bookingModal.insuranceNone[lang]}</option>
                      {INSURANCE_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.name}>
                          {plan.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Primary One-Tap WhatsApp Confirmation */}
                <a
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c6f432] px-4 text-sm font-bold text-[#0b2a33] transition-colors hover:bg-[#d4f75f] whitespace-nowrap"
                >
                  <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.bookingModal.whatsappBtn[lang]}</span>
                </a>

                <div className="text-center">
                  <a
                    href={secondaryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#0e4a51] hover:underline underline-offset-4"
                  >
                    {UI_COPY.bookingModal.whatsappSecondaryBtn[lang]}
                  </a>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500">
                    {UI_COPY.bookingModal.orDivider[lang]}
                  </span>
                  <div className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                </div>

                {/* Phone Callback Input */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {UI_COPY.bookingModal.phoneLabel[lang]}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    dir="ltr"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder={UI_COPY.bookingModal.phonePlaceholder[lang]}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-rose-700">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    <BackArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.bookingModal.backBtn[lang]}</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.bookingModal.callbackBtn[lang]}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
