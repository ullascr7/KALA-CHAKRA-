export interface YugaInfo {
  id: 'satya' | 'treta' | 'dvapara' | 'kali';
  name: string;
  sanskritName: string;
  devanagari: string;
  humanYears: number;
  divineYears: number;
  ratioPart: number;
  percentageOfMahayuga: number;
  dharmaPillars: number;
  accentHex: string;
  surfaceTint: string;
  borderTint: string;
  traditionalSymbol: string;
  summary: string;
  characteristics: string[];
  sandhyaNote: string;
}

export interface TimelineStage {
  id: string;
  order: string;
  name: string;
  sanskrit: string;
  durationLabel: string;
  humanYears: number;
  humanYearsFormatted: string;
  positionInCycle: string;
  description: string;
  traditionalConcepts: string[];
  accentColor: string;
}

export interface ConverterUnit {
  id: string;
  label: string;
  sanskrit: string;
  humanYearsMultiplier: number;
  formulaNote: string;
  category: 'Yuga' | 'Mahayuga' | 'Brahma';
  explanationTemplate: (qty: number, totalYears: string) => string;
}

export interface ScaleComparisonItem {
  id: string;
  label: string;
  sublabel: string;
  years: number;
  formattedYears: string;
  log10Value: number;
  category: 'Human' | 'Yuga' | 'Cosmic';
  contextNote: string;
  accentHex: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceReference: string;
}

export interface ReferenceSource {
  id: string;
  title: string;
  sanskritTitle: string;
  tradition: string;
  era: string;
  focus: string;
  details: string;
  keyCitation: string;
}

export const HUMAN_TIME_UNITS = [
  {
    id: 'second',
    name: 'Second',
    sanskrit: 'Kshana / Prana (comparative)',
    relation: 'Base SI unit of human temporal experience',
    seconds: 1,
    traditionalNote:
      'In classical texts like the Surya Siddhanta, 1 Prana (vital breath) equals roughly 4 modern seconds, and 60 Pranas form 1 Vinadi (24 seconds).',
  },
  {
    id: 'minute',
    name: 'Minute',
    sanskrit: '2.5 Vighatikas',
    relation: '60 seconds',
    seconds: 60,
    traditionalNote:
      'Ancient Indian timekeeping grouped breaths and water-clock drops (Ghatika = 24 minutes) rather than 60-second minutes.',
  },
  {
    id: 'hour',
    name: 'Hour',
    sanskrit: '1 Hora / 2.5 Ghatikas',
    relation: '60 minutes · 3,600 seconds',
    seconds: 3_600,
    traditionalNote:
      'Classical astronomy divides a 24-hour day into 30 Muhurtas of 48 minutes each, or 60 Ghatikas of 24 minutes each.',
  },
  {
    id: 'day',
    name: 'Day (Ahoratra)',
    sanskrit: 'अहोरात्र · Day & Night',
    relation: '24 hours · 86,400 seconds',
    seconds: 86_400,
    traditionalNote:
      'Measured from sunrise to sunrise (Savana day) in Panchanga calendars, forming the foundation for human and celestial ratios.',
  },
  {
    id: 'month',
    name: 'Month (Masa)',
    sanskrit: 'मास · Lunar / Solar Month',
    relation: '~29.53 lunar days (30 Tithis) · ~30.44 solar days',
    seconds: 2_629_746,
    traditionalNote:
      'In Puranic cosmology, one human month (two fortnights: Shukla and Krishna Paksha) corresponds to one day and night of the Pitris (ancestors).',
  },
  {
    id: 'year',
    name: 'Year (Varsha)',
    sanskrit: 'वर्ष · Human Solar Year',
    relation: '12 months · 365.25 days · ~31.56 million seconds',
    seconds: 31_557_600,
    traditionalNote:
      'One human solar year (consisting of Uttarayana and Dakshinayana) is defined in Puranic texts as a single day and night (Ahoratra) of the Devas (divine year basis = 360 human years).',
  },
];

