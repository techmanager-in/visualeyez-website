import { IMAGES, PageRoute } from './visualEyezData';

export interface FaqCategorySection {
  id: string;
  label: string;
  accent: 'blue' | 'magenta' | 'orange' | 'green';
  items: { id: string; question: string; answer: string }[];
}

export const FAQ_SECTIONS: FaqCategorySection[] = [
  {
    id: 'basics',
    label: 'The basics',
    accent: 'blue',
    items: [
      {
        id: 'faq-b1',
        question: 'How is Vision Therapy different from a routine eye check-up or glasses?',
        answer:
          'A routine eye exam checks visual acuity (the 6/6 eye chart) and eye health, then prescribes glasses if needed. Functional Optometry and Vision Therapy evaluate and train how both eyes align, focus simultaneously, track smoothly across a page, and process spatial information in the brain. Many children and adults have 6/6 clarity yet still suffer from headaches, double vision, or reading fatigue.',
      },
      {
        id: 'faq-b2',
        question: 'What happens during the 60–90 minute Functional Vision Evaluation?',
        answer:
          'Our evaluation covers binocular alignment, Worth 4-Dot fusion, stereoacuity, Near Point of Convergence, fusional vergence ranges, accommodative stamina, oculomotor tracking, and—where indicated—corneal topography, yoked prism trials, or low vision optical device testing. Immediately afterward, we explain every finding in plain language.',
      },
    ],
  },
  {
    id: 'cost-booking',
    label: 'Cost & booking',
    accent: 'orange',
    items: [
      {
        id: 'faq-c1',
        question: 'How does pricing work at Visual Eyez India?',
        answer:
          'Every patient starts with a single transparent 60–90 minute Functional, Neuro-Visual, or Low Vision Evaluation—with no obligation to enroll in a multi-week therapy package upfront. After your baseline metrics are measured, you receive a written roadmap outlining recommended sessions, home tools, or specialty lenses.',
      },
      {
        id: 'faq-c2',
        question: 'How quickly will I hear back after requesting an appointment?',
        answer:
          'Our patient care coordinators respond within 2 business hours during clinic hours (Monday to Saturday, 9:30 AM – 7:00 PM) to confirm your slot at Noida, Lajpat Nagar, Jamshedpur, Patna, or via Telehealth.',
      },
    ],
  },
  {
    id: 'age-suitability',
    label: 'Age & suitability',
    accent: 'green',
    items: [
      {
        id: 'faq-a1',
        question: 'Can adults with Lazy Eye (Amblyopia) or Squint benefit without surgery?',
        answer:
          'Yes. Modern neuro-optometric research confirms brain neuroplasticity well into adulthood. Adults with amblyopia, convergence insufficiency, or post-surgical squint recurrence regularly achieve meaningful gains in binocular comfort, depth perception, and visual endurance through dichoptic and prism therapy.',
      },
      {
        id: 'faq-a2',
        question: 'What is the earliest age a child can be evaluated?',
        answer:
          'We evaluate toddlers, preschoolers, school-age children, teens, and adults using age-adapted objective tests—meaning a child does not even need to know the alphabet for us to measure alignment, tracking, and refraction accurately.',
      },
    ],
  },
  {
    id: 'lazy-eye-squint',
    label: 'Lazy eye & squint',
    accent: 'magenta',
    items: [
      {
        id: 'faq-l1',
        question: 'Why does Visual Eyez go beyond eye patching alone for Lazy Eye?',
        answer:
          'Patching forces the weaker eye to work alone, but does not always teach both eyes to cooperate together. By pairing optical correction with dichoptic VR and binocular anti-suppression training, both eyes learn to fuse images simultaneously—helping prevent regression.',
      },
      {
        id: 'faq-l2',
        question: 'Can intermittent squint be managed without eye muscle surgery?',
        answer:
          'Many cases of intermittent exotropia, convergence-related squint, and small-angle deviations respond very well to binocular vision therapy and prism support. Even when surgery is eventually indicated, pre- and post-therapy builds lasting fusion.',
      },
    ],
  },
  {
    id: 'myopia-orthok',
    label: 'Myopia & Ortho-K',
    accent: 'blue',
    items: [
      {
        id: 'faq-m1',
        question: 'Is Orthokeratology (Ortho-K) safe for children with rising minus power?',
        answer:
          'Yes. Ortho-K uses custom high-oxygen-permeability lenses mapped precisely to your child’s corneal topography. Worn comfortably overnight and removed upon waking, they provide crisp glasses-free daytime vision while clinically slowing childhood myopia progression.',
      },
      {
        id: 'faq-m2',
        question: 'What if my child prefers glasses over overnight contact lenses?',
        answer:
          'We offer FDA/clinically validated dual-focus myopia-control spectacles, visual hygiene coaching, and structured 3–6 month progression monitoring tailored to your child’s comfort.',
      },
    ],
  },
  {
    id: 'screens-headaches',
    label: 'Screens & headaches',
    accent: 'orange',
    items: [
      {
        id: 'faq-s1',
        question: 'Why do I get headaches on laptops even though my eyesight is 6/6?',
        answer:
          'Distance clarity (6/6) does not measure how well your eyes converge inward or hold focus at 40–60 cm for hours. Convergence Insufficiency and accommodative spasm cause brow ache, burning eyes, and brief double vision—and respond rapidly to targeted therapy.',
      },
    ],
  },
  {
    id: 'low-vision-neuro',
    label: 'Low vision & neuro',
    accent: 'green',
    items: [
      {
        id: 'faq-n1',
        question: 'Can Visual Eyez help when other clinics said "nothing more can be done"?',
        answer:
          'Yes—that is the core mission of our LVPEI-trained Low Vision Clinic and Neuro-Optometric service. Even when retinal or optic nerve conditions cannot be reversed medically, custom telescopic glasses, high-powered microscopic readers, glare tints, and yoked prisms unlock usable sight and independence.',
      },
    ],
  },
  {
    id: 'clinics-telehealth',
    label: 'Clinics & telehealth',
    accent: 'magenta',
    items: [
      {
        id: 'faq-t1',
        question: 'Do you support patients outside Noida, New Delhi, Jamshedpur, and Patna?',
        answer:
          'Yes. Many outstation Indian and international families visit Noida or Lajpat Nagar for their initial baseline evaluation or device fitting, then continue structured home vision therapy with live video-guided clinician check-ins.',
      },
    ],
  },
];

