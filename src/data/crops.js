import { getCropIllustration } from '../utils/illustrations';

export const CROP_CATEGORIES = [
  {
    id: 'paddy',
    nameEn: 'Paddy',
    typicalWaterPerAcre: 200,
    waterNoteEn: 'Typical foliar spray range: 180–200 L/acre (varies by growth stage & nozzle)',
    image: getCropIllustration({ label: 'Paddy', accent: '#ca8a04', bg: '#fef9c3', type: 'paddy' }),
  },
  {
    id: 'groundnut',
    nameEn: 'Groundnut',
    typicalWaterPerAcre: 180,
    waterNoteEn: 'Typical foliar spray range: 150–200 L/acre depending on canopy density',
    image: getCropIllustration({ label: 'Groundnut', accent: '#b45309', bg: '#ffedd5', type: 'pod' }),
  },
  {
    id: 'cashew',
    nameEn: 'Cashew',
    typicalWaterPerAcre: 300,
    waterNoteEn: 'Tree crop canopy often requires 250–350 L/acre based on tree age',
    image: getCropIllustration({ label: 'Cashew', accent: '#c2410c', bg: '#ffedd5', type: 'tree' }),
  },
  {
    id: 'maize',
    nameEn: 'Maize',
    typicalWaterPerAcre: 200,
    waterNoteEn: 'Typical spray volume: 180–200 L/acre during vegetative/cob stages',
    image: getCropIllustration({ label: 'Maize', accent: '#eab308', bg: '#fefce8', type: 'paddy' }),
  },
  {
    id: 'sugarcane',
    nameEn: 'Sugarcane',
    typicalWaterPerAcre: 250,
    waterNoteEn: 'Tall crop canopy typically uses 220–300 L/acre',
    image: getCropIllustration({ label: 'Sugarcane', accent: '#15803d', bg: '#dcfce7', type: 'leaf' }),
  },
  {
    id: 'cotton',
    nameEn: 'Cotton',
    typicalWaterPerAcre: 200,
    waterNoteEn: 'Typical spray volume: 180–220 L/acre depending on boll formation',
    image: getCropIllustration({ label: 'Cotton', accent: '#0284c7', bg: '#e0f2fe', type: 'round' }),
  },
  {
    id: 'coconut',
    nameEn: 'Coconut',
    typicalWaterPerAcre: 300,
    waterNoteEn: 'Palm crown/root feeding volumes vary significantly by palm count & age',
    image: getCropIllustration({ label: 'Coconut', accent: '#166534', bg: '#dcfce7', type: 'tree' }),
  },
  {
    id: 'banana',
    nameEn: 'Banana',
    typicalWaterPerAcre: 240,
    waterNoteEn: 'Broad leaf surface typically needs 200–250 L/acre',
    image: getCropIllustration({ label: 'Banana', accent: '#65a30d', bg: '#ecfccb', type: 'leaf' }),
  },
  {
    id: 'tomato',
    nameEn: 'Tomato',
    typicalWaterPerAcre: 180,
    waterNoteEn: 'Typical vegetable spray volume: 150–200 L/acre',
    image: getCropIllustration({ label: 'Tomato', accent: '#dc2626', bg: '#fee2e2', type: 'round' }),
  },
  {
    id: 'chilli',
    nameEn: 'Chilli',
    typicalWaterPerAcre: 160,
    waterNoteEn: 'Typical spray volume: 150–180 L/acre',
    image: getCropIllustration({ label: 'Chilli', accent: '#b91c1c', bg: '#fee2e2', type: 'pod' }),
  },
  {
    id: 'brinjal',
    nameEn: 'Brinjal',
    typicalWaterPerAcre: 180,
    waterNoteEn: 'Typical spray volume: 160–200 L/acre',
    image: getCropIllustration({ label: 'Brinjal', accent: '#7e22ce', bg: '#f3e8ff', type: 'round' }),
  },
  {
    id: 'onion',
    nameEn: 'Onion',
    typicalWaterPerAcre: 160,
    waterNoteEn: 'Waxy tubular leaves often need 150–180 L/acre with approved spreader',
    image: getCropIllustration({ label: 'Onion', accent: '#9333ea', bg: '#f3e8ff', type: 'round' }),
  },
  {
    id: 'pulses',
    nameEn: 'Pulses',
    typicalWaterPerAcre: 150,
    waterNoteEn: 'Black gram / Green gram / Red gram typically use 140–180 L/acre',
    image: getCropIllustration({ label: 'Pulses', accent: '#15803d', bg: '#dcfce7', type: 'pod' }),
  },
  {
    id: 'millets',
    nameEn: 'Millets',
    typicalWaterPerAcre: 150,
    waterNoteEn: 'Ragi / Cumbu / Sorghum typically use 140–160 L/acre',
    image: getCropIllustration({ label: 'Millets', accent: '#a16207', bg: '#fef3c7', type: 'paddy' }),
  },
  {
    id: 'vegetables',
    nameEn: 'Vegetables',
    typicalWaterPerAcre: 180,
    waterNoteEn: 'Mixed vegetable crops typically use 150–200 L/acre',
    image: getCropIllustration({ label: 'Vegetables', accent: '#059669', bg: '#d1fae5', type: 'leaf' }),
  },
];

export const SOIL_TYPES = [
  { id: 'Alluvial', labelEn: 'Alluvial Soil' },
  { id: 'Red Soil', labelEn: 'Red Soil' },
  { id: 'Black Cotton', labelEn: 'Black Cotton Soil' },
  { id: 'Clay Loam', labelEn: 'Clay Loam' },
  { id: 'Sandy Loam', labelEn: 'Sandy Loam' },
  { id: 'Laterite', labelEn: 'Laterite Soil' },
];

export const WATER_SOURCES = [
  { id: 'Canal Irrigation', labelEn: 'Canal Irrigation' },
  { id: 'Borewell + Drip', labelEn: 'Borewell + Drip Irrigation' },
  { id: 'Open Well', labelEn: 'Open Well' },
  { id: 'Tank / Pond', labelEn: 'Farm Pond / Tank' },
  { id: 'Rainfed', labelEn: 'Rainfed' },
];

export const DEMO_WEATHER = {
  locationEn: 'Thanjavur Delta Region (Demo)',
  tempC: 31,
  humidity: 68,
  windKmh: 12,
  rainChance: 25,
  conditionEn: 'Partly Cloudy · Good morning spray window (6–9 AM)',
  forecast: [
    { dayEn: 'Today', temp: '31°C', rain: '25%' },
    { dayEn: 'Tomorrow', temp: '30°C', rain: '40%' },
    { dayEn: 'Day 3', temp: '29°C', rain: '60%' },
    { dayEn: 'Day 4', temp: '31°C', rain: '20%' },
  ],
};
