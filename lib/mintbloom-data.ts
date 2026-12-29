export const IMAGES = {
  heroRoom: '/images/hero_dental_room_1798440545735.jpg',
  dentistCare: '/images/dentist_patient_care_1798440548903.jpg',
  whiteningSmile: '/images/whitening_smile_closeup_1798440549325.jpg',
  portraitLena: '/images/dentist_portrait_lena_1798440548827.jpg',
  portraitSamuel: '/images/dentist_portrait_samuel_1798440549629.jpg',
  happyKids: '/images/happy_kids_dental_1798440549281.jpg',
} as const;

export type ThemeId = 'mint' | 'dark' | 'ocean' | 'blossom' | 'sand';

export const THEME_OPTIONS: { id: ThemeId; name: string }[] = [
  { id: 'mint', name: 'Burgundy' },
  { id: 'dark', name: 'Dark' },
  { id: 'ocean', name: 'Ocean' },
  { id: 'blossom', name: 'Blossom' },
  { id: 'sand', name: 'Sand' },
];

export interface TreatmentCard {
  no: string;
  tag: string;
  title: string;
  text: string;
  pricePrefix: string;
  price: string;
  ctaLabel: string;
  ctaHref: string;
  tone: string;
  img: string;
  alt: string;
  imgPosition?: string;
}

export const TREATMENTS: TreatmentCard[] = [
  {
    no: '01',
    tag: '45 min',
    title: 'Check-ups & cleaning',
    text: 'A full exam, a painless 3D scan and a gentle hygiene clean.',
    pricePrefix: 'from',
    price: '$89',
    ctaLabel: 'Book now',
    ctaHref: '#book',
    tone: 'var(--mint)',
    img: IMAGES.dentistCare,
    alt: 'Dentist reviewing a 3D tooth scan with a patient',
  },
  {
    no: '02',
    tag: '60 min',
    title: 'Teeth whitening',
    text: 'Up to eight shades brighter in one visit, with a take-home kit.',
    pricePrefix: 'from',
    price: '$290',
    ctaLabel: 'See preview',
    ctaHref: '#whitening',
    tone: 'var(--butter)',
    img: IMAGES.whiteningSmile,
    alt: 'Close-up of a bright white smile',
    imgPosition: 'center 25%',
  },
  {
    no: '03',
    tag: '~6 months',
    title: 'Clear aligners',
    text: 'Near-invisible aligners planned from your scan. See the result first.',
    pricePrefix: 'from',
    price: '$2,400',
    ctaLabel: 'Book now',
    ctaHref: '#book',
    tone: 'var(--sky)',
    img: IMAGES.heroRoom,
    alt: 'Modern dental treatment room prepared for digital aligner scanning',
  },
  {
    no: '04',
    tag: '10-year guarantee',
    title: 'Implants & crowns',
    text: 'Teeth that look, feel and bite like your own, planned with guided surgery.',
    pricePrefix: 'from',
    price: '$1,850',
    ctaLabel: 'Book now',
    ctaHref: '#book',
    tone: 'var(--blush)',
    img: IMAGES.portraitSamuel,
    alt: 'Dental implant specialist in calm studio lighting',
    imgPosition: 'center 18%',
  },
  {
    no: '05',
    tag: '20 min',
    title: "Kids' dentistry",
    text: 'Short, playful visits that make the chair feel like a ride.',
    pricePrefix: 'under 5',
    price: 'Free',
    ctaLabel: 'Book now',
    ctaHref: '#book',
    tone: 'var(--mint-2)',
    img: IMAGES.happyKids,
    alt: 'Smiling child holding a pastel toothbrush',
  },
];

export interface CareStrip {
  key: string;
  label: string;
  name: string;
  age: string;
  desc: string;
  chips: string[];
  tone: string;
  img: string;
  alt: string;
  imgPosition?: string;
}

