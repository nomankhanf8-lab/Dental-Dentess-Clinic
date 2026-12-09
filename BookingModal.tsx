import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import { CORE_SERVICES, CURATED_TREATMENTS } from '../data/studioData';

interface BookingModalProps {
  isOpen: boolean;
  initialTreatment: string;
  onClose: () => void;
}

const TIME_WINDOWS = ['Morning (08:30 – 12:00)', 'Midday (12:00 – 15:00)', 'Afternoon (15:00 – 18:30)'];

const ALL_TREATMENT_OPTIONS = Array.from(
  new Set([
    'Comprehensive Smile Consultation',
    ...CORE_SERVICES.map((s) => s.treatmentOption),
    ...CURATED_TREATMENTS.map((t) => t.title),
  ])
);

export function BookingModal({ isOpen, initialTreatment, onClose }: BookingModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(initialTreatment || ALL_TREATMENT_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
  }, [initialTreatment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const minDate = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    if (!preferredDate) {
      setErrorMsg('Please choose a preferred consultation date.');
      return;
    }

    const refCode = `DNT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setNotes('');
    setErrorMsg('');
    onClose();
  };

  const handleDownloadInvite = () => {
    const cleanDate = preferredDate.replace(/-/g, '');
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//DENTESS Dental Studio//Consultation//EN',
      'BEGIN:VEVENT',
      `SUMMARY:DENTESS Consultation — ${treatment}`,
      `DTSTART;VALUE=DATE:${cleanDate}`,
      `DESCRIPTION:Requested consultation (${timeWindow}). Reference: ${submittedRef}.`,
      'LOCATION:DENTESS Dental Studio, 742 Madison Sanctuary, Suite 4B, New York',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dentess-consultation-${cleanDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-xl bg-[#F5F0E7] text-[#063C3B] rounded-[26px] border border-[#063C3B]/15 p-6 sm:p-9 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#063C3B]/15 flex items-center justify-center text-[#063C3B] hover:bg-[#063C3B] hover:text-[#F5F0E7] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submittedRef ? (
          <div className="py-4 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#063C3B]/80">
              <CheckCircle2 className="w-4 h-4 text-[#063C3B]" aria-hidden="true" />
              <span>Request Received</span>
            </div>

            <h2
              id="booking-modal-title"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#063C3B]"
            >
              We look forward to welcoming you, {fullName.split(' ')[0]}.
            </h2>

            <p className="text-sm sm:text-base text-[#354E4D] leading-relaxed">
              Our patient concierge will confirm your exact suite time by email and phone within two studio hours.
            </p>

            <div className="bg-[#FAF7F2] border border-[#063C3B]/12 rounded-2xl p-5 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#354E4D]">Reference</span>
                <span className="font-medium text-[#063C3B] tabular-nums">{submittedRef}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#354E4D]">Consultation Focus</span>
                <span className="font-medium text-[#063C3B] text-right">{treatment}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#354E4D]">Preferred Date</span>
                <span className="font-medium text-[#063C3B] tabular-nums">{preferredDate}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#354E4D]">Time Window</span>
                <span className="font-medium text-[#063C3B]">{timeWindow}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadInvite}
                className="inline-flex items-center gap-2 rounded-full border border-[#063C3B]/25 text-[#063C3B] px-5 py-3 text-sm font-medium hover:bg-[#063C3B]/5 transition-colors min-h-[44px] cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Add Reminder (.ics)</span>
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center justify-center rounded-full bg-[#063C3B] text-[#F5F0E7] px-7 py-3 text-sm font-medium hover:bg-[#084D4C] transition-colors min-h-[44px] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#063C3B]/75 mb-2">
              Private Appointment Request
            </p>
            <h2
              id="booking-modal-title"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#063C3B]"
            >
              Book a Consultation
            </h2>
            <p className="mt-2 text-sm text-[#354E4D]">
              Share your preferred focus and timing. Our studio concierge will confirm your private suite.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#7A271A]/30 bg-[#7A271A]/10 px-4 py-3 text-xs sm:text-sm text-[#7A271A]"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-3 text-sm text-[#063C3B] placeholder:text-[#063C3B]/40 focus:outline-none focus:border-[#063C3B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-3 text-sm text-[#063C3B] placeholder:text-[#063C3B]/40 focus:outline-none focus:border-[#063C3B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0148"
                    className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-3 text-sm text-[#063C3B] placeholder:text-[#063C3B]/40 focus:outline-none focus:border-[#063C3B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-treatment"
                  className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                >
                  Area of Interest
                </label>
                <select
                  id="booking-treatment"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-3 text-sm text-[#063C3B] focus:outline-none focus:border-[#063C3B]"
                >
                  {ALL_TREATMENT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-3 text-sm text-[#063C3B] focus:outline-none focus:border-[#063C3B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                  >
                    Preferred Window
                  </label>
                  <select
                    id="booking-time"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-3 text-sm text-[#063C3B] focus:outline-none focus:border-[#063C3B]"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs uppercase tracking-[0.12em] text-[#063C3B]/80 mb-1.5"
                >
                  Notes or Questions (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any goals, sensitivity preferences, or scheduling notes..."
                  className="w-full rounded-xl bg-[#FAF7F2] border border-[#063C3B]/20 px-4 py-2.5 text-sm text-[#063C3B] placeholder:text-[#063C3B]/40 focus:outline-none focus:border-[#063C3B]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded-full px-5 py-3 text-sm text-[#063C3B]/80 hover:text-[#063C3B] transition-colors min-h-[44px] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#063C3B] text-[#F5F0E7] px-7 py-3 text-sm font-medium hover:bg-[#084D4C] transition-colors min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B]"
                >
                  Confirm Request
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
