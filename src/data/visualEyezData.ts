export type PageRoute =
  | '/'
  | '/about'
  | '/doctors'
  | '/awards'
  | '/academiccontributions'
  | '/treatments'
  | '/treatments/amblyopia'
  | '/treatments/strabismus'
  | '/treatments/myopia-management'
  | '/treatments/neuro-rehab'
  | '/treatments/low-vision'
  | '/treatments/convergence-insufficiency'
  | '/treatments/scleral-lenses'
  | '/treatments/sports-vision'
  | '/symptoms'
  | '/evaluation'
  | '/clinical-outcomes'
  | '/vision-therapy-cost'
  | '/telehealth'
  | '/symptom-check'
  | '/vision-playground'
  | '/understand-your-vision'
  | '/quality-of-life-survey'
  | '/neuro-vision-screening'
  | '/brain-injury-stroke-vision-questionnaire'
  | '/autism-vision-questionnaire'
  | '/myopia-vision-simulator'
  | '/eye-power-explainer'
  | '/faq'
  | '/testimonials'
  | '/gallery'
  | '/blogs'
  | '/locations'
  | '/contact'
  | '/appointment'
  | '/privacy'
  | '/terms'
  | '/medicaldisclaimer'
  | `/blog/${string}`;

export const WHATSAPP_NUMBER = '918409984505';
export const PRIMARY_PHONE = '+91 8409984505';
export const NOIDA_PHONE = '+91 120 4730505';
export const LAJPAT_PHONE = '+91 92052 40505';
export const OFFICIAL_EMAIL = 'info@visualeyezindia.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface TreatmentProgram {
  id: string;
  slug: PageRoute;
  index: string;
  category: 'vision-therapy' | 'neuro-rehab' | 'low-vision' | 'myopia-lenses';
  categoryLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  quickAnswer: string;
  summary: string;
  audience: string;
  duration: string;
  image?: string;
  imageAlt?: string;
  symptoms: string[];
  protocols: string[];
  comparisonConventional: string;
  comparisonVisualEyez: string;
  outcomeHighlight: string;
  stats: { label: string; value: string }[];
  relatedSlugs: PageRoute[];
  featuredSpan?: 'wide' | 'standard';
}

export interface ClinicLocation {
  id: string;
  city: string;
  shortCity: string;
  regionLabel: string;
  name: string;
  address: string;
  landmark: string;
  phone: string;
  secondaryPhone?: string;
  hours: string;
  rating: string;
  reviewCount: string;
  specialties: string[];
  mapQuery: string;
  mapEmbedUrl: string;
}

export interface EvaluationStage {
  stage: string;
  title: string;
  duration: string;
  summary: string;
  clinicalChecks: string[];
  patientDeliverable: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  location: string;
  program: string;
  category: 'vision-therapy' | 'neuro-rehab' | 'low-vision' | 'myopia-lenses';
  rating: string;
  before: string;
  outcome: string;
  quote: string;
}

export interface TriageScenario {
  id: string;
  tabLabel: string;
  headline: string;
  summary: string;
  assessedChecks: string[];
  recommendedRoute: PageRoute;
  recommendedLabel: string;
  secondaryRoute: PageRoute;
  secondaryLabel: string;
  whatsappPrompt: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  caption: string;
  accent: 'blue' | 'magenta' | 'orange' | 'green';
}

export const IMAGES = {
  heroIris: '/src/assets/images/visualeyez/hero_iris.jpg',
  playgroundHero: '/src/assets/images/visualeyez/playground_hero.jpg',
  cardBlurScenic: '/src/assets/images/visualeyez/card_blur_scenic.jpg',
  cardIshihara: '/src/assets/images/visualeyez/card_ishihara.jpg',
  cardIllusion: '/src/assets/images/visualeyez/card_illusion.jpg',
  cardFocusShift: '/src/assets/images/visualeyez/card_focus_shift.jpg',
  lazyEye: '/src/assets/images/visualeyez/card_lazy_eye_therapy.jpg',
  squintConvergence: '/src/assets/images/visualeyez/card_squint_convergence.jpg',
  convergenceReading: '/src/assets/images/visualeyez/card_convergence_reading.jpg',
  sportsVision: '/src/assets/images/visualeyez/card_sports_vision.jpg',
  hero: '/src/assets/images/visualeyez/card_12.png',
  founder: '/src/assets/images/visualeyez/dr_rajeev.png',
  neuro: '/src/assets/images/visualeyez/card_32.png',
  binocular: '/src/assets/images/visualeyez/card_22.png',
  pediatric: '/src/assets/images/visualeyez/card_42.png',
  sports: '/src/assets/images/visualeyez/sports_banner.png',
  myopiaConference: '/src/assets/images/visualeyez/gallery_6.jpg',
  wcoHonor: '/src/assets/images/visualeyez/gallery_68.png',
  panelTalk: '/src/assets/images/visualeyez/gallery_52.jpg',
  logoDarkBg: '/src/assets/images/visualeyez/logo_full.png',
  logoLightBg: '/src/assets/images/visualeyez/logo_vez_full.png',
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: IMAGES.hero,
    alt: 'Dr. Rajeev Prasad conducting a pediatric functional vision examination at Visual Eyez India',
    eyebrow: 'Pediatric & Developmental Optometry',
    caption: '60–90 Minute Functional & Neuro-Visual Evaluations Across 4 Centres',
    accent: 'blue',
  },
  {
    id: 'slide-2',
    image: IMAGES.lazyEye,
    alt: 'Child undergoing VR dichoptic amblyopia and lazy eye vision therapy at Visual Eyez India',
    eyebrow: 'Dichoptic VR & Amblyopia Care',
    caption: 'Non-Surgical Lazy Eye & Binocular Training for Children and Adults',
    accent: 'magenta',
  },
  {
    id: 'slide-3',
    image: IMAGES.binocular,
    alt: 'Patient undergoing binocular synoptophore assessment at Visual Eyez India',
    eyebrow: 'Binocular & Neuro-Optometric Rehab',
    caption: 'Synoptophore, Yoked Prisms & Post-Stroke Visual Midline Integration',
    accent: 'orange',
  },
  {
    id: 'slide-4',
    image: IMAGES.pediatric,
    alt: 'Visual Eyez specialist evaluating low vision optical aids with a young patient',
    eyebrow: 'LVPEI-Trained Low Vision Care',
    caption: 'Custom Telescopic Glasses, Magnifiers & Pediatric Myopia Control',
    accent: 'green',
  },
];

