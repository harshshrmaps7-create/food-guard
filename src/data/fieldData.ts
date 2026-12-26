export type CropId = 'tomato' | 'rice' | 'wheat' | 'maize' | 'banana' | 'soybean';
export type PlantPartId = 'leaves' | 'stem' | 'fruit' | 'roots';
export type SymptomId =
  | 'water-soaked'
  | 'diamond'
  | 'orange-pustules'
  | 'tan-cigar'
  | 'yellow-skirt'
  | 'tan-underside';

export type NavView = 'identifier' | 'diseases' | 'crops' | 'prevention' | 'expert';

export type RiskLevel = 'Spreads Fast' | 'High Risk' | 'Medium Risk';

export interface DiseaseInfo {
  id: SymptomId;
  crop: CropId;
  cropLabel: string;
  title: string;
  meta: RiskLevel;
  temp: string;
  image: string;
  imageAlt: string;
  symptomTitle: string;
  symptomSub: string;
  summary: string;
  immediate: string;
  treatment: string;
  prevention: string;
  spreadNote: string;
  affectedParts: PlantPartId[];
  partNotes: Record<PlantPartId, string>;
  detailedSummary: string;
  scientificName: string;
  seasonPeak: string;
}

export interface PlantPartInfo {
  id: PlantPartId;
  buttonLabel: string;
  displayLabel: string;
  stepHeading: string;
}

export interface CropInfo {
  id: CropId;
  label: string;
  defaultSymptom: SymptomId;
  mainDisease: string;
  riskWindow: string;
  checkPart: string;
  tip: string;
}

export interface PreventionItem {
  id: string;
  stage: 'Daily Checks' | 'Water & Spacing' | 'Seeds & Soil' | 'Season End';
  title: string;
  detail: string;
}

export interface ExpertFaq {
  id: string;
  question: string;
  answer: string;
}

export const PLANT_PARTS: PlantPartInfo[] = [
  { id: 'leaves', buttonLabel: 'Leaves', displayLabel: 'Leaves', stepHeading: '3. Leaf Sign' },
  { id: 'stem', buttonLabel: 'Stem', displayLabel: 'Stem / Stalk', stepHeading: '3. Stem Sign' },
  { id: 'fruit', buttonLabel: 'Fruit', displayLabel: 'Fruit / Grain', stepHeading: '3. Fruit Sign' },
  { id: 'roots', buttonLabel: 'Roots', displayLabel: 'Roots / Base', stepHeading: '3. Root Sign' },
];

