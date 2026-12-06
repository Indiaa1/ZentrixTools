// Editable restaurant nutrition baseline data for Chipotle and Starbucks calculators
// Disclaimer: Values are estimates derived from published standard nutrition references and may vary by location or recipe update.

export interface NutritionMacros {
  calories: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  sodium: number; // mg
}

export interface ChipotleItem extends NutritionMacros {
  id: string;
  name: string;
  group: 'base' | 'protein' | 'rice' | 'beans' | 'toppings';
  extraMultiplier?: number; // Default 1.5x for toppings, 2x for double protein
}

export const CHIPOTLE_ITEMS: ChipotleItem[] = [
  // Bases
  { id: 'base-bowl', name: 'Burrito Bowl (No Tortilla)', group: 'base', calories: 0, protein: 0, carbs: 0, fat: 0, sodium: 0 },
  { id: 'base-burrito', name: 'Burrito (Flour Tortilla)', group: 'base', calories: 320, protein: 8, carbs: 50, fat: 9, sodium: 600 },
  { id: 'base-salad', name: 'Salad (Supergreens Lettuce)', group: 'base', calories: 15, protein: 1, carbs: 3, fat: 0, sodium: 15 },
  { id: 'base-crispy-tacos', name: '3 Crispy Corn Tacos', group: 'base', calories: 200, protein: 3, carbs: 29, fat: 9, sodium: 10 },
  { id: 'base-soft-tacos', name: '3 Soft Flour Tacos', group: 'base', calories: 250, protein: 6, carbs: 38, fat: 7, sodium: 520 },

  // Proteins
  { id: 'pro-chicken', name: 'Chicken', group: 'protein', calories: 180, protein: 32, carbs: 0, fat: 7, sodium: 310, extraMultiplier: 2 },
  { id: 'pro-steak', name: 'Steak', group: 'protein', calories: 150, protein: 21, carbs: 1, fat: 6, sodium: 330, extraMultiplier: 2 },
  { id: 'pro-barbacoa', name: 'Barbacoa', group: 'protein', calories: 170, protein: 24, carbs: 2, fat: 7, sodium: 530, extraMultiplier: 2 },
  { id: 'pro-carnitas', name: 'Carnitas', group: 'protein', calories: 210, protein: 23, carbs: 0, fat: 12, sodium: 450, extraMultiplier: 2 },
  { id: 'pro-sofritas', name: 'Sofritas (Tofu)', group: 'protein', calories: 150, protein: 8, carbs: 9, fat: 10, sodium: 560, extraMultiplier: 2 },
  { id: 'pro-veggie', name: 'Veggie (Includes Guac Base)', group: 'protein', calories: 230, protein: 2, carbs: 8, fat: 22, sodium: 370, extraMultiplier: 1.5 },

  // Rice
  { id: 'rice-white', name: 'Cilantro-Lime White Rice', group: 'rice', calories: 210, protein: 4, carbs: 40, fat: 4, sodium: 350, extraMultiplier: 1.5 },
  { id: 'rice-brown', name: 'Cilantro-Lime Brown Rice', group: 'rice', calories: 210, protein: 4, carbs: 36, fat: 6, sodium: 190, extraMultiplier: 1.5 },

  // Beans
  { id: 'beans-black', name: 'Black Beans', group: 'beans', calories: 130, protein: 8, carbs: 22, fat: 1.5, sodium: 210, extraMultiplier: 1.5 },
  { id: 'beans-pinto', name: 'Pinto Beans', group: 'beans', calories: 130, protein: 8, carbs: 21, fat: 1.5, sodium: 210, extraMultiplier: 1.5 },

  // Toppings & Salsas
  { id: 'top-fajita', name: 'Fajita Veggies', group: 'toppings', calories: 20, protein: 1, carbs: 5, fat: 0, sodium: 150 },
  { id: 'top-tomato', name: 'Fresh Tomato Salsa', group: 'toppings', calories: 25, protein: 0, carbs: 4, fat: 0, sodium: 550 },
  { id: 'top-corn', name: 'Roasted Chili-Corn Salsa', group: 'toppings', calories: 80, protein: 3, carbs: 16, fat: 1.5, sodium: 330 },
  { id: 'top-green', name: 'Tomatillo-Green Chili Salsa', group: 'toppings', calories: 15, protein: 0, carbs: 4, fat: 0, sodium: 260 },
  { id: 'top-red', name: 'Tomatillo-Red Chili Salsa', group: 'toppings', calories: 30, protein: 0, carbs: 4, fat: 0, sodium: 500 },
  { id: 'top-sourcream', name: 'Sour Cream', group: 'toppings', calories: 110, protein: 2, carbs: 2, fat: 9, sodium: 30 },
  { id: 'top-cheese', name: 'Monterey Jack Cheese', group: 'toppings', calories: 110, protein: 6, carbs: 1, fat: 8, sodium: 190 },
  { id: 'top-guac', name: 'Guacamole', group: 'toppings', calories: 230, protein: 2, carbs: 8, fat: 22, sodium: 370 },
  { id: 'top-queso', name: 'Queso Blanco', group: 'toppings', calories: 120, protein: 5, carbs: 4, fat: 9, sodium: 250 },
  { id: 'top-lettuce', name: 'Romaine Lettuce', group: 'toppings', calories: 5, protein: 0, carbs: 1, fat: 0, sodium: 0 },
  { id: 'top-vinaigrette', name: 'Chipotle-Honey Vinaigrette', group: 'toppings', calories: 220, protein: 1, carbs: 18, fat: 16, sodium: 850 },
];

