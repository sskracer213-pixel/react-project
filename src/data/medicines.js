import { getCropIllustration } from '../utils/illustrations';

// Crop-specific pesticide & bio-control reference database (English-only).
// Follows CIB&RC / State Agriculture Department guidance:
// - Never invents unverified chemical doses or tank schedules.
// - Advises consulting the local agricultural officer when specific local confirmation is needed.

export const CROP_PEST_DISEASE_MAP = {
  Paddy: [
    { id: 'all', labelEn: 'All Paddy Issues' },
    { id: 'sucking', labelEn: 'Brown Plant Hopper / Leafhopper' },
    { id: 'blast', labelEn: 'Blast / Sheath Blight' },
    { id: 'borer', labelEn: 'Stem Borer / Leaf Folder' },
  ],
  Groundnut: [
    { id: 'all', labelEn: 'All Groundnut Issues' },
    { id: 'tikka', labelEn: 'Tikka Leaf Spot / Rust' },
    { id: 'rootrot', labelEn: 'Root Rot / Collar Rot' },
    { id: 'sucking', labelEn: 'Aphids / Thrips / Leafminer' },
  ],
  Cashew: [
    { id: 'all', labelEn: 'All Cashew Issues' },
    { id: 'tmb', labelEn: 'Tea Mosquito Bug (TMB)' },
    { id: 'borer', labelEn: 'Cashew Stem & Root Borer' },
    { id: 'mildew', labelEn: 'Powdery Mildew / Blossom Blight' },
  ],
};

export const GROWTH_STAGE_OPTIONS = [
  { id: 'all', labelEn: 'All Growth Stages' },
  { id: 'seedling', labelEn: 'Seedling / Establishment' },
  { id: 'vegetative', labelEn: 'Vegetative / Tillering' },
  { id: 'flowering', labelEn: 'Flowering / Pegging / Nut Set' },
];

export const LIQUID_MEDICINES = [
  {
    id: 'liq-neem-ec',
    category: 'liquid',
    typeLabelEn: 'Liquid',
    classification: 'educational',
    classificationLabelEn: 'Verified Bio-Botanical Reference',
    suitableCrops: ['Paddy', 'Groundnut', 'Cashew', 'Maize', 'Cotton', 'Tomato', 'Chilli', 'Brinjal', 'Vegetables'],
    targetStages: ['seedling', 'vegetative', 'flowering'],
    targetPests: ['sucking', 'tmb', 'borer'],
    pestDisplayEn: 'Sucking Pests (BPH, Aphids, Thrips, Tea Mosquito Bug) & Early Leaf Feeders',
    image: getCropIllustration({ label: 'Azadirachtin', accent: '#059669', bg: '#d1fae5', type: 'bottle' }),
    nameEn: 'Azadirachtin 0.15% EC (Neem Oil Botanical)',
    purposeEn: 'Botanical anti-feedant and repellent for early sucking pest pressure.',
    productInfoEn:
      'Use only registered packs carrying a valid CIB&RC registration number. Follow the exact dilution and spray timing printed on the bottle label.',
    priceAmount: 380,
    priceEn: '₹380 / 500 ml (Indicative MRP — verify printed pack price)',
    labelInstructionsEn:
      'Spray during cool morning or evening hours on both leaf surfaces strictly at the ml/liter rate printed on the registered product label.',
    ppeEn: 'Wear gloves, protective eyewear, mask, and full-sleeve clothing while mixing and spraying.',
    phiEn: 'Verify crop-specific Pre-Harvest Interval (PHI) on the bottle label.',
    incompatibilityEn: 'Do not tank-mix with strongly alkaline sprays (lime or Bordeaux mixture).',
  },
  {
    id: 'liq-pseudomonas',
    category: 'liquid',
    typeLabelEn: 'Liquid',
    classification: 'label-verified-guide',
    classificationLabelEn: 'Verify Label Before Use',
    suitableCrops: ['Paddy', 'Groundnut', 'Banana', 'Tomato', 'Chilli', 'Pulses', 'Vegetables'],
    targetStages: ['seedling', 'vegetative', 'flowering'],
    targetPests: ['blast', 'tikka', 'rootrot'],
    pestDisplayEn: 'Paddy Blast / Sheath Blight & Groundnut Leaf Spot Prevention',
    image: getCropIllustration({ label: 'Pseudomonas', accent: '#0284c7', bg: '#e0f2fe', type: 'bottle' }),
    nameEn: 'Pseudomonas fluorescens (Liquid Bio-Control)',
    purposeEn: 'Preventive biological protection against blast, sheath blight, and foliar/soil fungal diseases.',
    productInfoEn:
      'Live beneficial bacterial formulation. Store away from direct sunlight. Follow State Agriculture Department / label rate for seed treatment or foliar spray.',
    priceAmount: 260,
    priceEn: '₹260 / 1 Liter (Indicative State Depot / Bio-Input Rate)',
    labelInstructionsEn:
      'Verify CFU count and expiry date on bottle. Apply strictly at the registered label rate or qualified agricultural guidance.',
    ppeEn: 'Wear mask and gloves during handling; wash hands thoroughly afterward.',
    phiEn: 'Minimal-residue biological input; confirm label guidance before harvest.',
    incompatibilityEn: 'NEVER mix with chemical bactericides, copper fungicides, or antibiotics.',
  },
  {
    id: 'liq-beauveria',
    category: 'liquid',
    typeLabelEn: 'Liquid',
    classification: 'educational',
    classificationLabelEn: 'Verify Label Before Use',
    suitableCrops: ['Paddy', 'Cashew', 'Coconut', 'Sugarcane', 'Cotton'],
    targetStages: ['vegetative', 'flowering'],
    targetPests: ['borer', 'tmb', 'sucking'],
    pestDisplayEn: 'Stem Borer / Leaf Folder & Cashew Tea Mosquito Bug Suppression',
    image: getCropIllustration({ label: 'Beauveria Lq', accent: '#0d9488', bg: '#ccfbf1', type: 'bottle' }),
    nameEn: 'Beauveria bassiana (Liquid Bio-Insecticide)',
    purposeEn: 'Biological suppression of borers, caterpillars, and sucking pests under humid evening conditions.',
    productInfoEn:
      'Effective when applied in late evening with good humidity. Check expiry date and strictly read the bottle label for crop-specific dilution.',
    priceAmount: 340,
    priceEn: '₹340 / 500 ml (Indicative MRP — verify pack price)',
    labelInstructionsEn:
      'Use only the verified dilution rate printed on the registered product label. Consult your local agricultural officer for severe outbreaks.',
    ppeEn: 'Use protective mask, eye protection, and gloves while preparing spray solution.',
    phiEn: 'Follow printed product label instructions before harvesting.',
    incompatibilityEn: 'Do not mix with chemical fungicides in the same tank.',
  },
];

