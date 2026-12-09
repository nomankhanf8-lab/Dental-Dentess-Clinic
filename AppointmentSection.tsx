import { ArrowRight, Check } from 'lucide-react';
import { APPOINTMENT_BENEFITS, STUDIO_IMAGES } from '../data/studioData';
import { FallbackImage } from './FallbackImage';

interface AppointmentSectionProps {
  onBookVisit: () => void;
}

export function AppointmentSection({ onBookVisit }: AppointmentSectionProps) {
  return (
    <section
      id="book"
      aria-label="Appointment Consultation"
      className="bg-[#101010] border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-white/10 items-stretch">
          {/* Left Deep Teal Luxury Consultation Panel */}
          <div className="lg:col-span-5 bg-[#063C3B] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D8C6AC] mb-5">
                Your Consultation
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-white leading-[1.1]">
                Take the first step towards your new smile.
              </h2>

              <ul className="mt-9 space-y-6">
                {APPOINTMENT_BENEFITS.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 w-6 h-6 rounded-full border border-[#D8C6AC]/50 flex items-center justify-center shrink-0 text-[#D8C6AC]"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-medium text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#F5F0E7]/75 leading-relaxed">
                        {benefit.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-8 border-t border-white/15">
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#101010] px-8 py-4 text-sm font-medium hover:bg-[#F5F0E7] transition-colors duration-150 whitespace-nowrap min-h-[48px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C6AC]"
              >
                <span>Book Your Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Cinematic Reception Photography */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[580px] bg-[#141414]">
            <FallbackImage
              src={STUDIO_IMAGES.reception}
              alt="Luxury DENTESS dental clinic reception lounge with dark marble desk, fluted walnut paneling, and backlit DENTESS signage"
              fallbackLabel="DENTESS Reception"
              darkSurface
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