export const CARE_STRIPS: CareStrip[] = [
  {
    key: 'kids',
    label: 'Kids',
    name: 'Kids',
    age: 'Ages 1–12',
    desc: 'Short, playful visits with a ceiling cartoon and a sticker drawer at the end.',
    chips: ['First-tooth visits', 'Sealants', 'Fluoride'],
    tone: 'var(--butter)',
    img: IMAGES.happyKids,
    alt: 'Happy child brushing teeth with a mint toothbrush',
    imgPosition: 'center 25%',
  },
  {
    key: 'teens',
    label: 'Teens',
    name: 'Teens',
    age: 'Ages 13–19',
    desc: 'Straightening and protection that fit around school, sport and exams.',
    chips: ['Clear aligners', 'Sports guards', 'Wisdom teeth'],
    tone: 'var(--mint)',
    img: IMAGES.whiteningSmile,
    alt: 'Smiling young person in warm natural daylight',
    imgPosition: 'center 22%',
  },
  {
    key: 'anxious',
    label: 'Anxious',
    name: 'Anxious patients',
    age: 'Any age',
    desc: 'We go slowly, explain everything and stop the moment you raise a hand.',
    chips: ['Sedation', 'Longer slots', 'Noise-cancelling headphones'],
    tone: 'var(--blush)',
    img: IMAGES.dentistCare,
    alt: 'Calm dentist reassuring a relaxed patient',
    imgPosition: 'center 25%',
  },
  {
    key: 'adults',
    label: 'Adults',
    name: 'Adults',
    age: 'Ages 20–64',
    desc: 'Early mornings and evenings, so looking after your teeth fits around work.',
    chips: ['Evening hours', 'Whitening', 'Crowns'],
    tone: 'var(--sky)',
    img: IMAGES.portraitLena,
    alt: 'Friendly dentist welcoming adult patients',
    imgPosition: 'center 20%',
  },
  {
    key: 'seniors',
    label: 'Seniors',
    name: 'Seniors',
    age: '65+',
    desc: 'Comfortable chairs, step-free access and gentle, longer appointments.',
    chips: ['Implants', 'Dentures', 'Gum care'],
    tone: 'var(--mint-2)',
    img: IMAGES.heroRoom,
    alt: 'Step-free sunlit treatment suite with ergonomic chair',
    imgPosition: 'center center',
  },
];

export interface VisitStep {
  time: string;
  title: string;
  desc: string;
  checks: string[];
  img: string;
  alt: string;
}

export const VISIT_STEPS: VisitStep[] = [
  {
    time: '2 minutes',
    title: 'Book online',
    desc: 'Pick a time that suits you, evenings and Saturdays included, and tell us anything that worries you.',
    checks: ['Reminder by text the day before', 'Free parking right outside'],
    img: IMAGES.heroRoom,
    alt: 'Bright modern dental lounge and suite',
  },
  {
    time: '15 minutes',
    title: 'Talk, then scan',
    desc: 'We listen first, then take a painless 3D scan that shows your whole mouth on a screen beside you.',
    checks: ['No goopy impressions', 'Low-dose digital X-rays'],
    img: IMAGES.dentistCare,
    alt: 'Dentist explaining a 3D tooth scan on a tablet',
  },
  {
    time: '25 minutes',
    title: 'Check and clean',
    desc: 'A gentle exam and hygiene clean, with a pause whenever you raise your hand.',
    checks: ['Numbing gel on request', 'Headphones and ceiling screen'],
    img: IMAGES.whiteningSmile,
    alt: 'Bright healthy smile after gentle hygiene clean',
  },
  {
    time: 'Same day',
    title: 'Your written plan',
    desc: 'Every option, its price and its timing, in your inbox before you get home. Nothing is booked until you say yes.',
    checks: ['Monthly payment option shown', 'Insurance claim filed for you'],
    img: IMAGES.happyKids,
    alt: 'Happy patient ready to smile with confidence',
  },
];

