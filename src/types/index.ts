export interface UserSettings {
  insulinToCarbRatio: number; // grams carbs per 1 IU
  targetBG: number; // target blood glucose (mg/dL)
  correctionFactor: number; // mg/dL reduced by 1 IU
  roundingStep: number; // e.g., 0.5
  accuracy: 'low' | 'normal' | 'high';
  insulinType: string;
  kProtein: number; // protein to carb equivalent factor
  kFat: number; // fat to carb equivalent factor
}

export interface Product {
  id: string;
  name: string;
  carbsPer100g: number;
  proteinPer100g: number;
  fatPer100g: number;
  category?: string;
  portionOptions?: Array<{ label: string; grams: number }>;
}

export interface EntryDraft {
  portionGrams: number;
  carbsGrams: number;
  proteinGrams: number;
  fatGrams: number;
  currentBG: number; // mg/dL
  products?: Array<{ name: string; grams: number }>; // Track added products
}

export interface RecentProduct {
  id: string;
  name: string;
  lastUsed: string;
  portionGrams: number;
}

export interface CalculationResult {
  carbDose: number;
  wbtDose: number;
  correction: number;
  total: number;
  finalIU: number;
  breakdown: {
    carbDose: string;
    wbtDose: string;
    correction: string;
    total: string;
    finalIU: string;
  };
}

export interface ValidationError {
  field: string;
  message: string;
}