export const DISEASES: Record<SymptomId, DiseaseInfo> = {
  'water-soaked': {
    id: 'water-soaked',
    crop: 'tomato',
    cropLabel: 'Tomato',
    title: 'Late Blight',
    meta: 'Spreads Fast',
    temp: '15°C–22°C',
    image: '/src/assets/images/disease_late_blight_1798280763170.jpg',
    imageAlt: 'Tomato leaf showing dark wet late blight blotches with white fuzz along the edges',
    symptomTitle: 'Dark wet spots',
    symptomSub: 'White fuzz under',
    summary: 'Dark wet spots',
    immediate: 'Remove sick leaves',
    treatment: 'Spray copper mix',
    prevention: 'Keep leaves dry',
    spreadNote: 'Moves quickly in cool, wet, and foggy weather. Act the same day you spot it.',
    affectedParts: ['leaves', 'stem', 'fruit'],
    partNotes: {
      leaves: 'Dark wet spots',
      stem: 'Dark brown wet streaks on stems',
      fruit: 'Firm brown greasy blotches on fruit',
      roots: 'Rare on roots; check lower leaves first',
    },
    detailedSummary:
      'Water-soaked dark green to brown spots expand fast across leaves in cool damp air. A fine white fuzz often forms on the underside in the early morning.',
    scientificName: 'Phytophthora infestans',
    seasonPeak: 'Cool wet mornings',
  },
  diamond: {
    id: 'diamond',
    crop: 'rice',
    cropLabel: 'Rice',
    title: 'Rice Blast',
    meta: 'High Risk',
    temp: '24°C–28°C',
    image: '/src/assets/images/disease_rice_blast_1798280763559.jpg',
    imageAlt: 'Rice leaf showing gray diamond-shaped blast spots with dark brown borders',
    symptomTitle: 'Gray diamond spots',
    symptomSub: 'Dark brown edges',
    summary: 'Gray diamond spots',
    immediate: 'Drain extra water',
    treatment: 'Spray Tricyclazole mix',
    prevention: 'Use strong seeds',
    spreadNote: 'Spores spread fast on wind when fields stay overly wet with heavy nitrogen.',
    affectedParts: ['leaves', 'stem', 'fruit'],
    partNotes: {
      leaves: 'Gray diamond spots',
      stem: 'Dark brown rings near stalk nodes',
      fruit: 'Empty white heads or rotten neck',
      roots: 'Usually starts on leaves, not roots',
    },
    detailedSummary:
      'Spindle- or diamond-shaped spots with pale gray centers and dark brown rims merge and dry out young leaves. Checking the neck below the grain head protects yield.',
    scientificName: 'Magnaporthe oryzae',
    seasonPeak: 'Warm humid nights',
  },
  'orange-pustules': {
    id: 'orange-pustules',
    crop: 'wheat',
    cropLabel: 'Wheat',
    title: 'Wheat Rust',
    meta: 'High Risk',
    temp: '12°C–20°C',
    image: '/src/assets/images/disease_wheat_rust_1798280763996.jpg',
    imageAlt: 'Wheat leaf covered with linear rows of orange-yellow dusty rust pustules',
    symptomTitle: 'Orange dust lines',
    symptomSub: 'Yellow powder rubs',
    summary: 'Orange dust lines',
    immediate: 'Mark rusty rows',
    treatment: 'Spray rust mix',
    prevention: 'Use resistant wheat',
    spreadNote: 'Powdery spores rub off onto fingers and clothes and travel far on morning wind.',
    affectedParts: ['leaves', 'stem', 'fruit'],
    partNotes: {
      leaves: 'Orange dust lines',
      stem: 'Orange-brown blisters along the stalk',
      fruit: 'Dusty orange spots on grain husks',
      roots: 'Rust stays above ground; check blades',
    },
    detailedSummary:
      'Bright yellow-orange dust lines run along leaf veins. Rubbing a leaf with a finger leaves a fine orange stain on your skin.',
    scientificName: 'Puccinia striiformis',
    seasonPeak: 'Cool breezy springs',
  },
  'tan-cigar': {
    id: 'tan-cigar',
    crop: 'maize',
    cropLabel: 'Maize',
    title: 'Maize Blight',
    meta: 'Medium Risk',
    temp: '18°C–27°C',
    image: '/src/assets/images/disease_maize_blight_1798280764283.jpg',
    imageAlt: 'Maize leaf with long cigar-shaped tan-brown blight lesions',
    symptomTitle: 'Long brown spots',
    symptomSub: 'On lower leaves',
    summary: 'Long brown spots',
    immediate: 'Check cob leaves',
    treatment: 'Spray neem oil',
    prevention: 'Plow old stalks',
    spreadNote: 'Often starts on lower leaves after dew or rain and climbs toward the ear leaf.',
    affectedParts: ['leaves', 'stem'],
    partNotes: {
      leaves: 'Long brown spots',
      stem: 'Dry brown husks on lower stalks',
      fruit: 'Watch ear leaf health near the cob',
      roots: 'Begins on old leaves, not roots',
    },
    detailedSummary:
      'Long gray-tan, cigar-shaped lesions form first on lower maize leaves. Protecting the upper ear leaf before tasseling keeps grain filling strong.',
    scientificName: 'Exserohilum turcicum',
    seasonPeak: 'Mild dewy seasons',
  },
  'yellow-skirt': {
    id: 'yellow-skirt',
    crop: 'banana',
    cropLabel: 'Banana',
    title: 'Banana Wilt',
    meta: 'Spreads Fast',
    temp: 'Keep Separate',
    image: '/src/assets/images/disease_banana_wilt_1798280764259.jpg',
    imageAlt: 'Banana plant with bright yellow older leaves drooping around the main stem',
    symptomTitle: 'Yellow drooping leaves',
    symptomSub: 'Old leaves hang',
    summary: 'Yellow old leaves',
    immediate: 'Keep plants apart',
    treatment: 'Dig sick plants',
    prevention: 'Wash muddy boots',
    spreadNote: 'Lives in soil and spreads easily on muddy boots, tools, and shared planting suckers.',
    affectedParts: ['leaves', 'stem', 'roots'],
    partNotes: {
      leaves: 'Yellow old leaves',
      stem: 'Brown streaks inside split base stem',
      fruit: 'Small bunches that ripen uneven',
      roots: 'Dark rotted roots in damp soil',
    },
    detailedSummary:
      'Older outer leaves turn bright yellow from the edges and collapse straight down like a skirt around the trunk. Never move soil from a sick mat.',
    scientificName: 'Fusarium oxysporum',
    seasonPeak: 'Year-round in wet soil',
  },
  'tan-underside': {
    id: 'tan-underside',
    crop: 'soybean',
    cropLabel: 'Soybean',
    title: 'Soybean Rust',
    meta: 'High Risk',
    temp: '20°C–29°C',
    image: '/src/assets/images/disease_soybean_rust_1798280764505.jpg',
    imageAlt: 'Underside of a soybean leaf showing small reddish-brown raised rust bumps',
    symptomTitle: 'Red leaf bumps',
    symptomSub: 'Under lower leaves',
    summary: 'Red leaf bumps',
    immediate: 'Pull sick plants',
    treatment: 'Spray neem oil',
    prevention: 'Plant clean seeds',
    spreadNote: 'Starts low inside dense canopies where air stays warm and damp.',
    affectedParts: ['leaves', 'stem'],
    partNotes: {
      leaves: 'Red leaf bumps',
      stem: 'Tiny brown flecks on lower petioles',
      fruit: 'Pods stay small when leaves drop early',
      roots: 'Inspect undersides of lower leaves',
    },
    detailedSummary:
      'Tiny reddish-brown to tan raised bumps cluster on the underside of lower leaves. Early checks inside the middle of the row catch outbreaks before pods suffer.',
    scientificName: 'Phakopsora pachyrhizi',
    seasonPeak: 'Warm rainy flowering',
  },
};

