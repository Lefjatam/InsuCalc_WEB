import { Product } from '../types';

export interface PortionOption {
  label: string;
  grams: number;
}

export const starterProducts: Product[] = [
  {
    id: 'bread-white',
    name: 'White Bread',
    carbsPer100g: 49,
    proteinPer100g: 9,
    fatPer100g: 3,
    category: 'Grains',
    portionOptions: [
      { label: '1 slice', grams: 30 },
      { label: '2 slices', grams: 60 }
    ]
  },
  {
    id: 'bread-whole-wheat',
    name: 'Whole Wheat Bread',
    carbsPer100g: 41,
    proteinPer100g: 13,
    fatPer100g: 4,
    category: 'Grains',
    portionOptions: [
      { label: '1 slice', grams: 30 },
      { label: '2 slices', grams: 60 }
    ]
  },
  {
    id: 'rice-white',
    name: 'White Rice (cooked)',
    carbsPer100g: 28,
    proteinPer100g: 3,
    fatPer100g: 0,
    category: 'Grains'
  },
  {
    id: 'pasta-cooked',
    name: 'Pasta (cooked)',
    carbsPer100g: 25,
    proteinPer100g: 5,
    fatPer100g: 1,
    category: 'Grains'
  },
  {
    id: 'apple',
    name: 'Apple',
    carbsPer100g: 14,
    proteinPer100g: 0,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 medium apple', grams: 180 },
      { label: '1 small apple', grams: 150 }
    ]
  },
  {
    id: 'banana',
    name: 'Banana',
    carbsPer100g: 23,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 medium banana', grams: 120 },
      { label: '1 large banana', grams: 150 }
    ]
  },
  {
    id: 'orange',
    name: 'Orange',
    carbsPer100g: 12,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 medium orange', grams: 130 },
      { label: '1 large orange', grams: 180 }
    ]
  },
  {
    id: 'strawberries',
    name: 'Strawberries',
    carbsPer100g: 8,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 cup', grams: 150 },
      { label: '5 strawberries', grams: 80 }
    ]
  },
  {
    id: 'grapes',
    name: 'Grapes',
    carbsPer100g: 17,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 cup', grams: 150 }
    ]
  },
  {
    id: 'watermelon',
    name: 'Watermelon',
    carbsPer100g: 8,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 cup diced', grams: 150 },
      { label: '1 slice', grams: 280 }
    ]
  },
  {
    id: 'pear',
    name: 'Pear',
    carbsPer100g: 15,
    proteinPer100g: 0,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 medium pear', grams: 180 }
    ]
  },
  {
    id: 'peach',
    name: 'Peach',
    carbsPer100g: 10,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Fruits',
    portionOptions: [
      { label: '1 medium peach', grams: 150 }
    ]
  },
  {
    id: 'milk-whole',
    name: 'Whole Milk',
    carbsPer100g: 5,
    proteinPer100g: 3,
    fatPer100g: 3,
    category: 'Dairy'
  },
  {
    id: 'yogurt-plain',
    name: 'Plain Yogurt',
    carbsPer100g: 4,
    proteinPer100g: 10,
    fatPer100g: 4,
    category: 'Dairy'
  },
  {
    id: 'chicken-breast',
    name: 'Chicken Breast',
    carbsPer100g: 0,
    proteinPer100g: 31,
    fatPer100g: 4,
    category: 'Proteins'
  },
  {
    id: 'salmon',
    name: 'Salmon',
    carbsPer100g: 0,
    proteinPer100g: 25,
    fatPer100g: 14,
    category: 'Proteins'
  },
  {
    id: 'eggs',
    name: 'Eggs',
    carbsPer100g: 1,
    proteinPer100g: 13,
    fatPer100g: 11,
    category: 'Proteins'
  },
  {
    id: 'broccoli',
    name: 'Broccoli',
    carbsPer100g: 7,
    proteinPer100g: 3,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 cup chopped', grams: 90 }
    ]
  },
  {
    id: 'carrots',
    name: 'Carrots',
    carbsPer100g: 10,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 medium carrot', grams: 60 },
      { label: '1 cup chopped', grams: 130 }
    ]
  },
  {
    id: 'potato',
    name: 'Potato',
    carbsPer100g: 17,
    proteinPer100g: 2,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 medium potato', grams: 170 },
      { label: '1 large potato', grams: 300 }
    ]
  },
  {
    id: 'tomato',
    name: 'Tomato',
    carbsPer100g: 4,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 medium tomato', grams: 120 },
      { label: '1 cup chopped', grams: 180 }
    ]
  },
  {
    id: 'cucumber',
    name: 'Cucumber',
    carbsPer100g: 4,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 cup sliced', grams: 120 }
    ]
  },
  {
    id: 'bell-pepper',
    name: 'Bell Pepper',
    carbsPer100g: 6,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 medium pepper', grams: 120 },
      { label: '1 cup chopped', grams: 150 }
    ]
  },
  {
    id: 'lettuce',
    name: 'Lettuce',
    carbsPer100g: 3,
    proteinPer100g: 1,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 cup shredded', grams: 50 }
    ]
  },
  {
    id: 'spinach',
    name: 'Spinach',
    carbsPer100g: 4,
    proteinPer100g: 3,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 cup raw', grams: 30 },
      { label: '1 cup cooked', grams: 180 }
    ]
  },
  {
    id: 'sweet-potato',
    name: 'Sweet Potato',
    carbsPer100g: 20,
    proteinPer100g: 2,
    fatPer100g: 0,
    category: 'Vegetables',
    portionOptions: [
      { label: '1 medium sweet potato', grams: 130 }
    ]
  },
  {
    id: 'oats',
    name: 'Oats (dry)',
    carbsPer100g: 66,
    proteinPer100g: 17,
    fatPer100g: 7,
    category: 'Grains',
    portionOptions: [
      { label: '1/2 cup', grams: 40 },
      { label: '1 cup', grams: 80 }
    ]
  },
  {
    id: 'quinoa-cooked',
    name: 'Quinoa (cooked)',
    carbsPer100g: 21,
    proteinPer100g: 4,
    fatPer100g: 2,
    category: 'Grains'
  },
  {
    id: 'brown-rice',
    name: 'Brown Rice (cooked)',
    carbsPer100g: 23,
    proteinPer100g: 3,
    fatPer100g: 1,
    category: 'Grains'
  },
  {
    id: 'cheese-cheddar',
    name: 'Cheddar Cheese',
    carbsPer100g: 1,
    proteinPer100g: 25,
    fatPer100g: 33,
    category: 'Dairy'
  },
  {
    id: 'greek-yogurt',
    name: 'Greek Yogurt',
    carbsPer100g: 4,
    proteinPer100g: 10,
    fatPer100g: 5,
    category: 'Dairy',
    portionOptions: [
      { label: '1 cup', grams: 200 }
    ]
  },
  {
    id: 'beef',
    name: 'Beef (lean)',
    carbsPer100g: 0,
    proteinPer100g: 26,
    fatPer100g: 15,
    category: 'Proteins'
  },
  {
    id: 'tuna',
    name: 'Tuna',
    carbsPer100g: 0,
    proteinPer100g: 30,
    fatPer100g: 1,
    category: 'Proteins'
  },
  {
    id: 'almonds',
    name: 'Almonds',
    carbsPer100g: 22,
    proteinPer100g: 21,
    fatPer100g: 50,
    category: 'Nuts & Seeds',
    portionOptions: [
      { label: '1/4 cup', grams: 30 }
    ]
  },
  {
    id: 'peanut-butter',
    name: 'Peanut Butter',
    carbsPer100g: 20,
    proteinPer100g: 25,
    fatPer100g: 50,
    category: 'Nuts & Seeds'
  },
  {
    id: 'avocado',
    name: 'Avocado',
    carbsPer100g: 9,
    proteinPer100g: 2,
    fatPer100g: 15,
    category: 'Fruits',
    portionOptions: [
      { label: '1/2 avocado', grams: 70 },
      { label: '1 whole avocado', grams: 140 }
    ]
  }
];