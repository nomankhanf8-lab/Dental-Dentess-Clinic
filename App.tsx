import { useEffect, useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesStrip } from './components/ServicesStrip';
import { TechnologySection } from './components/TechnologySection';
import { TreatmentsAndClinicSection } from './components/TreatmentsAndClinicSection';
import { DEFAULT_PATIENT_STATS, PatientStat } from './data/studioData';

const STATS_STORAGE_KEY = 'dentess_demo_stats_v1';

export default function App() {
  const [stats, setStats] = useState<PatientStat[]>(() => {
    try {
      const saved = window.localStorage.getItem(STATS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 3) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors and fall back to defaults
    }
    return DEFAULT_PATIENT_STATS;
  });

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('Comprehensive Smile Consultation');

  useEffect(() => {
    try {
      window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage write errors
    }
  }, [stats]);

  const openBooking = (treatment?: string) => {
    if (treatment) {
      setSelectedTreatment(treatment);
    } else {
      setSelectedTreatment('Comprehensive Smile Consultation');
    }
    setIsBookingOpen(true);
  };

  const handleResetStats = () => {
    setStats(DEFAULT_PATIENT_STATS);
    try {
      window.localStorage.removeItem(STATS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white flex flex-col">
      <Navbar onBookClick={openBooking} />

      <main className="flex-1">
        <HeroSection
          stats={stats}
          onUpdateStats={setStats}
          onResetStats={handleResetStats}
          onBookClick={openBooking}
        />

        <ServicesStrip onSelectService={(option) => openBooking(option)} />

        <TreatmentsAndClinicSection
          onSelectTreatment={(title) => openBooking(title)}
        />

        <TechnologySection />

        <AppointmentSection onBookVisit={() => openBooking()} />
      </main>

      <Footer onBookClick={() => openBooking()} />

      <BookingModal
        isOpen={isBookingOpen}
        initialTreatment={selectedTreatment}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
