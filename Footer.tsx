import { Instagram, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  onBookClick: () => void;
}

export function Footer({ onBookClick }: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-[#101010] text-white border-t border-white/10 pt-16 pb-12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="inline-block font-serif text-2xl font-medium tracking-[0.18em] text-white"
            >
              DENTESS
            </a>
            <p className="text-sm text-[#A6A6A6] leading-relaxed max-w-xs">
              Aesthetic, implant, and restorative dentistry practiced in quiet architectural calm.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="mailto:concierge@dentess.studio"
                aria-label="Email DENTESS Dental Studio"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#A6A6A6] hover:text-white hover:border-[#D8C6AC] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="DENTESS on Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onBookClick();
                }}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#A6A6A6] hover:text-white hover:border-[#D8C6AC] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="DENTESS on LinkedIn"
                onClick={(e) => {
                  e.preventDefault();
                  onBookClick();
                }}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#A6A6A6] hover:text-white hover:border-[#D8C6AC] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Studio Location & Hours */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8C6AC]">
              Studio Address
            </p>
            <p className="text-[#F5F0E7] leading-relaxed">
              742 Madison Sanctuary, Suite 4B
              <br />
              New York, NY 10065
            </p>
            <p className="text-[#A6A6A6] pt-1">
              Mon – Fri: 08:30 – 18:30
              <br />
              Saturday: 09:00 – 14:00
            </p>
          </div>

          {/* Direct Concierge Contact */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8C6AC]">
              Concierge
            </p>
            <p>
              <a
                href="tel:+12125550194"
                className="text-[#F5F0E7] hover:text-[#D8C6AC] transition-colors tabular-nums"
              >
                +1 (212) 555-0194
              </a>
            </p>
            <p>
              <a
                href="mailto:concierge@dentess.studio"
                className="text-[#A6A6A6] hover:text-white transition-colors"
              >
                concierge@dentess.studio
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3 text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8C6AC]">
              Explore
            </p>
            <ul className="space-y-2.5 text-[#A6A6A6]">
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Treatments
                </a>
              </li>
              <li>
                <a href="#clinic" className="hover:text-white transition-colors">
                  Our Clinic
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-white transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A6A6A6]">
          <p>© {new Date().getFullYear()} DENTESS Dental Studio. All rights reserved.</p>
          <p>
            Demo practice metrics are illustrative placeholders and may be edited prior to publication.
          </p>
        </div>
      </div>
    </footer>
  );
}