export const CLINICAL_PROOF_METRICS = [
  {
    value: '25+',
    label: 'Years Clinical Leadership',
    detail: 'Practicing optometry since 1998 across India',
    accentColor: 'text-ve-blue-dark',
  },
  {
    value: '5.0 ★',
    label: 'Google Patient Rating',
    detail: 'Verified reviews across Lajpat Nagar & Noida',
    accentColor: 'text-ve-orange',
  },
  {
    value: '4 + Online',
    label: 'Specialised Centres',
    detail: 'Noida, New Delhi, Jamshedpur, Patna & Telehealth',
    accentColor: 'text-ve-green',
  },
  {
    value: 'LVPEI',
    label: 'Fellowship-Trained Care',
    detail: 'L.V. Prasad Eye Institute Low Vision Fellow',
    accentColor: 'text-ve-magenta',
  },
];

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: 'reading-school',
    tabLabel: 'Child struggles with reading or school',
    headline: 'Your child may see 6/6 on a wall chart yet struggle on every page.',
    summary:
      'Skipping lines, losing their place, slow homework speed, or avoiding reading often stems from oculomotor tracking or convergence deficits—not laziness.',
    assessedChecks: [
      'Saccadic & smooth pursuit eye-tracking speed (NSUCO / King-Devick)',
      'Near Point of Convergence (NPC) & eye-teaming stamina',
      'Accommodative flexibility between board and notebook',
      'Visual-perceptual processing and reading endurance',
    ],
    recommendedRoute: '/symptom-check',
    recommendedLabel: 'Take 2-Min Child Symptom Check',
    secondaryRoute: '/treatments/convergence-insufficiency',
    secondaryLabel: 'Explore Reading & Convergence Care',
    whatsappPrompt:
      'Hello Visual Eyez India, my child struggles with reading/school focus despite having glasses or 6/6 vision. I would like to book a functional vision evaluation.',
  },
  {
    id: 'lazy-eye-squint',
    tabLabel: 'Lazy eye (Amblyopia) or squint',
    headline: 'Non-surgical binocular rehabilitation for children, teens, and adults.',
    summary:
      'Modern dichoptic VR, synoptophore fusion, and prism protocols retrain both eyes to work together—helping even when patching alone fell short or squint recurred.',
    assessedChecks: [
      'Suppression depth & Worth 4-Dot binocular fusion',
      'Randot stereoacuity (3D depth perception)',
      'Fixation stability & angle of eye turn at near and distance',
      'Suitability for dichoptic therapy, prisms, or combination care',
    ],
    recommendedRoute: '/treatments/amblyopia',
    recommendedLabel: 'Explore Amblyopia & Interactive Tools',
    secondaryRoute: '/treatments/strabismus',
    secondaryLabel: 'View Squint (Strabismus) Program',
    whatsappPrompt:
      'Hello Visual Eyez India, I am looking for non-surgical treatment options for lazy eye (amblyopia) or squint.',
  },
  {
    id: 'myopia-power',
    tabLabel: 'Spectacle power keeps increasing',
    headline: 'Slow childhood minus-power progression before high myopia develops.',
    summary:
      'Rather than only updating stronger minus lenses every 6 months, we combine corneal topography, Ortho-K night lenses, and myopia-control optics to stabilize eye growth.',
    assessedChecks: [
      'Corneal topography mapping & progression velocity check',
      'Binocular near-focus lag & accommodative stress profile',
      'Orthokeratology (Ortho-K) overnight lens suitability',
      'Myopia-control spectacle & outdoor visual hygiene plan',
    ],
    recommendedRoute: '/treatments/myopia-management',
    recommendedLabel: 'Explore Myopia Hub & Risk Meter',
    secondaryRoute: '/myopia-vision-simulator',
    secondaryLabel: 'Try Myopia Vision Simulator',
    whatsappPrompt:
      'Hello Visual Eyez India, my child’s minus spectacle power keeps increasing and I want to know about Myopia Management / Ortho-K.',
  },
  {
    id: 'autism-adhd',
    tabLabel: 'Autism, ADHD or developmental delay',
    headline: 'Gentle, adaptable functional vision care for neurodivergent learners.',
    summary:
      'Dr. Rajeev Prasad brings 5+ years of Special Olympics International Asia Pacific health leadership and specialized training from Japan and the USA for special populations.',
    assessedChecks: [
      'Non-verbal & sensory-friendly binocular alignment screening',
      'Visual-spatial awareness, gaze stability & peripheral processing',
      'Yoked prism trials for posture, attention & visual comfort',
      'Parent-paced home & in-clinic visual integration tasks',
    ],
    recommendedRoute: '/autism-vision-questionnaire',
    recommendedLabel: 'Take Autism & Developmental Survey',
    secondaryRoute: '/evaluation',
    secondaryLabel: 'See Our 4-Stage Evaluation',
    whatsappPrompt:
      'Hello Visual Eyez India, I would like a sensory-friendly functional vision evaluation for my child (Autism / ADHD / developmental support).',
  },
  {
    id: 'neuro-stroke-tbi',
    tabLabel: 'After stroke, concussion or brain injury',
    headline: 'Neuro-optometric rehabilitation for dizziness, double vision & field loss.',
    summary:
      'Up to 70% of brain injury and stroke survivors experience visual midline shift, diplopia, or light sensitivity that routine eye exams miss.',
    assessedChecks: [
      'Visual midline shift & spatial posture balance testing',
      'Hemianopia / visual field scanning assessment',
      'Binocular diplopia & yoked prism trial',
      'Syntonics phototherapy & visual-vestibular integration',
    ],
    recommendedRoute: '/brain-injury-stroke-vision-questionnaire',
    recommendedLabel: 'Take Brain Injury & Stroke Survey',
    secondaryRoute: '/treatments/neuro-rehab',
    secondaryLabel: 'Explore Neuro-Optometric Rehab',
    whatsappPrompt:
      'Hello Visual Eyez India, we need neuro-optometric rehabilitation following a stroke / concussion / head injury.',
  },
  {
    id: 'adult-screen-strain',
    tabLabel: 'Adult screen strain or headaches',
    headline: 'Relief for burning eyes, brow headaches, and afternoon blur on laptops.',
    summary:
      'When ergonomic breaks and blue-light filters do not stop headaches or fleeting double vision, convergence insufficiency or accommodative spasm is often the cause.',
    assessedChecks: [
      'Near Point of Convergence & positive fusional vergence reserves',
      'Accommodative spasm & near-to-far focusing facility',
      'Custom prescription verification via Eye Power Explainer',
      'Targeted office-friendly therapy & task-specific lenses',
    ],
    recommendedRoute: '/eye-power-explainer',
    recommendedLabel: 'Check Prescription in Eye Power Explainer',
    secondaryRoute: '/quality-of-life-survey',
    secondaryLabel: 'Take Quality of Life Survey',
    whatsappPrompt:
      'Hello Visual Eyez India, I experience severe screen strain, headaches, or eye fatigue at work and want a binocular evaluation.',
  },
  {
    id: 'low-vision-outstation',
    tabLabel: 'Low vision or living outside NCR / Bihar / Jharkhand',
    headline: 'LVPEI-fellowship Low Vision care plus Pan-India Telehealth guidance.',
    summary:
      'If you were told "nothing more can be done" for macular, retinal, or optic nerve conditions—or live outside Noida, New Delhi, Jamshedpur, or Patna—start with an assessment or telehealth review.',
    assessedChecks: [
      'Magnification calculation & bioptic/telescopic distance trial',
      'Spectral glare-control filters & contrast enhancement',
      'Custom scleral lenses for keratoconus & distorted corneas',
      'Telehealth screening & structured home therapy coordination',
    ],
    recommendedRoute: '/treatments/low-vision',
    recommendedLabel: 'Explore Low Vision Care',
    secondaryRoute: '/telehealth',
    secondaryLabel: 'View Pan-India Telehealth Care',
    whatsappPrompt:
      'Hello Visual Eyez India, I am inquiring about Low Vision Rehabilitation / Telehealth consultation from outside your clinic cities.',
  },
];