export type StarbucksSize = 'tall' | 'grande' | 'venti';

export interface StarbucksDrinkSpec {
  calories: number;
  protein: number;
  carbs: number;
  sugar: number;
  fat: number;
  caffeine: number; // mg
  milkOunces: number; // estimated milk volume for milk-swap delta
}

export interface StarbucksDrink {
  id: string;
  name: string;
  category: 'Espresso' | 'Cold Coffee' | 'Frappuccino' | 'Tea & Refreshers';
  supportsMilkSwap: boolean;
  defaultMilkId: string;
  sizes: Record<StarbucksSize, StarbucksDrinkSpec>;
}

export interface StarbucksMilkOption {
  id: string;
  name: string;
  // per fluid ounce approximate nutrition
  calPerOz: number;
  proteinPerOz: number;
  carbsPerOz: number;
  sugarPerOz: number;
  fatPerOz: number;
}

export interface StarbucksSyrupOption {
  id: string;
  name: string;
  calPerPump: number;
  carbsPerPump: number;
  sugarPerPump: number;
  fatPerPump: number;
}

export interface StarbucksToppingOption {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  sugar: number;
  fat: number;
}

export const STARBUCKS_MILKS: StarbucksMilkOption[] = [
  { id: '2percent', name: '2% Milk (Standard)', calPerOz: 15.5, proteinPerOz: 1.0, carbsPerOz: 1.5, sugarPerOz: 1.5, fatPerOz: 0.6 },
  { id: 'nonfat', name: 'Nonfat (Skim) Milk', calPerOz: 10.5, proteinPerOz: 1.0, carbsPerOz: 1.5, sugarPerOz: 1.5, fatPerOz: 0.05 },
  { id: 'whole', name: 'Whole Milk', calPerOz: 19.0, proteinPerOz: 1.0, carbsPerOz: 1.5, sugarPerOz: 1.5, fatPerOz: 1.0 },
  { id: 'oat', name: 'Oatmilk', calPerOz: 17.5, proteinPerOz: 0.4, carbsPerOz: 2.0, sugarPerOz: 0.9, fatPerOz: 0.85 },
  { id: 'almond', name: 'Almondmilk', calPerOz: 7.5, proteinPerOz: 0.25, carbsPerOz: 0.6, sugarPerOz: 0.4, fatPerOz: 0.45 },
  { id: 'soy', name: 'Soymilk', calPerOz: 16.0, proteinPerOz: 0.9, carbsPerOz: 1.75, sugarPerOz: 1.4, fatPerOz: 0.55 },
  { id: 'coconut', name: 'Coconutmilk', calPerOz: 10.0, proteinPerOz: 0.1, carbsPerOz: 1.1, sugarPerOz: 0.9, fatPerOz: 0.55 },
  { id: 'breve', name: 'Half & Half (Breve)', calPerOz: 39.0, proteinPerOz: 0.9, carbsPerOz: 1.3, sugarPerOz: 1.2, fatPerOz: 3.4 },
];