export const POWDER_MEDICINES = [
  {
    id: 'pwd-trichoderma',
    category: 'powder',
    typeLabelEn: 'Powder',
    classification: 'label-verified-guide',
    classificationLabelEn: 'Verify Label Before Use',
    suitableCrops: ['Paddy', 'Groundnut', 'Cashew', 'Pulses', 'Onion', 'Tomato', 'Brinjal', 'Vegetables'],
    targetStages: ['seedling', 'vegetative'],
    targetPests: ['rootrot', 'blast', 'tikka'],
    pestDisplayEn: 'Root / Collar Rot, Seed-Borne Wilt & Nursery Damping-off',
    image: getCropIllustration({ label: 'Trichoderma', accent: '#15803d', bg: '#dcfce7', type: 'powder' }),
    nameEn: 'Trichoderma viride (Wettable Powder Bio-Fungicide)',
    purposeEn: 'Soil-borne root rot and wilt prevention via seed treatment or enriched farmyard manure application.',
    productInfoEn:
      'Mixed with well-decomposed farmyard manure or applied as seed treatment strictly per Agriculture Department / label instructions.',
    priceAmount: 180,
    priceEn: '₹180 / 1 kg Pack (Indicative State Depot Rate)',
    labelInstructionsEn:
      'Check CFU count and expiry date. Follow exact g/kg seed or g/liter drench rate on the sealed packet label.',
    ppeEn: 'Avoid inhaling dust; wear dust mask and gloves when mixing powder.',
    phiEn: 'Verify label guidelines; soil-applied bio-agent when used as directed.',
    incompatibilityEn: 'Incompatible with chemical seed-dressing fungicides; apply separately.',
  },
  {
    id: 'pwd-bt',
    category: 'powder',
    typeLabelEn: 'Powder',
    classification: 'educational',
    classificationLabelEn: 'Verify Label Before Use',
    suitableCrops: ['Paddy', 'Groundnut', 'Cashew', 'Maize', 'Cotton', 'Millets', 'Vegetables'],
    targetStages: ['vegetative', 'flowering'],
    targetPests: ['borer', 'sucking'],
    pestDisplayEn: 'Early-Instar Leaf Folders, Hairy Caterpillars & Pod/Shoot Borers',
    image: getCropIllustration({ label: 'Bt Powder', accent: '#047857', bg: '#d1fae5', type: 'powder' }),
    nameEn: 'Bacillus thuringiensis (Bt Wettable Powder)',
    purposeEn: 'Targeted biological control for early-instar caterpillars.',
    productInfoEn:
      'Most effective when caterpillars are young and actively feeding. Measure strictly using the registered product label rate.',
    priceAmount: 420,
    priceEn: '₹420 / 500 g Pack (Indicative MRP — verify pack price)',
    labelInstructionsEn:
      'Refer strictly to the exact g/liter rate printed on your purchased pack or qualified agricultural guidance before spraying.',
    ppeEn: 'Wear dust/particulate mask, goggles, and gloves while preparing suspension.',
    phiEn: 'Check product label for pre-harvest safety interval before harvest.',
    incompatibilityEn: 'Do not mix with alkaline solutions or strong bactericides.',
  },
  {
    id: 'pwd-sulphur-wdg',
    category: 'powder',
    typeLabelEn: 'Powder',
    classification: 'label-verified-guide',
    classificationLabelEn: 'Prescription & Label Required',
    suitableCrops: ['Groundnut', 'Cashew', 'Pulses', 'Chilli', 'Onion'],
    targetStages: ['vegetative', 'flowering'],
    targetPests: ['mildew', 'tikka'],
    pestDisplayEn: 'Powdery Mildew / Blossom Blight & Leaf Rust (Officer Verified)',
    image: getCropIllustration({ label: 'WDG Label Ref', accent: '#b45309', bg: '#fef3c7', type: 'powder' }),
    nameEn: 'Wettable Sulphur / Label-Guided WDG Fungicide (Officer Verified)',
    purposeEn: 'Reference entry for powdery mildew and rust/leaf spot when confirmed by an agricultural officer.',
    productInfoEn:
      'No chemical dose is pre-filled here to prevent unsafe application. Please consult your local agricultural officer and read the sealed CIB&RC product leaflet.',
    priceAmount: 210,
    priceEn: '₹210 / 1 kg Pack (Indicative — verify dealer MRP & bill)',
    labelInstructionsEn:
      'Please consult your local agricultural officer for exact g/liter rate, crop stage suitability, and weather precautions before spraying.',
    ppeEn: 'Mandatory full PPE: N95 mask, chemical gloves, goggles, apron, and waterproof boots.',
    phiEn: 'Strictly observe the printed Pre-Harvest Interval (PHI) days on the product label.',
    incompatibilityEn: 'Never mix with mineral oils, alkaline Bordeaux sprays, or bio-agents.',
  },
];