export const TREATMENT_PROGRAMS: TreatmentProgram[] = [
  {
    id: 'amblyopia-vision-therapy',
    slug: '/treatments/amblyopia',
    index: '01',
    category: 'vision-therapy',
    categoryLabel: 'Vision Therapy & Amblyopia',
    title: 'Vision Therapy & Lazy Eye (Amblyopia) Rehabilitation',
    shortTitle: 'Lazy Eye (Amblyopia)',
    subtitle: 'Non-surgical binocular & dichoptic training for children and adults',
    quickAnswer:
      'Amblyopia is a brain-eye wiring gap—not just a weak eye. Visual Eyez India combines VR dichoptic therapy, synoptophore fusion, and customized optics to activate binocular vision in both children and adults without relying on passive patching alone.',
    summary:
      'Individualized, clinically supervised vision therapy programs designed to strengthen eye-brain coordination, depth perception, and binocular fusion—moving beyond passive patching alone for both pediatric and adult amblyopia.',
    audience: 'Children, teens & adults with amblyopia or tracking difficulties',
    duration: '12–24 weeks structured sessions',
    image: IMAGES.lazyEye,
    imageAlt: 'Child undergoing dichoptic VR vision therapy for lazy eye (amblyopia) at Visual Eyez India',
    symptoms: [
      'One eye turning inward or outward when tired',
      'Reduced depth perception or clumsiness with stairs and ball sports',
      'Skipping lines, losing place, or fatigue while reading',
      'Persistent blurred vision in one eye despite updated glasses',
    ],
    protocols: [
      'Dichoptic VR & binocular anti-suppression fusion training',
      'Saccadic and smooth pursuit eye-tracking calibration',
      'Accommodative flexibility and near-far focusing drills',
      'Guided in-clinic therapy paired with structured home exercises',
    ],
    comparisonConventional:
      'Often relies solely on hours of monocular eye-patching and tells teenagers or adults it is "too late" to improve.',
    comparisonVisualEyez:
      'Trains both eyes simultaneously using dichoptic contrast balancing, prisms, and neuroplasticity protocols across all ages.',
    outcomeHighlight:
      'Measurable gains in visual acuity, stereoacuity (3D depth), and reading fluency without surgery.',
    stats: [
      { label: 'Program Window', value: '12–24 Weeks' },
      { label: 'Age Groups', value: 'Children to Adults' },
      { label: 'Approach', value: 'Dichoptic + In-Clinic' },
    ],
    relatedSlugs: ['/treatments/strabismus', '/treatments/convergence-insufficiency', '/symptom-check'],
    featuredSpan: 'wide',
  },
  {
    id: 'neuro-optometric-rehab',
    slug: '/treatments/neuro-rehab',
    index: '02',
    category: 'neuro-rehab',
    categoryLabel: 'Neuro-Optometric Rehabilitation',
    title: 'Post-Stroke, Concussion & Brain Injury Vision Rehab',
    shortTitle: 'Neuro-Optometric Rehab',
    subtitle: 'Restoring visual processing, balance, and spatial stability',
    quickAnswer:
      'After stroke, concussion, or traumatic brain injury, eye-brain pathways can fall out of sync—causing dizziness, double vision, or field loss even with healthy eyes. Targeted yoked prisms, syntonics, and neuro-visual therapy restore daily spatial stability.',
    summary:
      'Specialized neuro-optometric care for patients experiencing visual field loss, double vision, dizziness, or light sensitivity after stroke, traumatic brain injury (TBI), concussion, or neurological events.',
    audience: 'Stroke survivors, post-concussion & neuro-trauma patients',
    duration: '8–20 weeks neuro-visual protocol',
    image: IMAGES.binocular,
    imageAlt: 'Patient undergoing binocular synoptophore and neuro-optometric evaluation at Visual Eyez India',
    symptoms: [
      'Double vision (diplopia) or unstable visual horizon',
      'Dizziness, motion sickness, or crowded-space disorientation',
      'Visual midline shift affecting posture and walking balance',
      'Extreme light sensitivity and screen intolerance after head injury',
    ],
    protocols: [
      'Yoked prism lenses for visual midline shift & spatial balance',
      'Visual-vestibular integration & oculomotor rehabilitation',
      'Syntonics phototherapy (therapeutic light wavelengths)',
      'Visual scanning training for hemianopia & field deficits',
    ],
    comparisonConventional:
      'Routine ophthalmology checks confirm a healthy retina and dismiss dizziness or visual overwhelm as non-ocular.',
    comparisonVisualEyez:
      'Maps visual midline shifts, oculomotor breaks, and field scanning deficits to rebuild brain-body spatial orientation.',
    outcomeHighlight:
      'Restores everyday confidence in walking, reading, and visual comfort after neurological trauma.',
    stats: [
      { label: 'Evaluation Slot', value: '60–90 Min' },
      { label: 'Core Modalities', value: 'Prisms & Syntonics' },
      { label: 'Focus', value: 'Balance & Diplopia' },
    ],
    relatedSlugs: ['/brain-injury-stroke-vision-questionnaire', '/neuro-vision-screening', '/treatments/convergence-insufficiency'],
    featuredSpan: 'standard',
  },
  {
    id: 'low-vision-rehabilitation',
    slug: '/treatments/low-vision',
    index: '03',
    category: 'low-vision',
    categoryLabel: 'Low Vision Rehabilitation',
    title: 'Low Vision Care & Custom Assistive Optics',
    shortTitle: 'Low Vision Care',
    subtitle: 'Maximizing functional sight for macular, retinal & genetic conditions',
    quickAnswer:
      'Led by L.V. Prasad Eye Institute Low Vision Fellow Dr. Rajeev Prasad, Visual Eyez fits precision bioptic telescopes, high-powered microscopic reading spectacles, spectral glare filters, and electronic magnifiers so patients regain independence.',
    summary:
      'Led by LVPEI Low Vision Fellow Dr. Rajeev Prasad, Visual Eyez designs practical optical and electronic solutions for individuals told "nothing more can be done" due to macular degeneration, diabetic retinopathy, Stargardt disease, retinitis pigmentosa, or albinism.',
    audience: 'Patients with chronic retinal, optic nerve, or congenital vision loss',
    duration: '60–90 min assessment + custom device fitting',
    image: IMAGES.pediatric,
    imageAlt: 'Visual Eyez India specialist conducting pediatric and low vision functional assessment with trial lenses',
    symptoms: [
      'Difficulty reading print, medication labels, or mobile screens',
      'Glare sensitivity outdoors and slow light-to-dark adaptation',
      'Central blind spots or narrowed peripheral tunnel vision',
      'Loss of independence in classroom, office, or daily household tasks',
    ],
    protocols: [
      'Bioptic & telescopic distance glasses for board/TV viewing',
      'High-powered microscopic spectacles & illuminated stand magnifiers',
      'Spectral glare-control tints & electronic video magnifiers',
      'Eccentric viewing training & daily living ergonomics',
    ],
    comparisonConventional:
      'Standard eye clinics stop once medical/surgical treatment stabilizes the retina and say "stronger glasses will not help."',
    comparisonVisualEyez:
      'Calculates exact magnification ratios, trials custom telescopic/microscopic optics in-clinic, and trains eccentric viewing.',
    outcomeHighlight:
      'Restores independent reading, classroom participation, and workplace productivity.',
    stats: [
      { label: 'Leadership', value: 'FLVPEI (2002)' },
      { label: 'Trial Library', value: 'Telescopes & Filters' },
      { label: 'Assessment', value: '60–90 Min' },
    ],
    relatedSlugs: ['/treatments/scleral-lenses', '/about', '/contact'],
    featuredSpan: 'standard',
  },
  {
    id: 'myopia-management-orthok',
    slug: '/treatments/myopia-management',
    index: '04',
    category: 'myopia-lenses',
    categoryLabel: 'Pediatric Myopia & Ortho-K',
    title: 'Myopia Management & Orthokeratology (Night Lenses)',
    shortTitle: 'Myopia & Ortho-K',
    subtitle: 'Slowing progressive eye power increase in growing children',
    quickAnswer:
      'Standard minus glasses clarify today’s board, but do not slow eyeball elongation. Visual Eyez combines corneal topography, overnight Orthokeratology (Ortho-K) lenses, and dual-focus myopia-control optics to curb rising prescriptions.',
    summary:
      'Evidence-based myopia control combining corneal topography, axial-growth monitoring, specialized myopia-control spectacles, and FDA-cleared overnight Orthokeratology (Ortho-K) lenses for glasses-free daytime clarity.',
    audience: 'Children and teenagers with rapidly increasing minus power',
    duration: 'Ongoing pediatric monitoring every 3–6 months',
    image: IMAGES.hero,
    imageAlt: 'Dr. Rajeev Prasad examining a young patient at Visual Eyez India clinic',
    symptoms: [
      'Prescription increasing by -0.50D or more every year',
      'Squinting at classroom whiteboards or distant signs',
      'High screen exposure and limited outdoor daylight hours',
      'Active young athletes wanting freedom from daytime spectacles',
    ],
    protocols: [
      'Precision corneal topography mapping & myopia progression profiling',
      'Overnight Orthokeratology (Ortho-K) gentle corneal reshaping lenses',
      'Dual-focus myopia control spectacles & specialized soft lenses',
      'Visual hygiene, near-work ergonomics & outdoor light coaching',
    ],
    comparisonConventional:
      'Reacts every 6–12 months by prescribing thicker single-vision minus glasses as eye length keeps growing.',
    comparisonVisualEyez:
      'Targets peripheral defocus and axial elongation using Ortho-K night lenses and specialized optical designs.',
    outcomeHighlight:
      'Clinically proven to slow childhood myopia progression and reduce lifetime retinal risk.',
    stats: [
      { label: 'Ortho-K Wear', value: 'Overnight Only' },
      { label: 'Daytime Result', value: 'Glasses-Free' },
      { label: 'Review Cycle', value: 'Every 3–6 Months' },
    ],
    relatedSlugs: ['/myopia-vision-simulator', '/eye-power-explainer', '/treatments/scleral-lenses'],
    featuredSpan: 'wide',
  },
  {
    id: 'scleral-specialty-lenses',
    slug: '/treatments/scleral-lenses',
    index: '05',
    category: 'myopia-lenses',
    categoryLabel: 'Specialty Contact Lenses',
    title: 'Custom Scleral Lenses for Keratoconus & Irregular Corneas',
    shortTitle: 'Scleral & Specialty Lenses',
    subtitle: 'Vaulted breathable lenses engineered for distorted optics and dry eye',
    quickAnswer:
      'Custom large-diameter scleral lenses arch smoothly over keratoconus cones, corneal grafts, or post-LASIK irregularities while holding a soothing saline cushion—delivering crisp, stable sight where soft lenses and glasses blur.',
    summary:
      'Precision-fitted large-diameter scleral and RGP lenses that vault gently over irregular corneas—delivering crisp, stable vision and all-day hydration where standard glasses and soft lenses fail.',
    audience: 'Patients with keratoconus, post-graft corneas, or severe dry eye',
    duration: 'Topography fitting + customized lens trial',
    image: IMAGES.myopiaConference,
    imageAlt: 'Dr. Rajeev Prasad with international myopia and specialty lens leadership in New Delhi',
    symptoms: [
      'Ghosting, halos, and glare around lights at night',
      'Frequent glasses changes that never give sharp 6/6 vision',
      'Uncomfortable or decentered rigid contact lenses',
      'Severe ocular surface dryness or post-LASIK corneal irregularity',
    ],
    protocols: [
      'Anterior segment corneal topography & vault clearance mapping',
      'Diagnostic scleral trial fitting with preservative-free saline reservoir',
      'Insertion, removal & lens care coaching for effortless daily wear',
    ],
    comparisonConventional:
      'Standard soft lenses drape over an irregular cone, leaving ghosting, halos, and lens discomfort.',
    comparisonVisualEyez:
      'Custom-vaulted scleral optics create a smooth optical front surface cushioned by sterile saline all day.',
    outcomeHighlight:
      'Crisp, glare-free optical clarity and cushioned comfort for complex corneas.',
    stats: [
      { label: 'Fitting Tech', value: 'Corneal Topography' },
      { label: 'Comfort Layer', value: 'Saline Reservoir' },
      { label: 'Conditions', value: 'Keratoconus / Dry Eye' },
    ],
    relatedSlugs: ['/treatments/myopia-management', '/treatments/low-vision', '/eye-power-explainer'],
  },
  {
    id: 'strabismus-sports-syntonics',
    slug: '/treatments/strabismus',
    index: '06',
    category: 'vision-therapy',
    categoryLabel: 'Squint, Convergence & Sports Vision',
    title: 'Squint (Strabismus), Convergence Insufficiency & Sports Vision',
    shortTitle: 'Squint & Convergence',
    subtitle: 'Non-surgical alignment, digital strain relief & athletic reaction training',
    quickAnswer:
      'Intermittent squint and convergence insufficiency occur when eye-teaming control breaks down under near or visual stress. Targeted vergence therapy, synoptophore fusion, and syntonics strengthen binocular alignment without surgery.',
    summary:
      'Targeted binocular vision therapy for convergence insufficiency, intermittent squint, double vision, learning-related visual processing delays, and competitive athletic hand-eye reaction speed.',
    audience: 'Students, IT professionals, squint patients & competitive athletes',
    duration: '10–20 weeks customized training',
    image: IMAGES.squintConvergence,
    imageAlt: 'Optometrist conducting a binocular squint and convergence alignment assessment with a prism bar',
    symptoms: [
      'Frontal headaches and burning eyes after 30 minutes of reading or laptops',
      'Words appearing to swim, blur, or double at near distance',
      'Avoidance of homework or slow reading comprehension in bright children',
      'Inconsistent visual timing in cricket, badminton, or tennis',
    ],
    protocols: [
      'Worth 4-Dot, prism vergence & near-point of convergence training',
      'Accommodative rock & saccadic fixation speed enhancement',
      'Syntonics optometric phototherapy for autonomic visual balance',
      'Dynamic sports vision tracking & peripheral awareness drills',
    ],
    comparisonConventional:
      'Often treats strabismus strictly cosmetically with muscle surgery, which can leave binocular fusion untrained.',
    comparisonVisualEyez:
      'Rebuilds sensory and motor eye-teaming (convergence & divergence) so alignment holds comfortably in daily life.',
    outcomeHighlight:
      'Eliminates reading headaches, strengthens eye teaming, and sharpens visual reaction time.',
    stats: [
      { label: 'CITT Benchmark', value: 'Evidence-Backed' },
      { label: 'Program', value: '10–20 Weeks' },
      { label: 'Formats', value: 'In-Clinic + Home' },
    ],
    relatedSlugs: ['/treatments/convergence-insufficiency', '/treatments/amblyopia', '/treatments/sports-vision'],
  },
];

