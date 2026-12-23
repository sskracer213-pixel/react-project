// AI-Ready Crop Problem Analysis Adapter + Illustrative Demo Dataset (English-only)
// NOTE: This frontend module provides illustrative demo analysis only and clearly distinguishes
// sample results from real AI or laboratory diagnosis.

export const SAMPLE_PROMPTS = [
  {
    id: 'paddy-yellow',
    crop: 'Paddy',
    textEn: 'My paddy leaves are turning yellow from the tips downward.',
  },
  {
    id: 'tomato-spots',
    crop: 'Tomato',
    textEn: 'Dark brown concentric spots and yellowing are visible on lower tomato leaves.',
  },
  {
    id: 'chilli-curl',
    crop: 'Chilli',
    textEn: 'Chilli leaves are curling upward and young shoots look stunted.',
  },
];

const DEMO_PATTERNS = [
  {
    id: 'yellow-paddy',
    crops: ['Paddy', 'Maize', 'Sugarcane', 'Millets'],
    keywords: ['yellow', 'nitrogen', 'pale'],
    possibleDiseaseEn: 'Illustrative Pattern: Nitrogen Deficiency or Early Leaf Yellowing Stress',
    symptomsEn: 'Uniform yellowing starting from older lower leaves or leaf tips, reduced tillering vigor.',
    causesEn: 'Possible nitrogen leaching after heavy rain, water stagnation, root aeration stress, or early tungro/pest stress.',
    resultEn: 'Illustrative Match (Medium Confidence — Visual & Field Verification Needed)',
    stepsEn: [
      'Check leaf color using a Leaf Color Chart (LCC) and inspect stems/roots for insects or rot.',
      'Drain excess standing water if soil is waterlogged.',
      'Consult your local Agriculture Officer or Krishi Vigyan Kendra (KVK) before applying fertilizers or sprays.',
    ],
    uncertain: false,
  },
  {
    id: 'leaf-spot-blight',
    crops: ['Tomato', 'Groundnut', 'Brinjal', 'Banana', 'Onion', 'Vegetables', 'Paddy'],
    keywords: ['spot', 'brown', 'black', 'blight', 'lesion'],
    possibleDiseaseEn: 'Illustrative Pattern: Possible Fungal Leaf Spot / Early Blight',
    symptomsEn: 'Circular to irregular brown/black spots on older leaves, sometimes with yellow halos.',
    causesEn: 'Prolonged leaf wetness, high humidity, dense canopy, or infected crop residue.',
    resultEn: 'Illustrative Match (Requires Microscopic / Expert Confirmation)',
    stepsEn: [
      'Remove and safely destroy severely spotted lower leaves away from the field.',
      'Avoid overhead irrigation late in the evening to reduce overnight leaf wetness.',
      'Show a fresh leaf sample to your local Agriculture Department officer to confirm whether a bio-control or label-approved fungicide is needed.',
    ],
    uncertain: false,
  },
  {
    id: 'leaf-curl-sucking',
    crops: ['Chilli', 'Tomato', 'Cotton', 'Vegetables', 'Brinjal', 'Pulses'],
    keywords: ['curl', 'thrips', 'mite', 'whitefly', 'aphid', 'stunt'],
    possibleDiseaseEn: 'Illustrative Pattern: Leaf Curl Complex (Thrips / Mites / Sucking Pests)',
    symptomsEn: 'Upward or downward curling of young leaves, crinkled leaf margins, and stunted shoot tips.',
    causesEn: 'Sucking pest feeding (thrips, mites, whiteflies) and potential viral vector transmission during dry warm weather.',
    resultEn: 'Illustrative Match (Inspect Underside of Leaves with Magnifier)',
    stepsEn: [
      'Check the underside of curled leaves for tiny thrips, mites, or whiteflies.',
      'Install yellow or blue sticky traps to monitor pest pressure.',
      'Consider neem-based botanical sprays or consult an agricultural extension officer for verified IPM guidance.',
    ],
    uncertain: false,
  },
];

const UNCERTAIN_RESULT = {
  id: 'uncertain-consult',
  possibleDiseaseEn: 'Uncertain / Insufficient Evidence for Illustrative Match',
  symptomsEn: 'Symptoms provided need closer visual, root, and soil inspection.',
  causesEn: 'Multiple factors (nutrient imbalance, soil moisture, root pests, weather, or mixed infections) can look similar.',
  resultEn: 'Uncertain Result — Expert Consultation Recommended',
  stepsEn: [
    'Do not apply any chemical pesticide based on guesswork.',
    'Take clear close-up photos of the upper leaf, lower leaf, stem, and whole plant in daylight.',
    'Contact your local State Agriculture Department Office, Block Agriculture Officer, or Krishi Vigyan Kendra (KVK) for accurate diagnosis.',
  ],
  uncertain: true,
};

/**
 * AI-ready analysis adapter.
 * When connected to a real backend AI endpoint in the future, replace the demo branch
 * with a fetch/multipart POST to apiConfig.endpointUrl while preserving this return shape.
 */
export async function analyzeCropProblem({
  crop,
  description = '',
  mediaType = 'text',
  hasMedia = false,
  apiConfig,
}) {
  const normalized = description.trim().toLowerCase();

  let matched = null;
  if (normalized.length > 0) {
    matched = DEMO_PATTERNS.find((pattern) =>
      pattern.keywords.some((kw) => normalized.includes(kw.toLowerCase()))
    );
  }

  if (!matched && hasMedia && normalized.length === 0) {
    return {
      mode: 'demo-illustrative',
      apiEndpointConfigured: Boolean(apiConfig?.endpointUrl),
      crop,
      mediaType,
      analyzedAt: new Date().toISOString(),
      ...UNCERTAIN_RESULT,
      symptomsEn:
        'Media attached without symptom description. Real AI vision classification requires connecting a trained backend model endpoint.',
    };
  }

  const chosen = matched || UNCERTAIN_RESULT;

  return {
    mode: 'demo-illustrative',
    apiEndpointConfigured: Boolean(apiConfig?.endpointUrl),
    crop,
    mediaType,
    analyzedAt: new Date().toISOString(),
    id: chosen.id,
    possibleDiseaseEn: chosen.possibleDiseaseEn,
    symptomsEn: chosen.symptomsEn,
    causesEn: chosen.causesEn,
    resultEn: chosen.resultEn,
    stepsEn: chosen.stepsEn,
    uncertain: chosen.uncertain,
  };
}
