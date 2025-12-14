import { EntryDraft, UserSettings, CalculationResult, ValidationError } from '../types';

export function validateEntry(entry: Partial<EntryDraft>): ValidationError[] {
  const errors: ValidationError[] = [];

  // Validate carbs
  if (entry.carbsGrams !== undefined) {
    if (entry.carbsGrams < 0 || entry.carbsGrams > 500) {
      errors.push({ field: 'carbsGrams', message: 'Carbs must be between 0-500g' });
    }
  }

  // Validate protein
  if (entry.proteinGrams !== undefined) {
    if (entry.proteinGrams < 0 || entry.proteinGrams > 300) {
      errors.push({ field: 'proteinGrams', message: 'Protein must be between 0-300g' });
    }
  }

  // Validate fat
  if (entry.fatGrams !== undefined) {
    if (entry.fatGrams < 0 || entry.fatGrams > 300) {
      errors.push({ field: 'fatGrams', message: 'Fat must be between 0-300g' });
    }
  }

  // Validate blood glucose
  if (entry.currentBG !== undefined) {
    if (entry.currentBG < 40 || entry.currentBG > 600) {
      errors.push({ field: 'currentBG', message: 'Blood glucose must be between 40-600 mg/dL' });
    }
  }

  return errors;
}

export function canCalculate(entry: Partial<EntryDraft>): boolean {
  const hasNutrients = (entry.carbsGrams ?? 0) > 0 || 
                       (entry.proteinGrams ?? 0) > 0 || 
                       (entry.fatGrams ?? 0) > 0;
  
  const hasBG = entry.currentBG !== undefined && entry.currentBG > 0;
  
  return hasNutrients && hasBG;
}

function roundToStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function formatByAccuracy(value: number, accuracy: string): string {
  switch (accuracy) {
    case 'low':
      return value.toFixed(0);
    case 'normal':
      return value.toFixed(1);
    case 'high':
      return value.toFixed(2);
    default:
      return value.toFixed(1);
  }
}

export function computeDose(entry: EntryDraft, settings: UserSettings): CalculationResult {
  const errors = validateEntry(entry);
  if (errors.length > 0) {
    throw new Error(`Validation errors: ${errors.map(e => e.message).join(', ')}`);
  }

  const {
    insulinToCarbRatio,
    targetBG,
    correctionFactor,
    roundingStep,
    accuracy,
    kProtein,
    kFat
  } = settings;

  // 1. Carb dose
  const carbDose = entry.carbsGrams / insulinToCarbRatio;

  // 2. Protein & Fat (WBT) dose
  const equivCarbsFromProtein = entry.proteinGrams * kProtein;
  const equivCarbsFromFat = entry.fatGrams * kFat;
  const wbtDose = (equivCarbsFromProtein + equivCarbsFromFat) / insulinToCarbRatio;

  // 3. BG correction
  const deltaBG = entry.currentBG - targetBG;
  const correction = deltaBG > 0 ? (deltaBG / correctionFactor) : 0;

  // 4. Total before rounding
  const total = carbDose + wbtDose + correction;

  // 5. Final rounded dose
  const finalIU = roundToStep(total, roundingStep);

  // 6. Format breakdown
  const breakdown = {
    carbDose: formatByAccuracy(carbDose, accuracy),
    wbtDose: formatByAccuracy(wbtDose, accuracy),
    correction: formatByAccuracy(correction, accuracy),
    total: formatByAccuracy(total, accuracy),
    finalIU: formatByAccuracy(finalIU, accuracy)
  };

  return {
    carbDose,
    wbtDose,
    correction,
    total,
    finalIU,
    breakdown
  };
}