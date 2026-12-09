export interface PatientStat {
  id: string;
  value: string;
  label: string;
}

export interface CoreService {
  id: 'diagnostics' | 'implants' | 'aesthetics';
  title: string;
  description: string;
  detailNote: string;
  treatmentOption: string;
}

export type TreatmentCategory = 'All' | 'Aesthetic' | 'Restorative' | 'Preventive';

export interface CuratedTreatment {
  id: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  duration: string;
  approach: string;
  summary: string;
  image?: string;
  imageAlt?: string;
}

export interface TechnologyPillar {
  number: string;
  title: string;
  description: string;
}

export const STUDIO_IMAGES = {
  heroWoman: '/src/assets/images/hero_smiling_woman_1796801503840.jpg',
  technologyRoom: '/src/assets/images/dental_technology_room_1796801504803.jpg',
  reception: '/src/assets/images/dentess_luxury_reception_1796801506413.jpg',
  clinicInterior: '/src/assets/images/clinic_studio_interior_1796801506911.jpg',
  smileLifestyle: '/src/assets/images/treatment_smile_lifestyle_1796801508504.jpg',
  ceramicCraft: '/src/assets/images/treatment_ceramic_craft_1796801508380.jpg',
} as const;

export const DEFAULT_PATIENT_STATS: PatientStat[] = [
  {
    id: 'experience',
    value: '12+',
    label: 'Years of Experience',
  },
  {
    id: 'patients',
    value: '3000+',
    label: 'Happy Patients',
  },
  {
    id: 'satisfaction',
    value: '98%',
    label: 'Patient Satisfaction',
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'diagnostics',
    title: 'Digital Diagnostics',
    description:
      'High-resolution 3D intraoral scanning and low-dose CBCT imaging for exact, impression-free treatment planning.',
    detailNote: 'Optical 3D mapping · CBCT analysis',
    treatmentOption: 'Digital Diagnostics & 3D Scan',
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description:
      'Biocompatible titanium and ceramic restorations guided digitally for natural comfort, stability, and longevity.',
    detailNote: 'Computer-guided · Biocompatible',
    treatmentOption: 'Dental Implants Consultation',
  },
  {
    id: 'aesthetics',
    title: 'Smile Aesthetics',
    description:
      'Ultra-thin hand-layered porcelain veneers, micro-bonding, and tailored whitening harmonized to your features.',
    detailNote: 'Porcelain craft · Facial harmony',
    treatmentOption: 'Smile Aesthetics & Veneers',
  },
];

export const CURATED_TREATMENTS: CuratedTreatment[] = [
  {
    id: 'porcelain-veneers',
    title: 'Bespoke Porcelain Veneers',
    category: 'Aesthetic',
    duration: '2–3 Visits',
    approach: 'Minimal-prep ceramic',
    summary:
      'Artisanal feldspathic and lithium disilicate veneers crafted with master ceramists for lifelike translucency and natural enamel texture.',
    image: STUDIO_IMAGES.ceramicCraft,
    imageAlt: 'Bespoke porcelain dental veneers arranged on honed travertine stone beside a brushed brass tray',
  },
  {
    id: 'smile-design',
    title: 'Comprehensive Smile Architecture',
    category: 'Aesthetic',
    duration: '60 Min Preview',
    approach: '3D facial proportions',
    summary:
      'Preview your restored smile in real time before any clinical step, balancing lip dynamics, tooth shade, and symmetry.',
    image: STUDIO_IMAGES.smileLifestyle,
    imageAlt: 'Woman with a radiant natural smile seated in warm daylight inside a limestone studio',
  },
  {
    id: 'guided-implants',
    title: 'Guided Ceramic & Titanium Implants',
    category: 'Restorative',
    duration: 'Custom Phased',
    approach: 'Sub-millimeter navigation',
    summary:
      'Restoring single or full-arch teeth through digitally planned surgical guides that minimize recovery time and preserve bone.',
  },
  {
    id: 'biomimetic-restoration',
    title: 'Biomimetic Ceramic Restorations',
    category: 'Restorative',
    duration: 'Single Visit',
    approach: 'Enamel-preserving',
    summary:
      'Metal-free inlays, onlays, and crowns bonded seamlessly to reinforce natural tooth structure without dark margins.',
  },
  {
    id: 'clear-alignment',
    title: 'Discreet Clear Aligner Therapy',
    category: 'Aesthetic',
    duration: '4–12 Months',
    approach: 'Digital movement map',
    summary:
      'Predictable orthodontic refinement designed around busy schedules, monitored with gentle monthly studio check-ins.',
  },
  {
    id: 'preventive-spa',
    title: 'Airflow Preventive Hygiene Ritual',
    category: 'Preventive',
    duration: '50 Min Session',
    approach: 'Warm Swiss Airflow',
    summary:
      'Gentle biofilm and stain removal using warmed erythritol micro-mist, ultrasonic precision, and mineral enamel polishing.',
  },
];

export const TECHNOLOGY_PILLARS: TechnologyPillar[] = [
  {
    number: '01.',
    title: '3D Optical Intraoral Scanning',
    description:
      'Captures micron-level digital impressions in seconds without putty trays, enabling immediate chairside review.',
  },
  {
    number: '02.',
    title: 'Low-Dose Cone Beam Imaging',
    description:
      'Three-dimensional bone and nerve visualization for calm, predictable implant and root diagnostics.',
  },
  {
    number: '03.',
    title: 'Digital Smile Simulation',
    description:
      'Test-drive proportions and ceramic shades collaboratively before a single tooth is touched.',
  },
];

export const APPOINTMENT_BENEFITS: { title: string; detail: string }[] = [
  {
    title: 'Professional Consultation',
    detail: 'One-on-one diagnostic and aesthetic assessment with a senior DENTESS clinician.',
  },
  {
    title: 'Personalized Treatment Planning',
    detail: 'A clear, unhurried roadmap outlining timeline, material options, and transparent fees.',
  },
  {
    title: 'Answers to Your Questions',
    detail: 'Dedicated time to discuss comfort measures, longevity, and care tailored to your goals.',
  },
];