export const EXTRA_TREATMENT_HUBS: Record<string, TreatmentProgram> = {
  '/treatments/convergence-insufficiency': {
    id: 'convergence-insufficiency',
    slug: '/treatments/convergence-insufficiency',
    index: '07',
    category: 'vision-therapy',
    categoryLabel: 'Reading & Digital Eye Strain',
    title: 'Convergence Insufficiency & Reading Fatigue Care',
    shortTitle: 'Convergence Insufficiency',
    subtitle: 'Evidence-based office & home therapy for near-focus headaches and skipping lines',
    quickAnswer:
      'Convergence Insufficiency (CI) is a highly treatable eye-teaming condition where the eyes drift outward during reading or laptop work. Unlike pencil push-ups alone, structured in-clinic vergence therapy has strong clinical trial backing (CITT).',
    summary:
      'Children and working professionals with 6/6 distance vision often suffer from Convergence Insufficiency—causing words to blur, double, or swim after 15–30 minutes of near focus.',
    audience: 'School-age readers, college students & software professionals',
    duration: '12–16 weeks structured vergence program',
    image: IMAGES.convergenceReading,
    imageAlt: 'Focused student reading comfortably after convergence insufficiency vision therapy',
    symptoms: [
      'Words appear to move, overlap, or double while reading',
      'Re-reading the same line or using a finger to keep place',
      'Temple headaches and heavy eyelids during laptop sessions',
      'Rapid fatigue when shifting between board and notebook',
    ],
    protocols: [
      'Near Point of Convergence (NPC) & step-vergence calibration',
      'Prism-assisted positive fusional vergence training',
      'Accommodative facility (+/-2.00D lens rock) stabilization',
      'Structured 15-minute daily home reinforcement drills',
    ],
    comparisonConventional:
      'Commonly misdiagnosed as migraine, ADHD, or dismissed with "your 6/6 vision is normal—try blue-cut glasses."',
    comparisonVisualEyez:
      'Directly measures NPC break/recovery and vergence reserves, then builds lasting eye-teaming stamina.',
    outcomeHighlight: 'Sustained, headache-free reading and digital screen comfort.',
    stats: [
      { label: 'CITT Protocol', value: 'Gold Standard' },
      { label: 'Duration', value: '12–16 Weeks' },
      { label: 'Target', value: 'Near Eye Teaming' },
    ],
    relatedSlugs: ['/symptom-check', '/treatments/amblyopia', '/treatments/strabismus'],
  },
  '/treatments/sports-vision': {
    id: 'sports-vision',
    slug: '/treatments/sports-vision',
    index: '08',
    category: 'vision-therapy',
    categoryLabel: 'Athletic Visual Performance',
    title: 'Sports Vision Training & Dynamic Visual Reaction',
    shortTitle: 'Sports Vision',
    subtitle: 'Sharpening depth judgement, peripheral tracking, and hand-eye speed',
    quickAnswer:
      'Athletic performance relies on dynamic visual acuity, fast gaze shifts, and split-second depth judgment—skills beyond static 6/6 charts. Visual Eyez trains eye-hand timing, peripheral awareness, and Ortho-K glasses-free play.',
    summary:
      'Designed for competitive and junior athletes in cricket, badminton, tennis, shooting, and football to elevate visual reaction speed, dynamic tracking, and glare-free contrast.',
    audience: 'Junior & competitive athletes across racquet, ball & target sports',
    duration: '8–12 weeks performance cycles',
    image: IMAGES.sportsVision,
    imageAlt: 'Athlete tracking a fast shuttlecock mid-air for Sports Vision training',
    symptoms: [
      'Misjudging fast-approaching ball trajectory or bounce timing',
      'Inconsistent focus under stadium floodlights or harsh sun',
      'Glasses slipping or fogging during high-speed match play',
      'Late peripheral recognition of teammates or opponents',
    ],
    protocols: [
      'Dynamic visual acuity & high-speed saccadic target drills',
      'Stereo depth perception & eye-hand coordination timing',
      'Overnight Ortho-K lenses for glasses-free daytime competition',
      'Contrast sensitivity & glare recovery training',
    ],
    comparisonConventional:
      'Focuses only on static glasses prescriptions, leaving dynamic reaction and sports optics unaddressed.',
    comparisonVisualEyez:
      'Combines sports vision drills with Ortho-K / protective sports optics for peak on-field clarity.',
    outcomeHighlight: 'Faster visual reaction time, confident depth tracking, and glasses-free clarity.',
    stats: [
      { label: 'Training Block', value: '8–12 Weeks' },
      { label: 'Optional Optics', value: 'Ortho-K Night Lenses' },
      { label: 'Focus', value: 'Tracking & Depth' },
    ],
    relatedSlugs: ['/treatments/myopia-management', '/treatments/convergence-insufficiency', '/evaluation'],
  },
};