export const YUGAS: YugaInfo[] = [
  {
    id: 'satya',
    name: 'Satya Yuga',
    sanskritName: 'Krita Yuga',
    devanagari: 'सत्य युग',
    humanYears: 1_728_000,
    divineYears: 4_800,
    ratioPart: 4,
    percentageOfMahayuga: 40,
    dharmaPillars: 4,
    accentHex: '#F5D061',
    surfaceTint: 'rgba(245, 208, 97, 0.08)',
    borderTint: 'rgba(245, 208, 97, 0.35)',
    traditionalSymbol: 'Four Pillars of Dharma · Golden Age of Truth',
    summary:
      'The first and longest age of a Mahayuga, characterized in Puranic literature by harmony, clarity of consciousness, and adherence to cosmic order (Rta and Dharma).',
    characteristics: [
      '4,800 divine years (4,000 main + 400 dawn + 400 twilight) × 360 = 1,728,000 human years',
      'Represents 40% (4/10) of a complete Mahayuga cycle',
      'Traditionally symbolized as Dharma standing firmly on all four legs',
    ],
    sandhyaNote: 'Includes 400 divine years of Sandhya (dawn) and 400 of Sandhyamsa (dusk).',
  },
  {
    id: 'treta',
    name: 'Treta Yuga',
    sanskritName: 'Treta Yuga',
    devanagari: 'त्रेता युग',
    humanYears: 1_296_000,
    divineYears: 3_600,
    ratioPart: 3,
    percentageOfMahayuga: 30,
    dharmaPillars: 3,
    accentHex: '#E09F5A',
    surfaceTint: 'rgba(224, 159, 90, 0.08)',
    borderTint: 'rgba(224, 159, 90, 0.35)',
    traditionalSymbol: 'Three Pillars of Dharma · Age of Ritual & Duty',
    summary:
      'The second age, spanning three-quarters the duration of Satya Yuga. Traditional narratives associate it with the rise of structured sacred rituals (Yajna) and royal dharma.',
    characteristics: [
      '3,600 divine years (3,000 main + 300 dawn + 300 twilight) × 360 = 1,296,000 human years',
      'Represents 30% (3/10) of a complete Mahayuga cycle',
      'Traditionally symbolized by Dharma supported on three pillars',
    ],
    sandhyaNote: 'Includes 300 divine years of Sandhya (dawn) and 300 of Sandhyamsa (dusk).',
  },
  {
    id: 'dvapara',
    name: 'Dvapara Yuga',
    sanskritName: 'Dvapara Yuga',
    devanagari: 'द्वापर युग',
    humanYears: 864_000,
    divineYears: 2_400,
    ratioPart: 2,
    percentageOfMahayuga: 20,
    dharmaPillars: 2,
    accentHex: '#A78BFA',
    surfaceTint: 'rgba(167, 139, 250, 0.08)',
    borderTint: 'rgba(167, 139, 250, 0.35)',
    traditionalSymbol: 'Two Pillars of Dharma · Age of Duality & Inquiry',
    summary:
      'The third age, half the length of Satya Yuga. Classical texts describe the division of Vedic knowledge into four Vedas to preserve wisdom amidst growing complexity.',
    characteristics: [
      '2,400 divine years (2,000 main + 200 dawn + 200 twilight) × 360 = 864,000 human years',
      'Represents 20% (2/10) of a complete Mahayuga cycle',
      'Traditionally symbolized by Dharma standing on two pillars',
    ],
    sandhyaNote: 'Includes 200 divine years of Sandhya (dawn) and 200 of Sandhyamsa (dusk).',
  },
  {
    id: 'kali',
    name: 'Kali Yuga',
    sanskritName: 'Kali Yuga',
    devanagari: 'कलियुग',
    humanYears: 432_000,
    divineYears: 1_200,
    ratioPart: 1,
    percentageOfMahayuga: 10,
    dharmaPillars: 1,
    accentHex: '#E87352',
    surfaceTint: 'rgba(232, 115, 82, 0.08)',
    borderTint: 'rgba(232, 115, 82, 0.35)',
    traditionalSymbol: 'One Pillar of Dharma · Present Age of Strife & Awakening',
    summary:
      'The fourth and shortest age in the 4:3:2:1 sequence. In traditional Hindu calendrical reckoning, the present era is counted within Kali Yuga, before renewal returns to Satya Yuga.',
    characteristics: [
      '1,200 divine years (1,000 main + 100 dawn + 100 twilight) × 360 = 432,000 human years',
      'Represents 10% (1/10) of a complete Mahayuga cycle',
      'Traditionally symbolized by Dharma balancing on a single pillar',
    ],
    sandhyaNote: 'Includes 100 divine years of Sandhya (dawn) and 100 of Sandhyamsa (dusk).',
  },
];

export const MAHAYUGA_YEARS = 4_320_000;
export const KALPA_YEARS = 4_320_000_000;
export const BRAHMA_AHORATRA_YEARS = 8_640_000_000;
export const BRAHMA_YEAR_YEARS = 3_110_400_000_000;
export const BRAHMA_LIFESPAN_YEARS = 311_040_000_000_000;