export const DISEASE_LIST: DiseaseInfo[] = [
  DISEASES['water-soaked'],
  DISEASES.diamond,
  DISEASES['orange-pustules'],
  DISEASES['tan-cigar'],
  DISEASES['yellow-skirt'],
  DISEASES['tan-underside'],
];

export const CROPS: CropInfo[] = [
  {
    id: 'tomato',
    label: 'Tomato',
    defaultSymptom: 'water-soaked',
    mainDisease: 'Late Blight',
    riskWindow: '15°C–22°C',
    checkPart: 'Lower leaves',
    tip: 'Water the soil base early in the morning so leaves dry before noon.',
  },
  {
    id: 'rice',
    label: 'Rice',
    defaultSymptom: 'diamond',
    mainDisease: 'Rice Blast',
    riskWindow: '24°C–28°C',
    checkPart: 'Leaf blades & neck',
    tip: 'Avoid excess urea fertilizer during cloudy, humid stretches.',
  },
  {
    id: 'wheat',
    label: 'Wheat',
    defaultSymptom: 'orange-pustules',
    mainDisease: 'Wheat Rust',
    riskWindow: '12°C–20°C',
    checkPart: 'Upper leaves',
    tip: 'Walk downwind rows once a week and watch for orange dust on clothes.',
  },
  {
    id: 'maize',
    label: 'Maize',
    defaultSymptom: 'tan-cigar',
    mainDisease: 'Maize Blight',
    riskWindow: '18°C–27°C',
    checkPart: 'Lower & cob leaves',
    tip: 'Rotate with legumes and bury old corn stalks after harvest.',
  },
  {
    id: 'banana',
    label: 'Banana',
    defaultSymptom: 'yellow-skirt',
    mainDisease: 'Banana Wilt',
    riskWindow: 'Keep Separate',
    checkPart: 'Old leaves & base',
    tip: 'Clean knives and muddy boots before stepping into healthy rows.',
  },
  {
    id: 'soybean',
    label: 'Soybean',
    defaultSymptom: 'tan-underside',
    mainDisease: 'Soybean Rust',
    riskWindow: '20°C–29°C',
    checkPart: 'Leaf undersides',
    tip: 'Space rows wide enough for morning breeze to dry lower foliage.',
  },
];