export const STARBUCKS_SYRUPS: StarbucksSyrupOption[] = [
  { id: 'none', name: 'No Extra Syrup', calPerPump: 0, carbsPerPump: 0, sugarPerPump: 0, fatPerPump: 0 },
  { id: 'vanilla', name: 'Vanilla Syrup', calPerPump: 20, carbsPerPump: 5, sugarPerPump: 5, fatPerPump: 0 },
  { id: 'sf-vanilla', name: 'Sugar-Free Vanilla Syrup', calPerPump: 0, carbsPerPump: 0, sugarPerPump: 0, fatPerPump: 0 },
  { id: 'caramel', name: 'Caramel Syrup', calPerPump: 20, carbsPerPump: 5, sugarPerPump: 5, fatPerPump: 0 },
  { id: 'hazelnut', name: 'Hazelnut Syrup', calPerPump: 20, carbsPerPump: 5, sugarPerPump: 5, fatPerPump: 0 },
  { id: 'brown-sugar', name: 'Brown Sugar Syrup', calPerPump: 20, carbsPerPump: 5, sugarPerPump: 5, fatPerPump: 0 },
  { id: 'mocha', name: 'Mocha Sauce', calPerPump: 25, carbsPerPump: 6, sugarPerPump: 5, fatPerPump: 0.5 },
  { id: 'white-mocha', name: 'White Chocolate Mocha Sauce', calPerPump: 60, carbsPerPump: 11, sugarPerPump: 10, fatPerPump: 1.5 },
];

export const STARBUCKS_TOPPINGS: StarbucksToppingOption[] = [
  { id: 'whip', name: 'Whipped Cream', calories: 80, protein: 1, carbs: 2, sugar: 2, fat: 8 },
  { id: 'vscf', name: 'Vanilla Sweet Cream Cold Foam', calories: 110, protein: 1, carbs: 9, sugar: 9, fat: 8 },
  { id: 'caramel-drizzle', name: 'Caramel Drizzle', calories: 15, protein: 0, carbs: 3, sugar: 2, fat: 0.5 },
  { id: 'extra-shot', name: 'Extra Espresso Shot (+75mg Caffeine)', calories: 5, protein: 0, carbs: 1, sugar: 0, fat: 0 },
];