export const BRAHMA_TIME_STEPS = [
  {
    id: 'mahayuga',
    title: '1 Mahayuga (Chaturyuga)',
    sanskrit: 'महायुग',
    valueText: '4,320,000 human years',
    shortText: '4.32 Million Years',
    formula: 'Satya (1.728M) + Treta (1.296M) + Dvapara (0.864M) + Kali (0.432M)',
    explanation:
      'One complete four-age cycle totaling 12,000 divine years (4,800 + 3,600 + 2,400 + 1,200), multiplied by 360 human years per divine year.',
  },
  {
    id: 'kalpa-day',
    title: "1 Day of Brahma (Kalpa)",
    sanskrit: 'कल्प · ब्रह्मा का दिन',
    valueText: '4,320,000,000 human years',
    shortText: '4.32 Billion Years',
    formula: '1,000 Mahayugas × 4,320,000 human years',
    explanation:
      'One cosmic day of manifestation during which 14 Manvantaras unfold. At the end of each Kalpa, relative cosmic dissolution (Naimittika Pralaya) occurs.',
  },
  {
    id: 'kalpa-night',
    title: "1 Night of Brahma",
    sanskrit: 'ब्रह्मा की रात्रि',
    valueText: '4,320,000,000 human years',
    shortText: '4.32 Billion Years',
    formula: '1,000 Mahayugas (latent unmanifest state)',
    explanation:
      'Equal in length to Brahma’s day. Manifest worlds rest in unmanifest potentiality until the dawn of the next Kalpa.',
  },
  {
    id: 'brahma-ahoratra',
    title: '1 Full Day & Night of Brahma',
    sanskrit: 'ब्रह्मा का अहोरात्र',
    valueText: '8,640,000,000 human years',
    shortText: '8.64 Billion Years',
    formula: '4.32 Billion (Day) + 4.32 Billion (Night)',
    explanation:
      'A complete 24-hour cycle in Brahma’s cosmic reckoning, encompassing 2,000 Mahayugas.',
  },
  {
    id: 'brahma-year',
    title: '1 Brahma Year',
    sanskrit: 'ब्रह्म वर्ष',
    valueText: '3,110,400,000,000 human years',
    shortText: '3.1104 Trillion Years',
    formula: '360 Full Days & Nights × 8,640,000,000 human years',
    explanation:
      'Following the traditional 360-day cosmic year structure, 360 cycles of Brahma’s day and night form one year of Brahma.',
  },
  {
    id: 'brahma-lifespan',
    title: "Brahma's Lifespan (Mahakalpa / Para)",
    sanskrit: 'महाकल्प · पर',
    valueText: '311,040,000,000,000 human years',
    shortText: '311.04 Trillion Years',
    formula: '100 Brahma Years × 3,110,400,000,000 human years',
    explanation:
      'Known as a Para (or Mahakalpa). Two halves of 50 Brahma years each are called Parardha. Upon its completion, Prakritika Pralaya dissolves elemental creation back into primordial Prakriti.',
  },
];

