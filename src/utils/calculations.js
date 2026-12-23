// Agricultural Spray Tank Calculation Utilities
// Strictly computes quantities using the farmer's verified product-label rate.

export const TANK_CAPACITIES = [10, 12, 16, 700, 1000];

export const RATE_UNITS = [
  { id: 'ml_per_liter', labelEn: 'ml per Liter of water', baseUnit: 'ml', per: 'liter' },
  { id: 'g_per_liter', labelEn: 'g per Liter of water', baseUnit: 'g', per: 'liter' },
  { id: 'ml_per_acre', labelEn: 'ml per Acre', baseUnit: 'ml', per: 'acre' },
  { id: 'g_per_acre', labelEn: 'g per Acre', baseUnit: 'g', per: 'acre' },
];

export function formatQuantity(value, baseUnit) {
  if (!Number.isFinite(value) || value < 0) return `0 ${baseUnit}`;
  if (baseUnit === 'ml' && value >= 1000) {
    return `${(value / 1000).toFixed(2)} L (${value.toFixed(1)} ml)`;
  }
  if (baseUnit === 'g' && value >= 1000) {
    return `${(value / 1000).toFixed(2)} kg (${value.toFixed(1)} g)`;
  }
  return `${Number(value.toFixed(2))} ${baseUnit}`;
}

export function calculateTankSpray({
  landSizeAcres,
  waterPerAcre,
  tankCapacity,
  labelRate,
  rateUnit,
}) {
  const acres = Math.max(0, Number(landSizeAcres) || 0);
  const waterRate = Math.max(0, Number(waterPerAcre) || 0);
  const capacity = Math.max(1, Number(tankCapacity) || 10);
  const rate = Math.max(0, Number(labelRate) || 0);

  const unitMeta = RATE_UNITS.find((u) => u.id === rateUnit) || RATE_UNITS[0];

  const totalWater = Number((acres * waterRate).toFixed(2));
  const exactTanks = totalWater > 0 ? totalWater / capacity : 0;
  const tanksRequired = totalWater > 0 ? Math.ceil(exactTanks) : 0;
  const fullTanks = totalWater > 0 ? Math.floor(totalWater / capacity) : 0;
  const remainderWater = Number((totalWater - fullTanks * capacity).toFixed(2));
  const unusedCapacityLastTank =
    totalWater > 0 && remainderWater > 0
      ? Number((capacity - remainderWater).toFixed(2))
      : 0;

  let totalProduct = 0;
  let productPerFullTank = 0;
  let productForLastPartialTank = 0;

  if (unitMeta.per === 'liter') {
    totalProduct = totalWater * rate;
    productPerFullTank = capacity * rate;
    productForLastPartialTank =
      remainderWater > 0 ? remainderWater * rate : tanksRequired > 0 ? productPerFullTank : 0;
  } else {
    // per acre
    totalProduct = acres * rate;
    productPerFullTank = exactTanks >= 1 ? totalProduct / exactTanks : totalProduct;
    if (remainderWater > 0 && totalWater > 0) {
      productForLastPartialTank = (remainderWater / totalWater) * totalProduct;
    } else {
      productForLastPartialTank = tanksRequired > 0 ? productPerFullTank : 0;
    }
  }

  return {
    acres,
    waterRate,
    capacity,
    rate,
    unitMeta,
    totalWater,
    exactTanks: Number(exactTanks.toFixed(2)),
    tanksRequired,
    fullTanks,
    remainderWater,
    unusedCapacityLastTank,
    hasUnusedCapacity: unusedCapacityLastTank > 0,
    totalProduct: Number(totalProduct.toFixed(2)),
    productPerFullTank: Number(productPerFullTank.toFixed(2)),
    productForLastPartialTank: Number(productForLastPartialTank.toFixed(2)),
  };
}

export function calculateTankComparison({
  landSizeAcres,
  waterPerAcre,
  labelRate,
  rateUnit,
}) {
  return TANK_CAPACITIES.map((capacity) =>
    calculateTankSpray({
      landSizeAcres,
      waterPerAcre,
      tankCapacity: capacity,
      labelRate,
      rateUnit,
    })
  );
}