export const HOME_FAQS = FAQ_SECTIONS.flatMap((s) => s.items).slice(0, 6);

export interface ClinicalSurveyDefinition {
  id:
    | 'pediatric'
    | 'adult-screen'
    | 'neuro-tbi'
    | 'low-vision-myopia'
    | 'qol'
    | 'neuro-screen'
    | 'tbi-stroke'
    | 'autism';
  route: PageRoute;
  shortLabel: string;
  title: string;
  subtitle: string;
  audienceLabel: string;
  scaleType: '5-point' | 'yes-no';
  hasEmergencyNotice?: boolean;
  recommendedProgram: string;
  questions: { id: string; text: string }[];
}

export const CLINICAL_SURVEYS: ClinicalSurveyDefinition[] = [
  {
    id: 'qol',
    route: '/quality-of-life-survey',
    shortLabel: 'Quality of Life Survey',
    title: 'Visual Quality of Life & Reading Stamina Survey',
    subtitle:
      'Adapted from clinical Convergence Insufficiency & Quality of Life inventories to uncover hidden eye-teaming and reading fatigue in children and adults.',
    audienceLabel: 'Children (6+) & Adults · 5-Point Frequency Scale',
    scaleType: '5-point',
    recommendedProgram: 'Comprehensive Functional & Binocular Vision Evaluation',
    questions: [
      { id: 'q1', text: 'Eyes feel tired or strained while reading or using a laptop/tablet' },
      { id: 'q2', text: 'Eyes feel uncomfortable, heavy, or pull during close work' },
      { id: 'q3', text: 'Headaches around forehead or temples during or after reading' },
      { id: 'q4', text: 'Feel sleepy or lose energy quickly after starting near reading' },
      { id: 'q5', text: 'Lose concentration or need multiple breaks during study/desk tasks' },
      { id: 'q6', text: 'Difficulty remembering what was just read on the page' },
      { id: 'q7', text: 'Words appear to blur, swim, or go in and out of focus' },
      { id: 'q8', text: 'See double or overlapping letters toward the end of the day' },
      { id: 'q9', text: 'Notice words moving, jumping, or floating on the page' },
      { id: 'q10', text: 'Read more slowly than peers or avoid books altogether' },
      { id: 'q11', text: 'Skip lines, re-read the same line, or use a finger to guide reading' },
      { id: 'q12', text: 'Slow to refocus when shifting look from whiteboard/TV to notebook' },
    ],
  },
  {
    id: 'neuro-screen',
    route: '/neuro-vision-screening',
    shortLabel: 'Neuro-Vision Screening',
    title: 'Neuro-Optometric & Visual-Vestibular Screening',
    subtitle:
      'Screens for visual midline shift, light sensitivity, spatial overwhelm, and oculomotor instability following concussion, migraine, or neurological symptoms.',
    audienceLabel: 'Teens & Adults · Clinical Yes / No Screening',
    scaleType: 'yes-no',
    hasEmergencyNotice: true,
    recommendedProgram: 'Neuro-Optometric Rehabilitation Evaluation',
    questions: [
      { id: 'ns1', text: 'Dizziness or nausea in busy supermarkets, malls, or scrolling feeds' },
      { id: 'ns2', text: 'Intermittent or constant double vision at near or distance' },
      { id: 'ns3', text: 'Extreme sensitivity to bright indoor LED or fluorescent lighting' },
      { id: 'ns4', text: 'Feeling as though the floor or visual horizon is tilted or shifting' },
      { id: 'ns5', text: 'Bumping into doorframes, furniture, or missing steps on stairs' },
      { id: 'ns6', text: 'Headaches triggered within 10–15 minutes of screen scrolling' },
      { id: 'ns7', text: 'Difficulty judging distance or lane position while driving or riding' },
      { id: 'ns8', text: 'Eyes tire rapidly when scanning across paragraphs or spreadsheets' },
      { id: 'ns9', text: 'Discomfort when people or traffic move across your side vision' },
      { id: 'ns10', text: 'Need to close or cover one eye to feel visually comfortable' },
    ],
  },
  {
    id: 'tbi-stroke',
    route: '/brain-injury-stroke-vision-questionnaire',
    shortLabel: 'Brain Injury & Stroke',
    title: 'Post-Stroke, Concussion & Brain Injury Vision Questionnaire',
    subtitle:
      'Comprehensive checklist for stroke survivors, head injury patients, and caregivers to identify treatable hemianopia, diplopia, and spatial balance deficits.',
    audienceLabel: 'Post-Stroke & TBI Patients / Caregivers · Yes / No',
    scaleType: 'yes-no',
    hasEmergencyNotice: true,
    recommendedProgram: 'Post-Stroke & TBI Neuro-Optometric Rehabilitation',
    questions: [
      { id: 'tb1', text: 'Blurred vision or fluctuating focus since the stroke or head injury' },
      { id: 'tb2', text: 'Double vision when looking straight ahead, down, or to the side' },
      { id: 'tb3', text: 'Missing objects, food on one side of a plate, or words on one half of a page' },
      { id: 'tb4', text: 'Drifting toward one side while walking or needing wall support' },
      { id: 'tb5', text: 'Photophobia (painful sensitivity to sunlight or room lights)' },
      { id: 'tb6', text: 'Loss of reading comprehension or inability to finish a short paragraph' },
      { id: 'tb7', text: 'Visual motion sickness in cars, elevators, or crowded corridors' },
      { id: 'tb8', text: 'Difficulty recognizing familiar faces quickly or tracking moving objects' },
      { id: 'tb9', text: 'Frequent brow strain, pulling sensation, or eye fatigue in therapy' },
      { id: 'tb10', text: 'Poor depth judgment when reaching for cups, handles, or steps' },
    ],
  },
  {
    id: 'autism',
    route: '/autism-vision-questionnaire',
    shortLabel: 'Autism & Developmental',
    title: 'Autism & Developmental Functional Vision Questionnaire',
    subtitle:
      'Parent-reported behavioral checklist exploring gaze patterns, peripheral look, sensory visual overload, and eye-hand coordination in neurodivergent children.',
    audienceLabel: 'Parent Report · Ages 3–16 · Sensory-Friendly Care',
    scaleType: '5-point',
    recommendedProgram: 'Developmental & Sensory-Friendly Vision Evaluation',
    questions: [
      { id: 'au1', text: 'Looks sideways out of the corner of the eyes rather than straight ahead' },
      { id: 'au2', text: 'Looks closely at spinning objects, fingers, or lights near the face' },
      { id: 'au3', text: 'Avoids direct eye contact or looks away rapidly during visual tasks' },
      { id: 'au4', text: 'Gets overwhelmed or covers eyes in brightly lit or visually busy rooms' },
      { id: 'au5', text: 'Difficulty catching a ball, climbing stairs, or judging step height' },
      { id: 'au6', text: 'Tilts head, squints, or brings books/tablets very close to eyes' },
      { id: 'au7', text: 'Struggles with puzzles, copying shapes, or staying inside coloring lines' },
      { id: 'au8', text: 'Briefly turns one eye inward or outward when tired or daydreaming' },
    ],
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'clinical-care' | 'leadership' | 'workshops';
  categoryLabel: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: IMAGES.hero,
    title: 'Pediatric & Functional Vision Exam',
    category: 'clinical-care',
    categoryLabel: 'Clinical Care & Labs',
    caption: 'Dr. Rajeev Prasad conducting a personalized pediatric functional evaluation at Visual Eyez India.',
  },
  {
    id: 'g2',
    src: IMAGES.neuro,
    title: 'VR Dichoptic Amblyopia Therapy',
    category: 'clinical-care',
    categoryLabel: 'Clinical Care & Labs',
    caption: 'In-clinic virtual reality dichoptic & anti-suppression therapy for lazy eye and binocular coordination.',
  },
  {
    id: 'g3',
    src: IMAGES.binocular,
    title: 'Synoptophore Binocular Assessment',
    category: 'clinical-care',
    categoryLabel: 'Clinical Care & Labs',
    caption: 'Objective measurement of binocular fusion, angle of deviation, and stereopsis.',
  },
  {
    id: 'g4',
    src: IMAGES.pediatric,
    title: 'Low Vision & Pediatric Optical Trial',
    category: 'clinical-care',
    categoryLabel: 'Clinical Care & Labs',
    caption: 'Precision trial lens and low-vision optical aid fitting tailored for young patients.',
  },
  {
    id: 'g5',
    src: IMAGES.sportsVision,
    title: 'Sports Vision & Dynamic Reaction',
    category: 'clinical-care',
    categoryLabel: 'Clinical Care & Labs',
    caption: 'Dynamic hand-eye coordination, visual reaction timing, and Ortho-K clarity for athletes.',
  },
  {
    id: 'g6',
    src: IMAGES.wcoHonor,
    title: 'World Council of Optometry Recognition',
    category: 'leadership',
    categoryLabel: 'Leadership & Honors',
    caption: 'Dr. Rajeev Prasad honored in his role representing global clinical optometry as WCO President-Elect.',
  },
  {
    id: 'g7',
    src: IMAGES.founder,
    title: 'Dr. Rajeev Prasad — Founder & Principal Specialist',
    category: 'leadership',
    categoryLabel: 'Leadership & Honors',
    caption: 'MC.Optom · FLVPEI · BHMS — 25+ years advancing Low Vision & Functional Optometry across India.',
  },
  {
    id: 'g8',
    src: IMAGES.myopiaConference,
    title: 'International Myopia & Ortho-K Summit',
    category: 'workshops',
    categoryLabel: 'Conferences & Workshops',
    caption: 'Collaborating with international Orthokeratology and Myopia Control leaders in New Delhi.',
  },
  {
    id: 'g9',
    src: IMAGES.panelTalk,
    title: 'Low Vision & Vision Therapy Symposium',
    category: 'workshops',
    categoryLabel: 'Conferences & Workshops',
    caption: 'Hands-on clinical demonstration and clinician training led by Dr. Rajeev Prasad.',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
  relatedRoute: PageRoute;
  relatedLabel: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'why-6-6-eye-test-misses-reading-fatigue',
    title: 'Why a 6/6 Eye Chart Still Misses Children Who Skip Lines While Reading',
    category: 'Children & Learning',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    author: 'Dr. Rajeev Prasad, MC.Optom · FLVPEI',
    image: IMAGES.hero,
    excerpt:
      'Passing a school distance-vision screening does not mean both eyes can track across a page or sustain near focus for 30 minutes of study.',
    keyTakeaways: [
      'A 6/6 Snellen test checks clarity at 6 meters—not reading stamina at 35 cm.',
      'Convergence Insufficiency and saccadic tracking delays often mimic ADHD or reading reluctance.',
      'A 60–90 minute functional evaluation measures Worth 4-Dot fusion, NPC, and eye-tracking precision.',
    ],
    sections: [
      {
        heading: 'Distance Clarity vs Functional Reading Vision',
        body: 'Most routine school and clinic screenings ask a child to read static letters 20 feet away. While helpful for spotting basic myopia, that test never checks whether both eyes point smoothly at the exact same word 35 cm in front of the face or jump accurately from line to line.',
      },
      {
        heading: 'Signs Parents Notice at Homework Time',
        body: 'Parents frequently tell us their child is bright orally yet tires within 10 minutes of reading, uses a finger to keep place, reverses words, or rubs their eyes after school. These are classic indicators of binocular convergence strain or accommodative inefficiency.',
      },
      {
        heading: 'How Functional Vision Therapy Helps',
        body: 'At Visual Eyez India, we measure Near Point of Convergence, vergence reserves, and oculomotor control, then build a structured 12–16 week in-clinic and home program to make reading comfortable and automatic.',
      },
    ],
    relatedRoute: '/treatments/convergence-insufficiency',
    relatedLabel: 'Explore Reading & Convergence Care',
  },
  {
    slug: 'dichoptic-vision-therapy-vs-patching-amblyopia',
    title: 'Beyond Eye Patching: How Dichoptic Vision Therapy Trains Both Eyes Together',
    category: 'Amblyopia & Lazy Eye',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    author: 'Dr. Rajeev Prasad, MC.Optom · FLVPEI',
    image: IMAGES.lazyEye,
    excerpt:
      'Patching forces the weaker eye to work alone—but modern dichoptic VR and binocular training teach both eyes to cooperate for lasting 3D depth perception.',
    keyTakeaways: [
      'Amblyopia involves active brain suppression of one eye, not just weak eye muscles.',
      'Dichoptic therapy balances contrast between both eyes so the brain fuses images simultaneously.',
      'Older teens and adults also benefit thanks to lifelong neuroplasticity.',
    ],
    sections: [
      {
        heading: 'Why Patching Alone Hits a Plateau',
        body: 'Covering the stronger eye for hours each day can improve monocular letters on a chart, yet many children dislike patching and lose gains once stopped because the brain never learned to use both eyes simultaneously.',
      },
      {
        heading: 'How Binocular & VR Dichoptic Therapy Works',
        body: 'In dichoptic training, each eye sees complementary parts of a game or visual task at calibrated contrast levels. The brain must combine input from both eyes to succeed—turning suppression into active 3D fusion.',
      },
      {
        heading: 'Is It Ever Too Late for Adults?',
        body: 'Clinical studies and our own Noida and New Delhi clinics show adults with amblyopia regularly gain clearer contrast, reduced eye fatigue, and measurable stereoacuity improvements under guided neuro-optometric protocols.',
      },
    ],
    relatedRoute: '/treatments/amblyopia',
    relatedLabel: 'Explore Amblyopia & Interactive Simulator',
  },
  {
    slug: 'orthokeratology-night-lenses-childhood-myopia',
    title: 'Orthokeratology (Ortho-K): How Overnight Lenses Slow Childhood Myopia',
    category: 'Myopia & Ortho-K',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    author: 'Dr. Rajeev Prasad, MC.Optom · FLVPEI',
    image: IMAGES.myopiaConference,
    excerpt:
      'Every -1.00D rise increases lifetime retinal risk. Learn how custom topography-guided overnight lenses give kids crisp glasses-free days while slowing progression.',
    keyTakeaways: [
      'Higher adult myopia raises long-term risk of retinal detachment and myopic maculopathy.',
      'Ortho-K gently reshapes the front corneal surface overnight with zero surgery.',
      'Ideal for active children, young athletes, and rapidly progressing prescriptions.',
    ],
    sections: [
      {
        heading: 'Why Slowing Eye Power Matters Long-Term',
        body: 'Myopia is more than thicker glasses—progressive myopia means the eyeball itself is lengthening. Slowing progression in childhood protects long-term retinal health for life.',
      },
      {
        heading: 'What Happens Overnight With Ortho-K',
        body: 'Using high-resolution corneal topography, Visual Eyez designs breathable overnight lenses custom-matched to your child’s eye shape. Removed every morning, they leave clear daytime vision without glasses or daytime contacts.',
      },
    ],
    relatedRoute: '/treatments/myopia-management',
    relatedLabel: 'Try Myopia Risk Meter & Projector',
  },
  {
    slug: 'post-stroke-neuro-optometric-rehabilitation',
    title: 'Post-Stroke Dizziness & Double Vision: The Role of Neuro-Optometric Rehab',
    category: 'Neuro-Optometry',
    readTime: '6 min read',
    publishedDate: 'October 2026',
    author: 'Dr. Rajeev Prasad, MC.Optom · FLVPEI',
    image: IMAGES.binocular,
    excerpt:
      'Why stroke and concussion survivors often feel off-balance in crowded spaces—and how yoked prisms and syntonics rebuild visual-spatial stability.',
    keyTakeaways: [
      'Over half of brain pathways connect to vision, balance, and spatial orientation.',
      'Visual Midline Shift Syndrome causes tilting posture and wall-drifting after stroke.',
      'Yoked prisms and visual scanning drills integrate directly alongside physiotherapy.',
    ],
    sections: [
      {
        heading: 'When Eyes Are Healthy Yet Balance Feels Broken',
        body: 'After a stroke or concussion, routine scans may show healthy eyes while the patient struggles with double vision, crowded-room overwhelm, or bumping into doorframes on one side.',
      },
      {
        heading: 'Yoked Prisms & Field Scanning Training',
        body: 'During a neuro-optometric assessment at Visual Eyez, subtle yoked prisms often restore immediate posture stability, followed by structured scanning and syntonics phototherapy.',
      },
    ],
    relatedRoute: '/treatments/neuro-rehab',
    relatedLabel: 'Explore Neuro-Optometric Rehab',
  },
  {
    slug: 'low-vision-aids-beyond-nothing-more-can-be-done',
    title: 'When Told "Nothing More Can Be Done": How Low Vision Optics Restore Independence',
    category: 'Low Vision Care',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    author: 'Dr. Rajeev Prasad, MC.Optom · FLVPEI',
    image: IMAGES.pediatric,
    excerpt:
      'From macular degeneration and diabetic retinopathy to congenital albinism, specialized telescopic and microscopic devices unlock functional reading and mobility.',
    keyTakeaways: [
      'Low Vision Rehabilitation focuses on maximizing remaining usable sight.',
      'Bioptic telescopes help students read classroom boards and adults recognize faces.',
      'Spectral glare tints dramatically reduce outdoor washout and photophobia.',
    ],
    sections: [
      {
        heading: 'Medical Stabilization Is Only Step One',
        body: 'Once retinal injections, laser therapy, or surgery stabilize the eye, standard spectacles often cannot enlarge text enough. That is where LVPEI-fellowship Low Vision Care begins.',
      },
      {
        heading: 'Custom Matching in Clinic',
        body: 'At Visual Eyez India, patients trial multiple magnifiers, high-add microscopic spectacles, bioptic telescopes, and filter tints hands-on before any optical device is finalized.',
      },
    ],
    relatedRoute: '/treatments/low-vision',
    relatedLabel: 'Explore Low Vision Care',
  },
  {
    slug: 'scleral-lenses-keratoconus-clear-vision',
    title: 'Living With Keratoconus: Why Custom Scleral Lenses Outperform Glasses',
    category: 'Specialty Lenses',
    readTime: '4 min read',
    publishedDate: 'September 2026',
    author: 'Dr. Rajeev Prasad, MC.Optom · FLVPEI',
    image: IMAGES.panelTalk,
    excerpt:
      'How vaulted breathable scleral lenses bridge irregular corneas, bathe the eye in sterile hydration, and eliminate night glare and ghosting.',
    keyTakeaways: [
      'Glasses cannot correct irregular corneal astigmatism caused by keratoconus.',
      'Scleral lenses rest gently on the white sclera rather than pressing on the sensitive cone.',
      'A preservative-free saline reservoir keeps severe dry eyes comfortable all day.',
    ],
    sections: [
      {
        heading: 'Why Glasses Keep Changing Without Sharp Vision',
        body: 'In keratoconus, the cornea thins and bulges unevenly, scattering light into halos and multiple ghost images that standard spectacle cylinders cannot smooth out.',
      },
      {
        heading: 'Topography-Mapped Vaulting Comfort',
        body: 'By vaulting completely over the cornea, custom scleral lenses create a new spherical optical surface while protecting delicate tissue from friction and dryness.',
      },
    ],
    relatedRoute: '/treatments/scleral-lenses',
    relatedLabel: 'Explore Scleral Lens Fitting',
  },
];

