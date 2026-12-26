export interface GallerySlide {
  id: string;
  title: string;
  edition: string;
  imageUrl: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  credential: string;
  quote: string;
}

export interface RegistrationRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  year: string;
  submittedAt: string;
}

export const ASSETS = {
  hallOfArmorGantry: '/src/assets/images/hall_of_armor_gantry_1798277537302.jpg',
  hologramArmorBust: '/src/assets/images/hologram_armor_bust_1798277537616.jpg',
  starkWorkshopHero: '/src/assets/images/stark_arc_workshop_hero_1798275236208.jpg',
  starkFaceplate: '/src/assets/images/stark_faceplate_blueprint_1798275236973.jpg',
  keynoteAuditorium: '/src/assets/images/gallery_keynote_auditorium_1798273881451.jpg',
  studentWorkshop: '/src/assets/images/gallery_student_workshop_1798273882571.jpg',
  speakerPodiumStage: '/src/assets/images/speaker_podium_stage_1798273882145.jpg',
};

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-01',
    title: 'Wireframe Hologram',
    edition: 'CAD Schematic',
    imageUrl: ASSETS.hologramArmorBust,
    alt: 'Ice-white wireframe 3D hologram bust of armored helmet and glowing chest reactor',
  },
  {
    id: 'gal-02',
    title: 'Faceplate Prototype',
    edition: 'Mark III Study',
    imageUrl: ASSETS.starkFaceplate,
    alt: 'Brushed gold-titanium and dark crimson metallic visor mask prototype in hydraulic clamps',
  },
  {
    id: 'gal-03',
    title: 'Main Auditorium',
    edition: 'Inspiria Archive',
    imageUrl: ASSETS.keynoteAuditorium,
    alt: 'College engineering auditorium during an evening keynote session',
  },
  {
    id: 'gal-04',
    title: 'Student Workshop',
    edition: 'TPC-PCE Session',
    imageUrl: ASSETS.studentWorkshop,
    alt: 'Engineering students collaborating over laptops and blueprints',
  },
  {
    id: 'gal-05',
    title: 'Stage Setup',
    edition: 'PCE New Panvel',
    imageUrl: ASSETS.speakerPodiumStage,
    alt: 'Dark symposium stage with single matte podium lit by warm tungsten spotlight',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tst-01',
    name: 'Tanish Rajwar',
    credential: 'BE / IT',
    quote:
      'Inspiria bridged classroom theory with real industry clarity and helped me prepare for placements with confidence.',
  },
  {
    id: 'tst-02',
    name: 'Shravani Kumbhar',
    credential: 'BE / EXTC',
    quote:
      'Practical, engaging sessions with honest mentorship that made corporate expectations feel approachable.',
  },
  {
    id: 'tst-03',
    name: 'Yash Raikar',
    credential: 'BE / IT',
    quote:
      'Hearing real engineering insights directly from speakers helped me focus my final-year roadmap.',
  },
];

export const DEPARTMENTS = [
  'Information Technology',
  'Computer Engineering',
  'Electronics & Telecommunication',
  'Mechanical Engineering',
  'Electronics & Computer Science',
  'AI & Data Science',
  'Other',
];

export const ACADEMIC_YEARS = ['FE', 'SE', 'TE', 'BE'];

export const CAMPUS_CONTACT = {
  college: 'Pillai College of Engineering',
  location: 'New Panvel',
  organization: 'TPC-PCE',
  phones: ['022-27456100', '022-27482400'],
  email: 'studenttpc@mes.ac.in',
};