export const CROP_DEFAULT_SYMPTOM: Record<CropId, SymptomId> = {
  tomato: 'water-soaked',
  rice: 'diamond',
  wheat: 'orange-pustules',
  maize: 'tan-cigar',
  banana: 'yellow-skirt',
  soybean: 'tan-underside',
};

export const PREVENTION_ITEMS: PreventionItem[] = [
  {
    id: 'daily-lower-leaves',
    stage: 'Daily Checks',
    title: 'Walk lower rows every morning',
    detail: 'Check shaded lower leaves and damp corners first, where blight and rust show up earliest.',
  },
  {
    id: 'daily-mark-sick',
    stage: 'Daily Checks',
    title: 'Mark sick patches with a bright ribbon',
    detail: 'Flag affected plants right away so you can re-check spread speed two days later.',
  },
  {
    id: 'daily-remove-bag',
    stage: 'Daily Checks',
    title: 'Bag sick leaves before walking out',
    detail: 'Carry pulled leaves in a closed sack instead of shaking loose spores onto clean rows.',
  },
  {
    id: 'water-morning',
    stage: 'Water & Spacing',
    title: 'Water soil early in the day',
    detail: 'Morning irrigation lets leaves dry fast in sunlight and cuts fungal growth overnight.',
  },
  {
    id: 'water-drain',
    stage: 'Water & Spacing',
    title: 'Drain standing puddles after heavy rain',
    detail: 'Clear blocked furrows so roots stay aired and rice or tomato plots do not waterlog.',
  },
  {
    id: 'water-airflow',
    stage: 'Water & Spacing',
    title: 'Keep wide gaps between rows',
    detail: 'Steady airflow dries morning dew faster and keeps leaves cooler inside dense canopies.',
  },
  {
    id: 'seed-certified',
    stage: 'Seeds & Soil',
    title: 'Plant clean, resistant seed varieties',
    detail: 'Start each season with certified disease-free seed or healthy tissue-culture suckers.',
  },
  {
    id: 'seed-tools',
    stage: 'Seeds & Soil',
    title: 'Wash muddy boots and pruning blades',
    detail: 'Rinse dirt and wipe tools between blocks to stop soil-borne wilts from moving fields.',
  },
  {
    id: 'seed-rotate',
    stage: 'Seeds & Soil',
    title: 'Rotate crops every planting cycle',
    detail: 'Avoid planting the same crop family in the exact same plot two seasons in a row.',
  },
  {
    id: 'season-plow',
    stage: 'Season End',
    title: 'Clear or plow down old stalks',
    detail: 'Removing leftover stems after harvest stops blight spores from waiting for next season.',
  },
  {
    id: 'season-weeds',
    stage: 'Season End',
    title: 'Clear volunteer plants near field edges',
    detail: 'Wild weeds and self-sown crops can shelter rust and blight through the dry break.',
  },
  {
    id: 'season-log',
    stage: 'Season End',
    title: 'Note which rows stayed healthy',
    detail: 'Save a quick note on seed name, rain weeks, and spray dates for next year’s plan.',
  },
];

export const EXPERT_FAQS: ExpertFaq[] = [
  {
    id: 'faq-1',
    question: 'When should I spray after spotting dark wet leaves?',
    answer:
      'Remove the worst leaves first, wait for morning dew to dry, and spray in calm air so the mix reaches both sides of the leaf. Repeat only as the label directs.',
  },
  {
    id: 'faq-2',
    question: 'How do I tell if yellowing is wilt or dry soil?',
    answer:
      'Water the soil base and check again early next morning. Dry-soil drooping recovers overnight, while Banana Wilt leaves stay yellow and collapse around the trunk.',
  },
  {
    id: 'faq-3',
    question: 'What photo works best when calling the helpline?',
    answer:
      'Take one clear photo of the whole plant, one close photo of the leaf top and underside in soft daylight, and note the temperature and recent rain.',
  },
  {
    id: 'faq-4',
    question: 'Should I put sick leaves in the compost pile?',
    answer:
      'No. Home compost rarely gets hot enough to kill blight, rust, or wilt spores. Keep removed leaves out of the field and away from irrigation channels.',
  },
];

export const HELPLINE_NUMBER = '1800-425-3910';