export const LEARN_VIDEOS = [
  {
    id: 'vid-1',
    title: 'Understanding Functional Vision Therapy vs Routine 6/6 Exams',
    duration: '04:20',
    category: 'Vision Therapy Basics',
    thumbnail: IMAGES.hero,
    summary:
      'Dr. Rajeev Prasad explains why children with 6/6 distance vision can still struggle with reading stamina, convergence, and tracking.',
    highlights: [
      'What Worth 4-Dot, NPC & tracking evaluations reveal',
      'Why patching alone misses binocular teaming',
      'How 12–20 week structured therapy builds lasting results',
    ],
  },
  {
    id: 'vid-2',
    title: 'Inside Our Noida & New Delhi Neuro-Optometric & Low Vision Labs',
    duration: '05:10',
    category: 'Clinical Walkthrough',
    thumbnail: IMAGES.binocular,
    summary:
      'See how synoptophore fusion, VR dichoptic games, yoked prisms, and LVPEI-inspired low vision trials work inside our clinics.',
    highlights: [
      'Binocular synoptophore & dichoptic VR setups',
      'Bioptic telescopes & spectral glare filter demonstrations',
      'In-clinic + telehealth hybrid follow-up model',
    ],
  },
  {
    id: 'vid-3',
    title: 'Global Myopia Control, Ortho-K & World Council Leadership',
    duration: '03:55',
    category: 'Myopia & Academic Care',
    thumbnail: IMAGES.myopiaConference,
    summary:
      'Highlights from international Orthokeratology symposia and Visual Eyez India’s evidence-based pediatric myopia protocols.',
    highlights: [
      'Corneal topography mapping before Ortho-K fitting',
      'How overnight reshaping gives glasses-free daytime sight',
      'Outdoor daylight & near-work ergonomics for Indian students',
    ],
  },
];

export const PRICING_STEPS = [
  {
    code: '01 · EVAL',
    title: '60–90 Min Functional Evaluation',
    detail:
      'Single upfront diagnostic visit covering binocular alignment, tracking, convergence, topography, or low vision device trials.',
  },
  {
    code: '02 · PLAN',
    title: 'Written Plain-Language Roadmap',
    detail:
      'Transparent written breakdown of recommended therapy duration, optical lenses/aids, and exact costs—no hidden bundles.',
  },
  {
    code: '03 · CARE',
    title: 'Flexible In-Clinic or Hybrid Sessions',
    detail:
      'Schedule weekly/bi-weekly sessions in Noida, Lajpat Nagar, Jamshedpur, or Patna, or combine with Telehealth home guidance.',
  },
  {
    code: '04 · TRACK',
    title: '4–6 Week Objective Re-Testing',
    detail:
      'Measurable progress checks against your baseline scorecard so every milestone is clinically verified.',
  },
];