export const NATURAL_TREATMENTS = [
  {
    id: 'nat-nske',
    category: 'natural',
    image: getCropIllustration({ label: 'NSKE 5%', accent: '#16a34a', bg: '#dcfce7', type: 'natural' }),
    nameEn: 'Neem Seed Kernel Extract (NSKE)',
    ingredientsEn: 'Well-dried neem seed kernels, clean water, and mild khadi soap (as natural sticker).',
    preparationEn: [
      '1. Pound clean dried neem seed kernels into a coarse powder.',
      '2. Tie the powder loosely in a clean muslin cloth and soak overnight (12 hours) in a bucket of water.',
      '3. Squeeze the cloth bag thoroughly in the morning until the water turns milky white.',
      '4. Strain through fine cloth so sprayer nozzles do not clog, and add mild soap solution as recommended by local extension guides before spraying.',
    ],
    applicationEn:
      'Spray evenly on both upper and lower leaf surfaces during early morning or late evening. Prepare fresh and use on the same day.',
    safetyEn: 'Test on 3–4 plants first before full-field spraying; avoid spraying during hot midday sun.',
  },
  {
    id: 'nat-buttermilk',
    category: 'natural',
    image: getCropIllustration({ label: 'Sour Curd Spray', accent: '#0d9488', bg: '#ccfbf1', type: 'natural' }),
    nameEn: 'Fermented Buttermilk Leaf Spray',
    ingredientsEn: 'Fresh cow buttermilk fermented in a clay or plastic vessel for 5–7 days, plus clean water.',
    preparationEn: [
      '1. Collect fresh buttermilk and keep it covered in a clean vessel in the shade for 5–7 days to ferment.',
      '2. Strain the fermented buttermilk carefully through a double-layered cotton cloth.',
      '3. Dilute thoroughly with clean water (traditionally diluted well at ~1:10 to 1:15 ratio; test on a few leaves first).',
    ],
    applicationEn:
      'Used traditionally by natural farmers during mild leaf curl and fungal stress stages to support plant immunity. Spray in cool evening hours.',
    safetyEn: 'Always strain well to prevent nozzle blockage and never spray undiluted fermented buttermilk on tender leaves.',
  },
  {
    id: 'nat-3g',
    category: 'natural',
    image: getCropIllustration({ label: '3G Extract', accent: '#ca8a04', bg: '#fef9c3', type: 'natural' }),
    nameEn: '3G Botanical Repellent (Ginger, Garlic & Green Chilli)',
    ingredientsEn: 'Green chilli, garlic cloves, fresh ginger, and clean water.',
    preparationEn: [
      '1. Grind garlic, ginger, and green chilli separately into fine pastes.',
      '2. Mix the pastes into clean water and allow them to steep covered for 24–48 hours.',
      '3. Filter carefully through fine cloth before pouring into the sprayer.',
      '4. Dilute well with clean water before spraying on a small test patch first.',
    ],
    applicationEn:
      'Acts as a strong natural feeding deterrent against leaf-eating caterpillars and soft-bodied pests. Spray in late afternoon.',
    safetyEn: 'Wear gloves and eye protection while grinding chilli and spraying; wash hands thoroughly afterward.',
  },
];
