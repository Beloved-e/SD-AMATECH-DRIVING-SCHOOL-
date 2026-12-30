export const SCHOOL_INFO = {
  name: 'S.D. AMATECH DRIVING SCHOOL',
  shortName: 'S.D. AMATECH',
  accreditation: 'A Federal Government Approved Driving School',
  address: 'Jesus Plaza, by Deeper Life Junction, Rumuagholu, Port Harcourt, Rivers State, Nigeria',
  shortAddress: 'Jesus Plaza, Deeper Life Junction, Rumuagholu',
  cityState: 'Port Harcourt, Rivers State',
  openingDays: 'Monday to Friday',
  openingHours: '9:00 AM to 5:00 PM',
  email: 'sdamatechandco@gmail.com',
  phones: [
    {display: '0802 578 9274', raw: '08025789274', intl: '2348025789274'},
    {display: '0806 835 0942', raw: '08068350942', intl: '2348068350942'},
  ],
  priceListTitle: 'Amatech New Price List — April 2026',
  registrationFee: 4000,
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Jesus+Plaza+Deeper+Life+Junction+Rumuagholu+Port+Harcourt+Rivers+State+Nigeria',
  assets: {
    carVideoOptimized: '/assets/car-showcase.mp4',
    carVideo: '/assets/aistudio/VID_20261106_074353_369a5b30.mp4',
    carPoster: '/assets/car-branding.jpg',
    priceSheetPhoto: '/assets/aistudio/IMG-20261227-WA0056_d760858f.jpg',
  },
} as const;

export const OFFICIAL_SERVICES = [
  {
    number: '01',
    title: 'We Train Drivers',
    description: 'Practical manual car lessons from 1 to 5 weeks (5 to 25 learning days).',
    targetId: 'four-weeks',
  },
  {
    number: '02',
    title: "Facilitating of Driver's Licence",
    description: 'Guidance and FRSC certificate registration for students and external candidates.',
    targetId: 'licence-services',
  },
  {
    number: '03',
    title: "Renewal of Driver's Licence",
    description: 'Straightforward assistance to renew expired or expiring Nigerian driver’s licences.',
    targetId: 'licence-renewal',
  },
  {
    number: '04',
    title: 'Renewal of Vehicle Particulars',
    description: 'Help processing and renewing essential roadworthiness and vehicle documentation.',
    targetId: 'vehicle-particulars',
  },
  {
    number: '05',
    title: 'Home Services Coaching',
    description: 'Two weeks of private doorstep driving lessons using your car or the school car.',
    targetId: 'home-school-car',
  },
  {
    number: '06',
    title: 'Corporate Seminar for Organizations',
    description: 'Two-hour road safety and defensive driving workshops for staff and fleet teams.',
    targetId: 'corporate-seminar',
  },
] as const;

export type PriceCategory = 'all' | 'training' | 'documents' | 'special';

export interface PriceItem {
  id: string;
  sn: number;
  label: string;
  carType: string;
  durationLabel: string;
  price: number;
  category: Exclude<PriceCategory, 'all'>;
  selectableAsBase?: boolean;
  selectableAsAddon?: boolean;
  summary: string;
}