export interface TeamMember {
  variant: 'a' | 'b' | 'c' | 'd';
  tone: string;
  lan: string;
  kind: string;
  name: string;
  role: string;
  langs: string[];
  id: string;
  img?: string;
  alt: string;
  initials: string;
  accentNote: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    variant: 'a',
    tone: 'var(--mint)',
    lan: 'var(--teal)',
    kind: 'Founder',
    name: 'Dr. Lena Ortiz',
    role: 'Founder, general dentistry',
    langs: ['English', 'Spanish'],
    id: 'ID MB-0001',
    img: '/images/avatar-lena.webp',
    alt: 'Cartoon avatar for Dr. Lena Ortiz',
    initials: 'LO',
    accentNote: 'DDS · Since 2019',
  },
  {
    variant: 'b',
    tone: 'var(--sky)',
    lan: '#5a5f9e',
    kind: 'Specialist',
    name: 'Dr. David Miller',
    role: 'Implants and crowns',
    langs: ['English', 'French'],
    id: 'ID MB-0007',
    img: '/images/avatar-david.webp',
    alt: 'Cartoon avatar for Dr. David Miller',
    initials: 'DM',
    accentNote: 'DMD · Prosthodontics',
  },
  {
    variant: 'c',
    tone: 'var(--butter)',
    lan: '#8a6a1d',
    kind: 'Orthodontist',
    name: 'Dr. Mei Tanaka',
    role: 'Orthodontics and aligners',
    langs: ['English', 'Japanese'],
    id: 'ID MB-0012',
    img: '/images/avatar-mei.webp',
    alt: 'Cartoon avatar for Dr. Mei Tanaka',
    initials: 'MT',
    accentNote: 'MS · Clear Aligners',
  },
  {
    variant: 'd',
    tone: 'var(--blush)',
    lan: '#a4584a',
    kind: 'Kids care',
    name: 'Dr. Arif Hakim',
    role: 'Kids and anxious patients',
    langs: ['English', 'Indonesian', 'Arabic'],
    id: 'ID MB-0018',
    img: '/images/avatar-arif.webp',
    alt: 'Cartoon avatar for Dr. Arif Hakim',
    initials: 'AH',
    accentNote: 'BDS · Pediatric Care',
  },
];

export interface ReviewItem {
  initial: string;
  name: string;
  treatment: string;
  text: string;
  tone?: string;
  highlight?: boolean;
}

export const REVIEWS_COL_UP: ReviewItem[] = [
  {
    initial: 'D',
    name: 'Daniel K.',
    treatment: 'Clear aligners',
    text: 'They sent the full price for my aligners before I sat down. No upsell, no surprises.',
    tone: 'var(--sky)',
  },
  {
    initial: 'P',
    name: 'Priya S.',
    treatment: 'Family plan',
    text: 'My son used to cry in the car park. Now he asks when his next visit is.',
    highlight: true,
  },
  {
    initial: 'K',
    name: 'Kenji M.',
    treatment: 'Check-up',
    text: 'The calmest clinic I have ever been in. It honestly feels closer to a spa.',
    tone: 'var(--butter)',
  },
  {
    initial: 'R',
    name: 'Robert L.',
    treatment: 'Implant',
    text: 'My implant feels exactly like my own tooth. I forget which one it is.',
    tone: 'var(--blush)',
  },
];

export const REVIEWS_COL_DOWN: ReviewItem[] = [
  {
    initial: 'M',
    name: 'Marta G.',
    treatment: 'Emergency visit',
    text: 'Booked at 9 pm for a cracked tooth and was seen at 8 the next morning.',
    tone: 'var(--mint)',
  },
  {
    initial: 'A',
    name: 'Aisha N.',
    treatment: 'Whitening',
    text: 'Whitening without the sensitivity everyone warned me about. Four shades in an hour.',
    tone: 'var(--butter)',
  },
  {
    initial: 'C',
    name: 'Chloe B.',
    treatment: 'Anxious patient',
    text: "They let me pause whenever I needed. The first time in years I wasn't dreading it.",
    highlight: true,
  },
  {
    initial: 'T',
    name: 'Tomás R.',
    treatment: 'Crowns',
    text: 'Clear explanations, a written plan and a monthly option. Exactly what I needed.',
    tone: 'var(--sky)',
  },
];