export const STARBUCKS_DRINKS: StarbucksDrink[] = [
  {
    id: 'caffe-latte',
    name: 'Caffè Latte',
    category: 'Espresso',
    supportsMilkSwap: true,
    defaultMilkId: '2percent',
    sizes: {
      tall: { calories: 150, protein: 10, carbs: 15, sugar: 14, fat: 6, caffeine: 75, milkOunces: 10 },
      grande: { calories: 190, protein: 13, carbs: 19, sugar: 18, fat: 7, caffeine: 150, milkOunces: 13 },
      venti: { calories: 250, protein: 16, carbs: 24, sugar: 23, fat: 9, caffeine: 150, milkOunces: 16 },
    },
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Espresso',
    supportsMilkSwap: true,
    defaultMilkId: '2percent',
    sizes: {
      tall: { calories: 190, protein: 8, carbs: 27, sugar: 25, fat: 6, caffeine: 75, milkOunces: 9 },
      grande: { calories: 250, protein: 10, carbs: 35, sugar: 33, fat: 7, caffeine: 150, milkOunces: 12 },
      venti: { calories: 310, protein: 13, carbs: 44, sugar: 42, fat: 9, caffeine: 150, milkOunces: 15 },
    },
  },
  {
    id: 'white-mocha',
    name: 'White Chocolate Mocha (No Whip Base)',
    category: 'Espresso',
    supportsMilkSwap: true,
    defaultMilkId: '2percent',
    sizes: {
      tall: { calories: 270, protein: 10, carbs: 43, sugar: 41, fat: 7, caffeine: 75, milkOunces: 9 },
      grande: { calories: 350, protein: 14, carbs: 53, sugar: 51, fat: 10, caffeine: 150, milkOunces: 12 },
      venti: { calories: 450, protein: 18, carbs: 69, sugar: 66, fat: 13, caffeine: 150, milkOunces: 15 },
    },
  },
  {
    id: 'americano',
    name: 'Caffè Americano',
    category: 'Espresso',
    supportsMilkSwap: false,
    defaultMilkId: '2percent',
    sizes: {
      tall: { calories: 10, protein: 1, carbs: 2, sugar: 0, fat: 0, caffeine: 150, milkOunces: 0 },
      grande: { calories: 15, protein: 1, carbs: 2, sugar: 0, fat: 0, caffeine: 225, milkOunces: 0 },
      venti: { calories: 15, protein: 1, carbs: 3, sugar: 0, fat: 0, caffeine: 300, milkOunces: 0 },
    },
  },
  {
    id: 'cold-brew',
    name: 'Starbucks Cold Brew (Unsweetened)',
    category: 'Cold Coffee',
    supportsMilkSwap: false,
    defaultMilkId: '2percent',
    sizes: {
      tall: { calories: 5, protein: 0, carbs: 0, sugar: 0, fat: 0, caffeine: 155, milkOunces: 0 },
      grande: { calories: 5, protein: 0, carbs: 0, sugar: 0, fat: 0, caffeine: 205, milkOunces: 0 },
      venti: { calories: 5, protein: 0, carbs: 0, sugar: 0, fat: 0, caffeine: 310, milkOunces: 0 },
    },
  },
  {
    id: 'iced-brown-sugar-oat',
    name: 'Iced Brown Sugar Oatmilk Shaken Espresso',
    category: 'Cold Coffee',
    supportsMilkSwap: true,
    defaultMilkId: 'oat',
    sizes: {
      tall: { calories: 100, protein: 1, carbs: 18, sugar: 10, fat: 2.5, caffeine: 170, milkOunces: 4 },
      grande: { calories: 120, protein: 1, carbs: 25, sugar: 12, fat: 3, caffeine: 255, milkOunces: 5 },
      venti: { calories: 190, protein: 2, carbs: 38, sugar: 18, fat: 4.5, caffeine: 340, milkOunces: 7 },
    },
  },
  {
    id: 'caramel-frappuccino',
    name: 'Caramel Frappuccino (No Whip Base)',
    category: 'Frappuccino',
    supportsMilkSwap: true,
    defaultMilkId: 'whole',
    sizes: {
      tall: { calories: 220, protein: 3, carbs: 45, sugar: 44, fat: 3.5, caffeine: 65, milkOunces: 4 },
      grande: { calories: 300, protein: 4, carbs: 64, sugar: 62, fat: 5, caffeine: 90, milkOunces: 5 },
      venti: { calories: 390, protein: 5, carbs: 85, sugar: 82, fat: 6, caffeine: 120, milkOunces: 7 },
    },
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Tea Latte',
    category: 'Tea & Refreshers',
    supportsMilkSwap: true,
    defaultMilkId: '2percent',
    sizes: {
      tall: { calories: 190, protein: 9, carbs: 27, sugar: 25, fat: 5, caffeine: 55, milkOunces: 10 },
      grande: { calories: 240, protein: 12, carbs: 34, sugar: 32, fat: 7, caffeine: 80, milkOunces: 13 },
      venti: { calories: 320, protein: 16, carbs: 45, sugar: 43, fat: 9, caffeine: 110, milkOunces: 16 },
    },
  },
  {
    id: 'pink-drink',
    name: 'Pink Drink Starbucks Refresher',
    category: 'Tea & Refreshers',
    supportsMilkSwap: false,
    defaultMilkId: 'coconut',
    sizes: {
      tall: { calories: 110, protein: 1, carbs: 20, sugar: 18, fat: 2, caffeine: 35, milkOunces: 0 },
      grande: { calories: 140, protein: 1, carbs: 27, sugar: 24, fat: 2.5, caffeine: 45, milkOunces: 0 },
      venti: { calories: 200, protein: 2, carbs: 38, sugar: 35, fat: 3.5, caffeine: 70, milkOunces: 0 },
    },
  },
];