export const ALL_TREATMENT_HUBS: Record<string, TreatmentProgram> = {
  ...Object.fromEntries(TREATMENT_PROGRAMS.map((p) => [p.slug, p])),
  ...EXTRA_TREATMENT_HUBS,
};

export const EVALUATION_STAGES: EvaluationStage[] = [
  {
    stage: 'Stage 01',
    title: 'Comprehensive Functional & Neuro-Visual Evaluation',
    duration: '60–90 Minutes',
    summary:
      'Unlike a routine 10-minute 6/6 eye chart check that only measures distance sharpness, our evaluation tests how both eyes focus, track, team together, and communicate with the brain.',
    clinicalChecks: [
      'Binocular alignment & cover testing (near and distance)',
      'Worth 4-Dot fusion & stereoacuity (3D depth perception)',
      'Near Point of Convergence (NPC) & fusional vergence ranges',
      'Accommodative amplitude & focusing stamina under near load',
      'Saccadic & smooth pursuit oculomotor eye-tracking accuracy',
      'Corneal topography, low vision trial, or neuro-midline testing as indicated',
    ],
    patientDeliverable: 'Complete diagnostic baseline scorecard with measurable clinical numbers.',
  },
  {
    stage: 'Stage 02',
    title: 'Plain-Language Clinical Consultation',
    duration: '20–30 Minutes',
    summary:
      'Dr. Rajeev Prasad and our clinical optometry team walk you or your family through every test finding using clear, jargon-free explanations—showing exactly why symptoms occur.',
    clinicalChecks: [
      'Visual demonstration of how your eyes coordinate during reading or screen tasks',
      'Clear distinction between refractive need (glasses) and functional therapy need',
      'Honest prognosis on expected recovery timelines and non-surgical suitability',
    ],
    patientDeliverable: 'Written clinical summary and transparent treatment roadmap.',
  },
  {
    stage: 'Stage 03',
    title: 'Individualized Therapy & Optical Plan',
    duration: 'In-Clinic + Home / Telehealth',
    summary:
      'We design a custom rehabilitation schedule tailored to your condition, school or work routine, and location—combining supervised sessions in Noida or Lajpat Nagar with guided home protocols.',
    clinicalChecks: [
      'Weekly or bi-weekly in-clinic neuro-optometric & prism therapy sessions',
      'Therapeutic eyewear, yoked prisms, Ortho-K, scleral lenses, or low vision aids',
      'Structured 15–20 minute daily home reinforcement exercises',
      'Telehealth follow-ups for outstation and international patients',
    ],
    patientDeliverable: 'Custom therapy kit, session calendar, and direct clinician support.',
  },
  {
    stage: 'Stage 04',
    title: 'SMART Outcome Goals & Objective Re-Evaluation',
    duration: 'Progress Reviews Every 4–6 Weeks',
    summary:
      'Every program begins with measurable primary goals and progressive milestones. We re-test clinical metrics regularly so progress is proven by both numbers and real-world comfort.',
    clinicalChecks: [
      'Quantitative comparison against baseline vergence, tracking & acuity scores',
      'Real-world symptom checklist review (reading speed, headaches, balance)',
      'Gradual tapering to maintenance routines once gains stabilize',
    ],
    patientDeliverable: 'Verified outcome report documenting sustained visual independence.',
  },
];

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'noida',
    city: 'Noida (Delhi NCR)',
    shortCity: 'Noida',
    regionLabel: 'Flagship Centre · Sector 20',
    name: 'Visual Eyez – Noida Headquarters',
    address:
      '1st Floor, House No. C-39, C Block, Pocket C, Near DM Chowk Crossing, Sector 20, Noida, Uttar Pradesh 201301',
    landmark: 'Near DM Chowk Crossing, Sector 20',
    phone: '+91 120 4730505',
    secondaryPhone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '4.9 ★',
    reviewCount: 'Verified Delhi NCR Patient Reviews',
    specialties: [
      'Vision Therapy Lab',
      'Neuro-Optometric Rehab',
      'Low Vision Clinic',
      'Ortho-K & Scleral Fitting',
    ],
    mapQuery: 'Visual+Eyez+C-39+Sector+20+Noida+201301',
    mapEmbedUrl: 'https://www.google.com/maps?q=Visual+Eyez+Sector+20+Noida+201301&output=embed',
  },
  {
    id: 'lajpat-nagar',
    city: 'New Delhi',
    shortCity: 'Lajpat Nagar',
    regionLabel: 'South Delhi · Lajpat Nagar II',
    name: 'Visual Eyez – Lajpat Nagar Centre',
    address:
      'M-36, Vinoba Puri, Block M, Lajpat Nagar II, Lajpat Nagar, New Delhi, Delhi 110024',
    landmark: 'Vinoba Puri, Block M, Lajpat Nagar II',
    phone: '+91 92052 40505',
    secondaryPhone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '5.0 ★',
    reviewCount: '70+ Google Reviews',
    specialties: [
      'Amblyopia & Squint Therapy',
      'Pediatric Myopia Control',
      'Low Vision Optical Aids',
      'Specialty Contact Lenses',
    ],
    mapQuery: 'Visual+Eyez+M-36+Vinoba+Puri+Lajpat+Nagar+II+New+Delhi+110024',
    mapEmbedUrl: 'https://www.google.com/maps?q=Visual+Eyez+Lajpat+Nagar+II+New+Delhi+110024&output=embed',
  },
  {
    id: 'jamshedpur',
    city: 'Jamshedpur',
    shortCity: 'Jamshedpur',
    regionLabel: 'Jharkhand · Adityapur',
    name: 'Visual Eyez – Jamshedpur Centre',
    address:
      '1st Floor, J.D. Modi Tower, Main Road Adityapur, Near Kharkai Bridge, Jamshedpur, Jharkhand 831013',
    landmark: 'Near Kharkai Bridge, Main Road Adityapur',
    phone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '4.9 ★',
    reviewCount: 'Regional Vision Care Hub',
    specialties: [
      'Vision Therapy & Amblyopia',
      'Low Vision Rehabilitation',
      'Pediatric Eye Exams',
      'Specialty Lenses',
    ],
    mapQuery: 'Visual+Eyez+JD+Modi+Tower+Adityapur+Jamshedpur+831013',
    mapEmbedUrl: 'https://www.google.com/maps?q=JD+Modi+Tower+Adityapur+Jamshedpur+831013&output=embed',
  },
  {
    id: 'patna',
    city: 'Patna',
    shortCity: 'Patna',
    regionLabel: 'Bihar · Boring Canal Road',
    name: 'Visual Eyez – Patna Centre',
    address: 'East Boring Canal Road, Near Gorakhnath Lane, Patna, Bihar 800001',
    landmark: 'Near Gorakhnath Lane, East Boring Canal Road',
    phone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '4.9 ★',
    reviewCount: 'Bihar Vision Rehabilitation Hub',
    specialties: [
      'Paediatric & Developmental Optometry',
      'Lazy Eye & Squint Care',
      'Low Vision Aids',
      'Myopia Control',
    ],
    mapQuery: 'Visual+Eyez+East+Boring+Canal+Road+Patna+800001',
    mapEmbedUrl: 'https://www.google.com/maps?q=East+Boring+Canal+Road+Patna+800001&output=embed',
  },
];