export interface PricingPlan {
  no: string;
  meta: string;
  name: string;
  desc: string;
  monthly: string;
  yearly: string;
  items: { label: string; value: string }[];
  totalLabel: string;
  totalValue: string;
  ctaLabel: string;
  highlight?: boolean;
  badge?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    no: 'No. 0001',
    meta: 'Cash · Card · Insurance',
    name: 'Pay as you go',
    desc: 'For occasional visits, priced up front.',
    monthly: '$0',
    yearly: '$0',
    items: [
      { label: 'Written plan & price', value: 'Free' },
      { label: 'Same-week booking', value: 'Yes' },
      { label: 'Brushing coach', value: '1 session' },
    ],
    totalLabel: 'Total',
    totalValue: 'Pay per visit',
    ctaLabel: 'Book a visit',
  },
  {
    no: 'No. 0002',
    meta: 'Billed monthly or yearly',
    name: 'Smile Club',
    desc: 'Everything one adult needs all year.',
    monthly: '$29',
    yearly: '$290',
    items: [
      { label: 'Check-ups & cleans', value: '2 / year' },
      { label: 'X-rays & 3D scans', value: 'Included' },
      { label: 'Other treatments', value: '−15%' },
      { label: 'Emergency slots', value: 'Priority' },
    ],
    totalLabel: 'You save',
    totalValue: '≈ $310 / year',
    ctaLabel: 'Join the club',
    highlight: true,
    badge: 'Most chosen',
  },
  {
    no: 'No. 0003',
    meta: 'Up to 5 people',
    name: 'Family',
    desc: 'Two adults and up to three children.',
    monthly: '$79',
    yearly: '$790',
    items: [
      { label: 'Everything in Club', value: 'All 5' },
      { label: 'Kids under 5', value: 'Free' },
      { label: 'Aligners & whitening', value: '−20%' },
      { label: 'Fluoride & sealants', value: 'Included' },
    ],
    totalLabel: 'You save',
    totalValue: '≈ $980 / year',
    ctaLabel: 'Cover the family',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Do you take new patients?',
    a: 'Yes, every week. Most new patients are seen within five working days, and emergencies the next morning.',
  },
  {
    q: 'Will it hurt?',
    a: 'We use numbing gel before every injection, slow-flow anaesthetic and a raise-your-hand pause rule. Sedation is available for longer or more anxious visits.',
  },
  {
    q: 'Do you work with my insurance?',
    a: 'We accept most major PPO plans and file the claim for you. No insurance? The Smile Club covers routine care for a flat monthly fee.',
  },
  {
    q: 'How early can my child start?',
    a: 'From the first tooth, or by their first birthday. Early visits are short and playful, so the chair is familiar long before any treatment is needed.',
  },
  {
    q: 'Can I pay in instalments?',
    a: 'Treatments over $500 can be spread over 6 to 24 months with no interest. Your written plan shows both the full price and the monthly option.',
  },
];

export const EMERGENCY_ITEMS = [
  { title: 'Broken or chipped tooth', sub: 'Seen within 2 hours' },
  { title: 'Swelling or sharp pain', sub: 'Same-day relief plan' },
  { title: 'Lost crown or filling', sub: 'Temporary fix on the spot' },
];

export const BOOKING_TIMES = ['8:30', '10:00', '11:30', '14:00', '16:30', '18:30'];

export const WAIT_CHART_HEIGHTS = [92, 84, 80, 71, 66, 60, 57, 52, 50, 46, 44, 40];

export interface SymptomZone {
  id: string;
  label: string;
  shortLabel: string;
  fdi: string;
  zoneLabel: string;
  treatment: string;
  duration: string;
  urgency: string;
  urgent?: boolean;
  note: string;
  reassurance: string;
  ctaLabel: string;
  ctaHref: string;
  /** X position (0–100%) on the 16:9 studio dental arch render */
  beamX: number;
  /** Hotspot X/Y coordinates (0–100%) on the 16:9 studio dental arch render */
  cx: number;
  cy: number;
  accent: string;
  effect: 'pulse' | 'shimmer' | 'wave' | 'implant' | 'chill' | 'kids';
}