export const PRICE_LIST: PriceItem[] = [
  {
    id: 'one-week',
    sn: 1,
    label: 'One Week (5 Days)',
    carType: 'Manual Car',
    durationLabel: '5 learning days',
    price: 20000,
    category: 'training',
    selectableAsBase: true,
    summary: 'Focused refresher on clutch control, gear changes, reversing, and city confidence.',
  },
  {
    id: 'two-weeks',
    sn: 2,
    label: 'Two Weeks (10 Days)',
    carType: 'Manual Car',
    durationLabel: '10 learning days',
    price: 35000,
    category: 'training',
    selectableAsBase: true,
    summary: 'Balanced beginner track covering vehicle handling, junctions, roundabouts, and parking.',
  },
  {
    id: 'three-weeks',
    sn: 3,
    label: 'Three Weeks (15 Days)',
    carType: 'Manual Car',
    durationLabel: '15 learning days',
    price: 45000,
    category: 'training',
    selectableAsBase: true,
    summary: 'Extended practical driving with hill starts, highway merging, and defensive road reading.',
  },
  {
    id: 'four-weeks',
    sn: 4,
    label: 'Four Weeks (20 Days)',
    carType: 'Manual Car',
    durationLabel: '20 learning days',
    price: 55000,
    category: 'training',
    selectableAsBase: true,
    summary: 'Most complete month-long foundation for first-time drivers seeking steady daily practice.',
  },
  {
    id: 'five-weeks',
    sn: 5,
    label: 'Five Weeks (25 Days)',
    carType: 'Manual Car',
    durationLabel: '25 learning days',
    price: 65000,
    category: 'training',
    selectableAsBase: true,
    summary: 'Unrushed full immersion across Rumuagholu routes, heavy traffic, night awareness, and parking.',
  },
  {
    id: 'training-manual',
    sn: 6,
    label: 'Training Manual',
    carType: 'Course Material',
    durationLabel: 'One-time',
    price: 6000,
    category: 'documents',
    selectableAsAddon: true,
    summary: 'Printed handbook covering road signs, highway code rules, and practical manoeuvres.',
  },
  {
    id: 'l-emblem',
    sn: 7,
    label: 'L Emblem (A Pair)',
    carType: 'Safety Accessory',
    durationLabel: 'Front & rear pair',
    price: 2000,
    category: 'documents',
    selectableAsAddon: true,
    summary: 'Required learner signage for front and rear windscreens during active road practice.',
  },
  {
    id: 'learners-permit',
    sn: 8,
    label: "Learner's Permit",
    carType: 'Official Permit',
    durationLabel: 'Document processing',
    price: 8000,
    category: 'documents',
    selectableAsAddon: true,
    summary: 'Authorisation permit enabling supervised driving on public roads while training.',
  },
  {
    id: 'school-certificate',
    sn: 9,
    label: 'My School Certificate',
    carType: 'Academy Certificate',
    durationLabel: 'Issued on completion',
    price: 2000,
    category: 'documents',
    selectableAsAddon: true,
    summary: 'Official S.D. Amatech Driving School completion certificate upon finishing your course.',
  },
  {
    id: 'frsc-student',
    sn: 10,
    label: 'FRSC Certificate Registration for Licence (My Student)',
    carType: 'FRSC Certification',
    durationLabel: 'Enrolled students',
    price: 8000,
    category: 'documents',
    selectableAsAddon: true,
    summary: 'FRSC certificate registration processing for driver’s licence candidates trained at S.D. Amatech.',
  },
  {
    id: 'frsc-external',
    sn: 11,
    label: 'FRSC Certificate Registration for Licence (External Candidate)',
    carType: 'FRSC Certification',
    durationLabel: 'External candidates',
    price: 10000,
    category: 'documents',
    selectableAsAddon: true,
    summary: 'FRSC certificate registration assistance for qualified drivers applying outside our training track.',
  },
  {
    id: 'home-own-car',
    sn: 12,
    label: 'Home Service for Two Weeks (With Your Car)',
    carType: 'Personal Vehicle',
    durationLabel: '2 weeks (10 days)',
    price: 50000,
    category: 'special',
    selectableAsBase: true,
    summary: 'Instructor comes to your location for two weeks of private lessons in your own vehicle.',
  },
  {
    id: 'home-school-car',
    sn: 13,
    label: 'Home Service for Two Weeks (With School Car)',
    carType: 'School Car',
    durationLabel: '2 weeks (10 days)',
    price: 60000,
    category: 'special',
    selectableAsBase: true,
    summary: 'Doorstep coaching for two weeks delivered using our branded manual training vehicle.',
  },
  {
    id: 'corporate-seminar',
    sn: 14,
    label: 'Seminar on Driving for Corporate Organization',
    carType: 'Group Workshop',
    durationLabel: 'Two hours',
    price: 400000,
    category: 'special',
    selectableAsBase: true,
    summary: 'Two-hour road safety, defensive driving, and compliance seminar tailored for company teams.',
  },
];

export const ENROLLMENT_STEPS = [
  {
    step: '01',
    title: 'Register and pick your schedule',
    description:
      'Complete registration (₦4,000) online or at Jesus Plaza, by Deeper Life Junction, Rumuagholu, and choose 1 to 5 weeks or two-week home service.',
  },
  {
    step: '02',
    title: 'Build practical road confidence',
    description:
      'Train day by day in a manual car with patient instruction covering controls, junctions, reversing, parking, and Port Harcourt traffic awareness.',
  },
  {
    step: '03',
    title: 'Certify and move toward licensing',
    description:
      'Collect your school certificate and complete your Learner’s Permit or FRSC certificate registration for licence processing.',
  },
];

export const formatNaira = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}.00`;

export const formatNairaCompact = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}`;