export const TELEHEALTH_CITIES = [
  'Mumbai',
  'Bangalore',
  'Hyderabad',
  'Pune',
  'Kolkata',
  'Chennai',
  'Chandigarh',
  'International / NRI',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    patientName: 'Ananya Sharma (Parent of 9-yr-old)',
    location: 'Noida Sector 20',
    program: 'Amblyopia & Binocular Vision Therapy',
    category: 'vision-therapy',
    rating: '5.0 ★',
    before: 'Skipped reading lines & persistent lazy eye despite 3 years of glasses',
    outcome: 'Improved stereo depth perception and comfortable school reading in 16 weeks',
    quote:
      'Every eye hospital only changed my son’s spectacle number. At Visual Eyez Noida, Dr. Rajeev Prasad diagnosed his tracking and binocular coordination issue in the very first evaluation and gave us a clear non-surgical plan.',
  },
  {
    id: 'rev-2',
    patientName: 'Rohan Malhotra',
    location: 'Lajpat Nagar, New Delhi',
    program: 'Low Vision Rehabilitation',
    category: 'low-vision',
    rating: '5.0 ★',
    before: 'Told nothing further could help macular & retinal vision decline',
    outcome: 'Returned to independent reading and laptop work with custom telescopic optics',
    quote:
      'After being told by multiple hospitals that nothing more could be done, the Lajpat Nagar team fitted custom low-vision telescopic spectacles and magnifiers. They explained every option patiently and restored my independence.',
  },
  {
    id: 'rev-3',
    patientName: 'Meera Krishnan',
    location: 'South Delhi & Telehealth',
    program: 'Neuro-Optometric & Convergence Rehab',
    category: 'neuro-rehab',
    rating: '5.0 ★',
    before: 'Severe screen headaches, dizziness & intermittent double vision post-concussion',
    outcome: 'Eliminated double vision and regained full workday screen stamina',
    quote:
      'Standard eye tests kept saying my eyesight was 6/6 even though screens made me dizzy within minutes. Visual Eyez identified my convergence and visual midline deficit and guided me step by step back to normal life.',
  },
  {
    id: 'rev-4',
    patientName: 'Vikramjit Verma (Parent of 11-yr-old)',
    location: 'Delhi NCR',
    program: 'Myopia Management & Ortho-K Night Lenses',
    category: 'myopia-lenses',
    rating: '5.0 ★',
    before: 'Child’s eye power jumping by -1.00D every year while playing competitive tennis',
    outcome: 'Stabilized myopia progression with glasses-free daytime vision',
    quote:
      'Switching to Orthokeratology under Dr. Prasad’s supervision was life-changing for our daughter. She plays sports all day without glasses, and her prescription has stayed steady over the past year.',
  },
  {
    id: 'rev-5',
    patientName: 'Saurabh Sinha',
    location: 'Patna & Jamshedpur',
    program: 'Custom Scleral Lenses for Keratoconus',
    category: 'myopia-lenses',
    rating: '5.0 ★',
    before: 'Severe night halos, ghosting and painful RGP contact lens intolerance',
    outcome: 'Sharp daytime clarity and 10+ hours comfortable daily wear',
    quote:
      'Standard soft lenses left everything blurry and rigid lenses kept popping out. Visual Eyez mapped my cornea and fitted custom scleral lenses—now I drive and work comfortably without glare.',
  },
  {
    id: 'rev-6',
    patientName: 'Dr. Kavita Rao (Parent)',
    location: 'Telehealth · Bangalore & Noida',
    program: 'Pediatric Convergence & Reading Therapy',
    category: 'vision-therapy',
    rating: '5.0 ★',
    before: 'Child avoided reading homework and complained of words jumping on the page',
    outcome: 'Completed 14-week hybrid clinic + telehealth plan with confident fluent reading',
    quote:
      'Starting with an evaluation in Noida and continuing guided telehealth check-ins from Bangalore made specialist care effortless. Our daughter now reads chapter books voluntarily.',
  },
];