export const CONVERTER_UNITS: ConverterUnit[] = [
  {
    id: 'kali_yuga',
    label: 'Kali Yuga',
    sanskrit: 'कलियुग',
    humanYearsMultiplier: 432_000,
    formulaNote: 'Quantity × 432,000 human years (1,200 divine years × 360)',
    category: 'Yuga',
    explanationTemplate: (qty, total) =>
      `${qty} Kali Yuga${qty === 1 ? '' : 's'} represents ${qty} final tenth${qty === 1 ? '' : 's'} of a Mahayuga cycle, totaling ${total} human years.`,
  },
  {
    id: 'dvapara_yuga',
    label: 'Dvapara Yuga',
    sanskrit: 'द्वापर युग',
    humanYearsMultiplier: 864_000,
    formulaNote: 'Quantity × 864,000 human years (2 × Kali Yuga)',
    category: 'Yuga',
    explanationTemplate: (qty, total) =>
      `${qty} Dvapara Yuga${qty === 1 ? '' : 's'} spans ${qty * 2}× the length of Kali Yuga, equaling ${total} human years.`,
  },
  {
    id: 'treta_yuga',
    label: 'Treta Yuga',
    sanskrit: 'त्रेता युग',
    humanYearsMultiplier: 1_296_000,
    formulaNote: 'Quantity × 1,296,000 human years (3 × Kali Yuga)',
    category: 'Yuga',
    explanationTemplate: (qty, total) =>
      `${qty} Treta Yuga${qty === 1 ? '' : 's'} spans ${qty * 3}× the duration of Kali Yuga, totaling ${total} human years.`,
  },
  {
    id: 'satya_yuga',
    label: 'Satya Yuga',
    sanskrit: 'सत्य युग',
    humanYearsMultiplier: 1_728_000,
    formulaNote: 'Quantity × 1,728,000 human years (4 × Kali Yuga)',
    category: 'Yuga',
    explanationTemplate: (qty, total) =>
      `${qty} Satya Yuga${qty === 1 ? '' : 's'} is the longest individual Yuga (40% of a Mahayuga), equaling ${total} human years.`,
  },
  {
    id: 'mahayuga',
    label: 'Mahayuga (Chaturyuga)',
    sanskrit: 'महायुग',
    humanYearsMultiplier: 4_320_000,
    formulaNote: 'Quantity × 4,320,000 human years (Satya + Treta + Dvapara + Kali)',
    category: 'Mahayuga',
    explanationTemplate: (qty, total) =>
      `${qty} complete Mahayuga${qty === 1 ? '' : 's'} combines all four Yugas (4:3:2:1), equaling ${total} human years.`,
  },
  {
    id: 'brahma_day',
    label: "Brahma's Day (Kalpa)",
    sanskrit: 'कल्प (ब्रह्मा का दिन)',
    humanYearsMultiplier: 4_320_000_000,
    formulaNote: 'Quantity × 1,000 Mahayugas × 4,320,000 human years',
    category: 'Brahma',
    explanationTemplate: (qty, total) =>
      `${qty} Kalpa${qty === 1 ? '' : 's'} (Day${qty === 1 ? '' : 's'} of Brahma) spans ${qty * 1000} Mahayugas, totaling ${total} human years.`,
  },
  {
    id: 'brahma_night',
    label: "Brahma's Night",
    sanskrit: 'ब्रह्मा की रात्रि',
    humanYearsMultiplier: 4_320_000_000,
    formulaNote: 'Quantity × 1,000 Mahayugas × 4,320,000 human years (Unmanifest phase)',
    category: 'Brahma',
    explanationTemplate: (qty, total) =>
      `${qty} Night${qty === 1 ? '' : 's'} of Brahma matches the duration of Brahma's Day (${total} human years) during cosmic quiescence.`,
  },
  {
    id: 'brahma_year',
    label: "Brahma's Year",
    sanskrit: 'ब्रह्म वर्ष',
    humanYearsMultiplier: 3_110_400_000_000,
    formulaNote: 'Quantity × 360 Brahma Days & Nights × 8,640,000,000 human years',
    category: 'Brahma',
    explanationTemplate: (qty, total) =>
      `${qty} Brahma Year${qty === 1 ? '' : 's'} encompasses ${qty * 360} full cycles of creation and dissolution (day and night), equaling ${total} human years.`,
  },
  {
    id: 'brahma_lifetime',
    label: "Brahma's Lifetime (Para)",
    sanskrit: 'पर / महाकल्प',
    humanYearsMultiplier: 311_040_000_000_000,
    formulaNote: 'Quantity × 100 Brahma Years × 3,110,400,000,000 human years',
    category: 'Brahma',
    explanationTemplate: (qty, total) =>
      `${qty} complete Lifetime${qty === 1 ? '' : 's'} of Brahma spans ${qty * 100} Brahma years (${qty * 72_000} Kalpas of day/night halves), totaling ${total} human years.`,
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 'stage-satya',
    order: '01',
    name: 'Satya Yuga',
    sanskrit: 'सत्य युग (कृत युग)',
    durationLabel: '4,800 Divine Years',
    humanYears: 1_728_000,
    humanYearsFormatted: '1,728,000 human years',
    positionInCycle: '1st of 4 Yugas · 40% of one Mahayuga',
    description:
      'The inaugural golden epoch of a Mahayuga. Puranic tradition describes humanity as deeply aligned with cosmic truth (Satya) and contemplation, with Dharma standing complete on all four pillars.',
    traditionalConcepts: ['Four Pillars of Dharma', 'Krita Yuga', '400 + 4,000 + 400 divine years'],
    accentColor: '#F5D061',
  },
  {
    id: 'stage-treta',
    order: '02',
    name: 'Treta Yuga',
    sanskrit: 'त्रेता युग',
    durationLabel: '3,600 Divine Years',
    humanYears: 1_296_000,
    humanYearsFormatted: '1,296,000 human years',
    positionInCycle: '2nd of 4 Yugas · 30% of one Mahayuga',
    description:
      'Named after the triad (Treta), this era sees Dharma resting on three pillars. Traditional accounts emphasize disciplined sacred rituals (Yajna), social order, and heroic ethical ideals.',
    traditionalConcepts: ['Three Pillars of Dharma', 'Sacred Yajna', '300 + 3,000 + 300 divine years'],
    accentColor: '#E09F5A',
  },
  {
    id: 'stage-dvapara',
    order: '03',
    name: 'Dvapara Yuga',
    sanskrit: 'द्वापर युग',
    durationLabel: '2,400 Divine Years',
    humanYears: 864_000,
    humanYearsFormatted: '864,000 human years',
    positionInCycle: '3rd of 4 Yugas · 20% of one Mahayuga',
    description:
      'Meaning "two-fold" or duality, Dvapara marks the era when Dharma rests on two pillars. According to Puranic tradition, Sage Vyasa organized the Vedas into four branches during this period.',
    traditionalConcepts: ['Two Pillars of Dharma', 'Codification of the Vedas', '200 + 2,000 + 200 divine years'],
    accentColor: '#A78BFA',
  },
  {
    id: 'stage-kali',
    order: '04',
    name: 'Kali Yuga',
    sanskrit: 'कलियुग',
    durationLabel: '1,200 Divine Years',
    humanYears: 432_000,
    humanYearsFormatted: '432,000 human years',
    positionInCycle: '4th of 4 Yugas · 10% of one Mahayuga',
    description:
      'The concluding and shortest age of the four-Yuga cycle, characterized by rapid change, moral testing, and the single surviving pillar of Dharma—truthfulness and compassion.',
    traditionalConcepts: ['One Pillar of Dharma', 'Traditional Epoch 3102 BCE start', '100 + 1,000 + 100 divine years'],
    accentColor: '#E87352',
  },
  {
    id: 'stage-mahayuga',
    order: '05',
    name: 'Mahayuga',
    sanskrit: 'महायुग (चतुर्युग)',
    durationLabel: '12,000 Divine Years',
    humanYears: 4_320_000,
    humanYearsFormatted: '4,320,000 human years',
    positionInCycle: '1/1,000th of a Kalpa (Day of Brahma)',
    description:
      'Also called Chaturyuga, one Mahayuga unites Satya, Treta, Dvapara, and Kali Yuga into a single grand cycle of 4.32 million human years. 71 Mahayugas approximate one Manvantara.',
    traditionalConcepts: ['4:3:2:1 Ratio', 'Chaturyuga', '71 Mahayugas ≈ 1 Manvantara'],
    accentColor: '#D4AF37',
  },
  {
    id: 'stage-kalpa',
    order: '06',
    name: 'Kalpa (Day of Brahma)',
    sanskrit: 'कल्प',
    durationLabel: '1,000 Mahayugas',
    humanYears: 4_320_000_000,
    humanYearsFormatted: '4,320,000,000 human years',
    positionInCycle: '1 Daytime Half of Brahma’s Full Day-Night Cycle',
    description:
      'Spanning 4.32 billion human years, a Kalpa is one waking Day of Brahma, containing 14 Manvantaras (cosmic administrative eras). At dusk, Brahma’s Night begins for another 4.32 billion years.',
    traditionalConcepts: ['14 Manvantaras', 'Naimittika Pralaya at Dusk', 'Shveta-Varaha Kalpa (current)'],
    accentColor: '#60A5FA',
  },
  {
    id: 'stage-brahma-lifetime',
    order: '07',
    name: "Brahma's Lifetime",
    sanskrit: 'पर / महाकल्प (100 ब्रह्म वर्ष)',
    durationLabel: '100 Brahma Years',
    humanYears: 311_040_000_000_000,
    humanYearsFormatted: '311,040,000,000,000 human years',
    positionInCycle: 'Complete 100-Year Macrocosmic Span (Para)',
    description:
      'Consisting of 36,000 Brahma Days and 36,000 Brahma Nights (100 × 360 full cycles), totaling 311.04 trillion human years. Upon its close, Prakritika Pralaya returns all elements to unmanifest stillness before a new cosmic cycle.',
    traditionalConcepts: ['Para & Parardha', '36,000 Kalpa Days + Nights', 'Prakritika Pralaya'],
    accentColor: '#F472B6',
  },
];

