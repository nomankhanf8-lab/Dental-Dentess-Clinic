import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CURATED_TREATMENTS,
  STUDIO_IMAGES,
  TreatmentCategory,
} from '../data/studioData';
import { FallbackImage } from './FallbackImage';

interface TreatmentsAndClinicSectionProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

const CATEGORIES: TreatmentCategory[] = ['All', 'Aesthetic', 'Restorative', 'Preventive'];

export function TreatmentsAndClinicSection({
  onSelectTreatment,
}: TreatmentsAndClinicSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('All');

  const visibleTreatments =
    activeCategory === 'All'
      ? CURATED_TREATMENTS
      : CURATED_TREATMENTS.filter((item) => item.category === activeCategory);

  const featuredPhotographic = visibleTreatments.filter((t) => Boolean(t.image));
  const editorialCards = visibleTreatments.filter((t) => !t.image);

  return (
    <section
      id="treatments"
      className="bg-[#F5F0E7] text-[#063C3B] py-20 sm:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header & Interactive Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#063C3B]/15">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#063C3B]/75 mb-4">
              Curated Treatments
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#063C3B] leading-[1.08]">
              Restorative craft, tailored to natural harmony.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter treatments by specialty"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE2D4] rounded-full self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B] ${
                    isSelected
                      ? 'bg-[#063C3B] text-[#F5F0E7]'
                      : 'text-[#063C3B]/80 hover:text-[#063C3B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photographic Feature Cards (Reference 1 Warm Cream Editorial Language) */}
        {featuredPhotographic.length > 0 && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPhotographic.map((treatment) => (
              <article
                key={treatment.id}
                className="group bg-[#FAF7F2] border border-[#063C3B]/12 rounded-[26px] p-4 sm:p-5 flex flex-col justify-between transition-colors duration-200 hover:border-[#063C3B]/35"
              >
                <div>
                  <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-[#EDE6D9]">
                    <FallbackImage
                      src={treatment.image!}
                      alt={treatment.imageAlt || treatment.title}
                      fallbackLabel={treatment.title}
                      darkSurface={false}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="px-2 pt-6 pb-2">
                    <div className="flex items-center gap-2 text-xs text-[#063C3B]/70">
                      <span>{treatment.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{treatment.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{treatment.approach}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-normal text-[#063C3B]">
                      {treatment.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#354E4D] leading-relaxed">
                      {treatment.summary}
                    </p>
                  </div>
                </div>

                <div className="px-2 pt-5 pb-2 mt-4 border-t border-[#063C3B]/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#063C3B] hover:opacity-75 transition-opacity cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B] rounded-sm"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Secondary Cream Treatment Cards */}
        {editorialCards.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {editorialCards.map((treatment) => (
              <article
                key={treatment.id}
                className="bg-[#FAF7F2] border border-[#063C3B]/12 rounded-[22px] p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#063C3B]/35"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#063C3B]/70">
                    <span>{treatment.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{treatment.duration}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-normal text-[#063C3B] leading-snug">
                    {treatment.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#354E4D] leading-relaxed">
                    {treatment.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#063C3B]/10">
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#063C3B] hover:opacity-75 transition-opacity cursor-pointer min-h-[40px]"
                  >
                    <span>Inquire about treatment</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Luxury Dental Studio Sanctuary Showcase (Reference 1 Interior Architecture) */}
        <div
          id="clinic"
          className="mt-20 sm:mt-28 pt-16 sm:pt-20 border-t border-[#063C3B]/15 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] rounded-[28px] overflow-hidden bg-[#EDE6D9] border border-[#063C3B]/10">
              <FallbackImage
                src={STUDIO_IMAGES.clinicInterior}
                alt="DENTESS Dental Studio lounge featuring curved limestone walls and deep teal velvet seating"
                fallbackLabel="DENTESS Studio Sanctuary"
                darkSurface={false}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#063C3B]/75">
              The Studio Sanctuary
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#063C3B] leading-[1.1]">
              Designed like a calm residence, never a waiting room.
            </h2>
            <p className="text-base text-[#354E4D] leading-relaxed">
              Every detail at DENTESS — from acoustic travertine walls and natural daylight to private treatment suites — is conceived to replace clinical tension with quiet ease.
            </p>

            <div className="pt-4 border-t border-[#063C3B]/15 grid grid-cols-2 gap-6">
              <div>
                <p className="font-serif text-2xl text-[#063C3B]">Private Suites</p>
                <p className="mt-1 text-xs sm:text-sm text-[#354E4D]">
                  Sound-insulated rooms reserved exclusively for one guest at a time.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#063C3B]">Unhurried Pace</p>
                <p className="mt-1 text-xs sm:text-sm text-[#354E4D]">
                  Generous appointment windows with zero overlapping schedules.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectTreatment('Private Studio Tour & Consultation')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#063C3B] text-[#F5F0E7] px-7 py-3.5 text-sm font-medium hover:bg-[#084D4C] transition-colors duration-150 whitespace-nowrap min-h-[46px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B]"
              >
                <span>Arrange a Private Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