export const DR_RAJEEV_CREDENTIALS = {
  name: 'Dr. Rajeev Prasad',
  credentials: 'MC.Optom · FLVPEI · BHMS',
  role: 'Founder & Principal Vision Specialist, Visual Eyez India',
  leadershipRoles: [
    'President-Elect, World Council of Optometry (WCO)',
    'President, Asia Pacific Council of Optometry (APCO)',
    'Secretary General, Indian Optometric Association (IOA)',
    'Founder, Eye Gurukul (Optometry & Vision Care Education)',
    'Former Asia Pacific Director for Health, Special Olympics International (USA)',
  ],
  awardsAndTraining: [
    '2× Consecutive "Optometrist of the Year" (2018 & 2020) — first Indian optometrist to receive consecutive honors',
    'Low Vision Fellow, L.V. Prasad Eye Institute (LVPEI), Hyderabad (2002)',
    'Optometry alumnus of Gandhi Eye Hospital, Aligarh (1998) & Tata Group Scholarship recipient',
    'Specialized international training in Japan & United States for special population eye screening',
    'Organizing Chairman & Secretary for AIOC 2018, IOA 2020 & Asia Pacific Optometric Congress',
  ],
  bio: 'With over 25 years of dedicated clinical practice since 1998, Dr. Rajeev Prasad founded Visual Eyez India to bridge the gap between routine eye exams and life-changing functional vision rehabilitation. Trained at L.V. Prasad Eye Institute as part of its pioneering second batch of Low Vision Fellows, and further trained in Japan and the USA, he leads multidisciplinary optometry teams across Delhi NCR (Noida & Lajpat Nagar), Jamshedpur, and Patna.',
};