export const SCALE_COMPARISON_ITEMS: ScaleComparisonItem[] = [
  {
    id: 'year_1',
    label: '1 Human Year',
    sublabel: 'One Earth orbit around the Sun',
    years: 1,
    formattedYears: '1 year',
    log10Value: 0,
    category: 'Human',
    contextNote: 'The baseline rhythm of seasons, agriculture, and human memory.',
    accentHex: '#94A3B8',
  },
  {
    id: 'year_100',
    label: '100 Human Years',
    sublabel: 'A complete human century',
    years: 100,
    formattedYears: '100 years',
    log10Value: 2,
    category: 'Human',
    contextNote: 'Roughly one full maximum human lifespan (Shatayu in Vedic thought).',
    accentHex: '#CBD5E1',
  },
  {
    id: 'year_1000',
    label: '1,000 Human Years',
    sublabel: 'A millennium of civilizations',
    years: 1_000,
    formattedYears: '1,000 years',
    log10Value: 3,
    category: 'Human',
    contextNote: 'Empires rise and transform; languages evolve across ~40 generations.',
    accentHex: '#38BDF8',
  },
  {
    id: 'kali_yuga',
    label: '1 Kali Yuga',
    sublabel: '1,200 divine years',
    years: 432_000,
    formattedYears: '432,000 years',
    log10Value: Math.log10(432_000),
    category: 'Yuga',
    contextNote: '432× longer than an entire millennium—yet only 10% of a single Mahayuga.',
    accentHex: '#E87352',
  },
  {
    id: 'mahayuga',
    label: '1 Mahayuga',
    sublabel: 'All four Yugas combined',
    years: 4_320_000,
    formattedYears: '4,320,000 years',
    log10Value: Math.log10(4_320_000),
    category: 'Yuga',
    contextNote: 'Ten Kali Yugas in span; 4.32 million human years.',
    accentHex: '#F5D061',
  },
  {
    id: 'brahma_day',
    label: '1 Day of Brahma (Kalpa)',
    sublabel: '1,000 Mahayugas',
    years: 4_320_000_000,
    formattedYears: '4,320,000,000 years',
    log10Value: Math.log10(4_320_000_000),
    category: 'Cosmic',
    contextNote: '4.32 billion human years—comparable in order of magnitude to planetary timescales.',
    accentHex: '#A78BFA',
  },
  {
    id: 'brahma_lifetime',
    label: "Brahma's Lifetime",
    sublabel: '100 Brahma years (Para)',
    years: 311_040_000_000_000,
    formattedYears: '311,040,000,000,000 years',
    log10Value: Math.log10(311_040_000_000_000),
    category: 'Cosmic',
    contextNote: '311.04 trillion human years—over 311 billion millennia.',
    accentHex: '#D4AF37',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Yuga Ratios',
    question: 'What is the traditional numerical ratio among the durations of Satya, Treta, Dvapara, and Kali Yuga?',
    options: ['4 : 3 : 2 : 1', '5 : 4 : 3 : 2', '1 : 2 : 3 : 4', '10 : 5 : 2 : 1'],
    correctIndex: 0,
    explanation:
      'In Puranic and Siddhantic cosmology, the four Yugas follow a descending 4:3:2:1 ratio (1,728,000 : 1,296,000 : 864,000 : 432,000 human years), mirroring the four symbolic pillars of Dharma.',
    sourceReference: 'Vishnu Purana 1.3 & Surya Siddhanta 1.15–17',
  },
  {
    id: 2,
    topic: 'Mahayuga',
    question: 'How many human years constitute one complete Mahayuga (Chaturyuga)?',
    options: ['432,000 years', '4,320,000 years', '43,200,000 years', '4,320,000,000 years'],
    correctIndex: 1,
    explanation:
      'Summing Satya (1,728,000), Treta (1,296,000), Dvapara (864,000), and Kali (432,000) yields exactly 4,320,000 human years (12,000 divine years).',
    sourceReference: 'Bhagavata Purana 3.11.19',
  },
  {
    id: 3,
    topic: 'Divine Years',
    question: 'In traditional Puranic calculations, how many human years equal one "Divine Year" (Deva Varsha)?',
    options: ['12 human years', '100 human years', '360 human years', '1,000 human years'],
    correctIndex: 2,
    explanation:
      'One human year is considered one day and night of the Devas. Multiplied by 360 days in a traditional cosmic year, 1 divine year equals 360 human years.',
    sourceReference: 'Surya Siddhanta 1.13 & Manusmriti 1.67–71',
  },
  {
    id: 4,
    topic: 'Kalpa',
    question: 'How many Mahayugas make up one Day of Brahma, known as a Kalpa?',
    options: ['14 Mahayugas', '360 Mahayugas', '1,000 Mahayugas', '10,000 Mahayugas'],
    correctIndex: 2,
    explanation:
      'A Kalpa (1 Day of Brahma) equals 1,000 Mahayugas, or 4,320,000,000 (4.32 billion) human years.',
    sourceReference: 'Bhagavata Purana 3.11.22 & Bhagavad Gita 8.17',
  },
  {
    id: 5,
    topic: 'Brahma Day & Night',
    question: 'What is the combined duration of one full Day and Night (Ahoratra) of Brahma in human years?',
    options: ['4.32 billion human years', '8.64 billion human years', '3.11 trillion human years', '311.04 trillion human years'],
    correctIndex: 1,
    explanation:
      'Brahma’s Day (4.32 billion years) plus Brahma’s Night (4.32 billion years) equals 8.64 billion human years (2,000 Mahayugas).',
    sourceReference: 'Vishnu Purana 1.3.15–18',
  },
  {
    id: 6,
    topic: "Brahma's Lifespan",
    question: "How many Brahma years make up Brahma's complete lifespan (a Para or Mahakalpa)?",
    options: ['10 Brahma years', '100 Brahma years', '360 Brahma years', '1,000 Brahma years'],
    correctIndex: 1,
    explanation:
      "Brahma's full lifespan is 100 Brahma years (each of 360 full day-night cycles), equaling 311,040,000,000,000 (311.04 trillion) human years.",
    sourceReference: 'Bhagavata Purana 3.11.33–38',
  },
  {
    id: 7,
    topic: 'Satya Yuga',
    question: 'Which Yuga accounts for 40% of a Mahayuga and lasts 1,728,000 human years?',
    options: ['Kali Yuga', 'Dvapara Yuga', 'Treta Yuga', 'Satya (Krita) Yuga'],
    correctIndex: 3,
    explanation:
      'Satya Yuga (also called Krita Yuga) lasts 4,800 divine years × 360 = 1,728,000 human years, which is 40% of a 4,320,000-year Mahayuga.',
    sourceReference: 'Manusmriti 1.69',
  },
  {
    id: 8,
    topic: 'Vishnu Symbolism',
    question: 'In traditional iconography, what does Vishnu resting on the serpent Ananta Shesha symbolize?',
    options: [
      'A strict 10-second unit of astronomical measurement',
      'Preservation, cosmic balance, and timelessness supporting cyclical worlds',
      'The mechanical gear ratio of ancient water clocks',
      'The destruction of all celestial orbits',
    ],
    correctIndex: 1,
    explanation:
      'Ananta means "endless" and Shesha means "remainder"—symbolizing timeless continuity and the sustaining cosmic balance across cycles of manifestation and rest.',
    sourceReference: 'Puranic Cosmological Iconography (Vishnu Purana)',
  },
  {
    id: 9,
    topic: 'Shiva Nataraja',
    question: 'In the symbolism of Shiva Nataraja, what do the Damaru (drum) and Agni (flame) represent together?',
    options: [
      'Creation’s rhythmic pulse and transformative dissolution in an ongoing cosmic cycle',
      'Solar eclipses and lunar tides exclusively',
      'Fixed linear time with an absolute beginning and end',
      'Agricultural harvest seasons',
    ],
    correctIndex: 0,
    explanation:
      'The Damaru held in Nataraja’s upper right hand evokes the primordial rhythmic vibration of creation, while the flame in the upper left hand signifies transformative dissolution—showing renewal and dissolution as inseparable.',
    sourceReference: 'Shaiva Siddhanta & Classical Iconography',
  },
  {
    id: 10,
    topic: 'Vishnu & Shiva Roles',
    question: 'Why does traditional Indian cosmology NOT assign separate numerical clock units to Vishnu or Shiva?',
    options: [
      'Because those texts were lost before the 20th century',
      'Because numerical units belong to cosmological time frameworks (like Yugas & Kalpas), while Brahma, Vishnu, and Shiva signify cosmic principles',
      'Because only Kali Yuga had numbers',
      'Because Vishnu and Shiva only appear in modern science',
    ],
    correctIndex: 1,
    explanation:
      'The numerical frameworks (Yugas, Manvantaras, Kalpas, Brahma’s lifespan) structure cosmological timekeeping, whereas Brahma (creation), Vishnu (preservation), and Shiva (transformation) represent overarching metaphysical and cosmic principles.',
    sourceReference: 'Indian Knowledge Systems Comparative Framework',
  },
  {
    id: 11,
    topic: 'Manvantaras',
    question: 'Approximately how many Manvantaras (cosmic epochs of a Manu) occur within a single Kalpa?',
    options: ['4 Manvantaras', '7 Manvantaras', '14 Manvantaras', '100 Manvantaras'],
    correctIndex: 2,
    explanation:
      'One Kalpa (1,000 Mahayugas) encompasses 14 Manvantaras (each ~71 Mahayugas) along with 15 transitional junctions (Sandhyas), totaling 1,000 Mahayugas.',
    sourceReference: 'Surya Siddhanta 1.18–19 & Vishnu Purana 1.3',
  },
  {
    id: 12,
    topic: 'Epistemology',
    question: 'How should traditional Puranic cosmic timescales be understood alongside modern astrophysics?',
    options: [
      'As traditional philosophical and calendrical frameworks distinct from empirical astrophysical measurements',
      'As identical to GPS satellite atomic clock readings',
      'As strictly literal geological radiometric dates',
      'As unrelated to ancient Indian astronomy',
    ],
    correctIndex: 0,
    explanation:
      'Academic scholarship distinguishes traditional Puranic/Siddhantic cosmological frameworks—which express philosophical vastness and calendrical cycles—from modern empirical astrophysics (e.g., ~13.8 billion years for the observable universe).',
    sourceReference: 'History of Indian Astronomy Scholarship',
  },
];

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: 'bhagavata',
    title: 'Bhagavata Purana (Srimad Bhagavatam)',
    sanskritTitle: 'श्रीमद्भागवत महापुराण',
    tradition: 'Puranic Tradition',
    era: 'Classical Compilation (c. 1st Millennium CE)',
    focus: 'Divisions of Time from Paramanu to Brahma’s Para',
    details:
      'Canto 3, Chapters 11 and 12 systematically lay out atomic time (Paramanu, Truti, Nimesha), human months and years, the 4:3:2:1 Yuga proportions, Manvantaras, Kalpas, and Brahma’s 100-year lifespan.',
    keyCitation: 'Bhagavata Purana 3.11.1–39',
  },
  {
    id: 'vishnu-purana',
    title: 'Vishnu Purana',
    sanskritTitle: 'विष्णु पुराण',
    tradition: 'Puranic Tradition',
    era: 'Classical Era (c. 4th–5th Century CE)',
    focus: 'Kala as Cosmic Principle, Kalpa & Pralaya Cycles',
    details:
      'Book 1, Chapter 3 describes time (Kala) as an eternal aspect linking unmanifest nature and manifest worlds, detailing 1,000 Mahayugas per Kalpa and the cyclic rhythm of Naimittika and Prakritika dissolution.',
    keyCitation: 'Vishnu Purana 1.3.1–26; Book 6.3–4',
  },
  {
    id: 'surya-siddhanta',
    title: 'Surya Siddhanta',
    sanskritTitle: 'सूर्य सिद्धान्त',
    tradition: 'Siddhantic Mathematical Astronomy',
    era: 'Classical Astronomical Treatise (c. 4th–8th Century CE strata)',
    focus: 'Planetary Mean Motions & Astronomical Epoch Reckoning',
    details:
      'Chapter 1 (Madhyamadhikara) defines sidereal time units (Prana, Vinadi, Ghatika, Ahoratra) and uses the 4,320,000-year Mahayuga and 4.32-billion-year Kalpa as vast common multiples for planetary conjunction calculations.',
    keyCitation: 'Surya Siddhanta 1.10–24',
  },
  {
    id: 'academic-context',
    title: 'Historical & Comparative Astronomy Scholarship',
    sanskritTitle: 'Indian Knowledge Systems Research',
    tradition: 'Academic & Indological Scholarship',
    era: 'Modern Historiography',
    focus: 'Distinguishing Sacred Cosmology, Mathematical Astronomy, and Modern Science',
    details:
      'Historians of science (such as David Pingree, B.V. Subbarayappa, and Kim Plofker) document how Indian astronomers adopted and refined Kalpa-scale integer cycles to compute planetary mean longitudes without fractional drift, while keeping Puranic philosophical symbolism distinct from modern empirical cosmology.',
    keyCitation: 'Plofker (2009) Mathematics in India; Subbarayappa (2008) Tradition of Astronomy in India',
  },
];