export const SYMPTOM_ZONES: SymptomZone[] = [
  {
    id: 'toothache',
    label: 'Toothache or throbbing',
    shortLabel: 'Toothache',
    fdi: '#36',
    zoneLabel: 'Lower back molar',
    treatment: 'Same-day relief & rotary RCT',
    duration: '30–45 min',
    urgency: 'Same-day priority',
    urgent: true,
    note: 'A dull ache or sharp throb usually points to deep decay or nerve inflammation inside the root.',
    reassurance: 'We numb the area with gel first and stop the pain in one calm visit.',
    ctaLabel: 'Request urgent slot',
    ctaHref: '#book',
    beamX: 31.5,
    cx: 31.5,
    cy: 58.5,
    accent: '#ff6b7a',
    effect: 'pulse',
  },
  {
    id: 'sensitivity',
    label: 'Hot or cold zing',
    shortLabel: 'Sensitivity',
    fdi: '#23',
    zoneLabel: 'Upper canine edge',
    treatment: 'Enamel seal & desensitizing care',
    duration: '25 min',
    urgency: 'This week',
    note: 'Quick sharp shocks from cold water or chai happen when thin enamel exposes tiny dentin tubules.',
    reassurance: 'A quick protective coating seals the tooth without drilling.',
    ctaLabel: 'Book sensitivity check',
    ctaHref: '#book',
    beamX: 38.5,
    cx: 38.5,
    cy: 41.5,
    accent: '#7de3ec',
    effect: 'chill',
  },
  {
    id: 'whitening',
    label: 'Yellow or stained teeth',
    shortLabel: 'Stains',
    fdi: '#11',
    zoneLabel: 'Upper front enamel',
    treatment: 'Sensitivity-safe teeth whitening',
    duration: '60 min',
    urgency: 'Flexible',
    note: 'Coffee, tea and everyday wear dull enamel over time, even when teeth are completely healthy.',
    reassurance: 'Gentle clinical whitening lifts shade in one sitting with minimal sensitivity.',
    ctaLabel: 'Preview whitening',
    ctaHref: '#whitening',
    beamX: 47,
    cx: 47,
    cy: 39.5,
    accent: '#ffe3a3',
    effect: 'shimmer',
  },
  {
    id: 'gums',
    label: 'Bleeding or sore gums',
    shortLabel: 'Gums',
    fdi: '#24',
    zoneLabel: 'Upper gumline',
    treatment: 'Ultrasonic scaling & gum polish',
    duration: '35 min',
    urgency: 'This week',
    note: 'Pink foam while brushing is usually plaque buildup irritating the soft gum margin.',
    reassurance: 'A gentle warm-water ultrasonic clean calms swelling within days.',
    ctaLabel: 'Book gentle cleaning',
    ctaHref: '#book',
    beamX: 59,
    cx: 59,
    cy: 29,
    accent: '#f5a8c3',
    effect: 'wave',
  },
  {
    id: 'kids',
    label: 'Kids’ cavity or check-up',
    shortLabel: 'Kids’ care',
    fdi: '#75',
    zoneLabel: 'Primary milk molar',
    treatment: 'Playful check-up & sealant',
    duration: '20 min',
    urgency: 'Easy visit',
    note: 'Small spots on milk teeth spread quickly, so catching them early keeps visits short and tear-free.',
    reassurance: 'No scary language — we explain every tool in kid-friendly words.',
    ctaLabel: 'Book kids’ visit',
    ctaHref: '#book',
    beamX: 61.5,
    cx: 61.5,
    cy: 62.5,
    accent: '#b7f0d3',
    effect: 'kids',
  },
  {
    id: 'missing',
    label: 'Missing or cracked tooth',
    shortLabel: 'Missing tooth',
    fdi: '#46',
    zoneLabel: 'Lower arch gap',
    treatment: 'Guided implant or ceramic crown',
    duration: 'Scan + plan',
    urgency: 'Planned visit',
    note: 'Leaving a gap lets neighbouring teeth drift and puts extra bite pressure on the other side.',
    reassurance: 'We map your bone in 3D first so every option and price is clear upfront.',
    ctaLabel: 'Plan implant scan',
    ctaHref: '#book',
    beamX: 68.5,
    cx: 68.5,
    cy: 58.5,
    accent: '#9bd8ff',
    effect: 'implant',
  },
];
