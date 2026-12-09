import { useState } from 'react';
import { ArrowRight, Check, Pencil, RotateCcw } from 'lucide-react';
import { DEFAULT_PATIENT_STATS, PatientStat, STUDIO_IMAGES } from '../data/studioData';
import { FallbackImage } from './FallbackImage';

interface HeroSectionProps {
  stats: PatientStat[];
  onUpdateStats: (next: PatientStat[]) => void;
  onResetStats: () => void;
  onBookClick: (preselectedTreatment?: string) => void;
}

export function HeroSection({
  stats,
  onUpdateStats,
  onResetStats,
  onBookClick,
}: HeroSectionProps) {
  const [isEditingStats, setIsEditingStats] = useState(false);
  const [draftStats, setDraftStats] = useState<PatientStat[]>(stats);

  const handleStartEdit = () => {
    setDraftStats(stats);
    setIsEditingStats(true);
  };

  const handleSaveStats = () => {
    const sanitized = draftStats.map((item, idx) => ({
      ...item,
      value: item.value.trim() || DEFAULT_PATIENT_STATS[idx].value,
      label: item.label.trim() || DEFAULT_PATIENT_STATS[idx].label,
    }));
    onUpdateStats(sanitized);
    setIsEditingStats(false);
  };

  const handleReset = () => {
    onResetStats();
    setDraftStats(DEFAULT_PATIENT_STATS);
    setIsEditingStats(false);
  };

  return (
    <section id="top" className="bg-[#101010] text-white overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 lg:pt-16 pb-10">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-12 z-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D8C6AC] mb-6">
              DENTESS Dental Studio
            </p>

            <h1 className="font-serif font-normal text-white text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[1.03] tracking-[-0.015em] max-w-xl">
              Your smile,
              <br />
              in a league
              <br />
              <span className="italic text-[#F5F0E7]">of its own.</span>
            </h1>

            <p className="mt-7 text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-md font-normal">
              Advanced dentistry, thoughtful care, and modern technology — designed around you.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#101010] px-7 py-3.5 text-sm font-medium hover:bg-[#F5F0E7] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C6AC]"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#clinic"
                className="inline-flex items-center justify-center rounded-full border border-white/25 text-white px-7 py-3.5 text-sm font-medium hover:border-[#D8C6AC] hover:text-[#F5F0E7] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C6AC]"
              >
                Explore Our Clinic
              </a>
            </div>
          </div>

          {/* Right Photographic Portrait Column */}
          <div className="lg:col-span-6 relative flex items-end justify-end">
            <div className="relative w-full max-w-[560px] mx-auto lg:ml-auto lg:mr-0 aspect-[3/4] max-h-[600px] lg:h-full rounded-[24px] overflow-hidden bg-[#141414]">
              <FallbackImage
                src={STUDIO_IMAGES.heroWoman}
                alt="Close-up portrait of a smiling woman with natural luminous teeth against a charcoal backdrop"
                fallbackLabel="DENTESS Aesthetics"
                darkSurface
                className="w-full h-full object-cover object-top"
              />
              {/* Measured edge scrims blending portrait seamlessly into #101010 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#101010]/85 to-transparent hidden lg:block"
              />
            </div>
          </div>
        </div>

        {/* Patient Statistics Strip Below Hero */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <p className="text-xs text-[#A6A6A6]">
              Practice Overview ·{' '}
              <span className="text-[#D8C6AC]">
                Demo figures (illustrative placeholders — editable before publishing)
              </span>
            </p>

            {!isEditingStats ? (
              <button
                type="button"
                onClick={handleStartEdit}
                className="inline-flex items-center gap-1.5 text-xs text-[#A6A6A6] hover:text-white border border-white/15 hover:border-white/30 rounded-full px-3.5 py-1.5 transition-colors min-h-[34px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C6AC]"
              >
                <Pencil className="w-3 h-3" aria-hidden="true" />
                <span>Edit Demo Figures</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-[#A6A6A6] hover:text-white border border-white/15 rounded-full px-3 py-1.5 transition-colors min-h-[34px] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveStats}
                  className="inline-flex items-center gap-1.5 text-xs font-medium bg-white text-[#101010] hover:bg-[#F5F0E7] rounded-full px-3.5 py-1.5 transition-colors min-h-[34px] cursor-pointer"
                >
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>Save Figures</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            {(isEditingStats ? draftStats : stats).map((stat, idx) => (
              <div
                key={stat.id}
                className="sm:border-r sm:last:border-r-0 sm:border-white/10 sm:pr-8"
              >
                {isEditingStats ? (
                  <div className="space-y-2 bg-[#161616] border border-white/15 rounded-xl p-4">
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#A6A6A6]">
                      Figure
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const next = [...draftStats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setDraftStats(next);
                        }}
                        className="mt-1 w-full bg-[#101010] border border-white/20 rounded-lg px-3 py-2 text-lg font-serif text-white tabular-nums focus:outline-none focus:border-[#D8C6AC]"
                      />
                    </label>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#A6A6A6]">
                      Description
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const next = [...draftStats];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setDraftStats(next);
                        }}
                        className="mt-1 w-full bg-[#101010] border border-white/20 rounded-lg px-3 py-2 text-sm text-[#F5F0E7] focus:outline-none focus:border-[#D8C6AC]"
                      />
                    </label>
                  </div>
                ) : (
                  <div>
                    <p className="font-serif text-4xl sm:text-5xl font-normal text-white tabular-nums tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-[#A6A6A6] tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
