import { STUDIO_IMAGES, TECHNOLOGY_PILLARS } from '../data/studioData';
import { FallbackImage } from './FallbackImage';

export function TechnologySection() {
  return (
    <section
      id="technology"
      className="bg-[#101010] text-white py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D8C6AC] mb-4">
                Modern Equipment
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white leading-[1.08]">
                Technology you can trust.
              </h2>
              <p className="mt-5 text-base text-[#A6A6A6] leading-relaxed max-w-md">
                Modern equipment and thoughtful treatment planning help us deliver a more considered dental experience.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              {TECHNOLOGY_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-lg text-[#D8C6AC] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-8 text-sm text-[#A6A6A6] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Photographic Treatment Room Column */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-[24px] overflow-hidden bg-[#161616] border border-white/10 min-h-[340px] lg:min-h-[540px]">
              <FallbackImage
                src={STUDIO_IMAGES.technologyRoom}
                alt="Premium modern DENTESS dental treatment suite with matte obsidian dental chair and 3D digital scanner"
                fallbackLabel="DENTESS Clinical Suite"
                darkSurface
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
