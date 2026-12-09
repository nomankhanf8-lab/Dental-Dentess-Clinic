import { ArrowUpRight } from 'lucide-react';
import { CORE_SERVICES, CoreService } from '../data/studioData';

interface ServicesStripProps {
  onSelectService: (treatmentOption: string) => void;
}

function ServiceLineIcon({ id }: { id: CoreService['id'] }) {
  if (id === 'diagnostics') {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        aria-hidden="true"
        className="text-[#D8C6AC]"
      >
        <path
          d="M4 9V6C4 4.89543 4.89543 4 6 4H9M21 4H24C25.1046 4 26 4.89543 26 6V9M26 21V24C26 25.1046 25.1046 26 24 26H21M9 26H6C4.89543 26 4 25.1046 4 24V21"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="15" cy="15" r="5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M15 8V10M15 20V22M8 15H10M20 15H22" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'implants') {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        aria-hidden="true"
        className="text-[#D8C6AC]"
      >
        <path
          d="M10.5 5.5C10.5 4.4 11.7 3.5 13 4C14.3 4.5 15.7 4.5 17 4C18.3 3.5 19.5 4.4 19.5 5.5C19.5 8 18.8 11.5 17.8 13.5H12.2C11.2 11.5 10.5 8 10.5 5.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 16.5H17.5M12.8 19.5H17.2M13.3 22.5H16.7M14.2 25.5H15.8"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
      className="text-[#D8C6AC]"
    >
      <path
        d="M15 4.5C10.4 4.5 7.5 7.4 7.5 11.5C7.5 14.4 8.7 16.6 9.6 20.5C10.2 23.3 11.1 26 12.6 26C13.8 26 14.2 22.8 15 22.8C15.8 22.8 16.2 26 17.4 26C18.9 26 19.8 23.3 20.4 20.5C21.3 16.6 22.5 14.4 22.5 11.5C22.5 7.4 19.6 4.5 15 4.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 10.2C12.6 11 13.8 11.3 15 11.3C16.2 11.3 17.4 11 18.5 10.2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ServicesStrip({ onSelectService }: ServicesStripProps) {
  return (
    <section
      aria-label="Core Dental Services"
      className="bg-[#101010] text-white py-16 sm:py-20 border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D8C6AC] mb-3">
              Signature Specialties
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              Precision across every discipline.
            </h2>
          </div>
          <p className="text-sm text-[#A6A6A6] max-w-sm">
            Three foundational pillars combining diagnostic clarity, restorative longevity, and natural aesthetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-[#161616] border border-white/10 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#D8C6AC]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <ServiceLineIcon id={service.id} />
                  <span className="text-xs text-[#A6A6A6]">{service.detailNote}</span>
                </div>

                <div className="my-6 h-px bg-white/10 group-hover:bg-[#D8C6AC]/30 transition-colors" />

                <h3 className="font-serif text-2xl sm:text-[28px] font-normal text-white tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => onSelectService(service.treatmentOption)}
                  className="inline-flex items-center gap-2 text-sm text-[#F5F0E7] hover:text-[#D8C6AC] transition-colors cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C6AC] rounded-sm"
                >
                  <span>Request consultation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
