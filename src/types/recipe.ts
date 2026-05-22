export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  ingredients: string[];
  instructions: string[];
  tips?: string[];
  nutritionNotes?: string;
  tags: string[];
  generatedAt: string;
  isFavorite?: boolean;
  rating?: number; // 1–5
}

export interface GenerateRecipeRequest {
  ingredients: string[];
  dietaryPreferences?: string[];
  cuisineStyle?: string;
  mealType?: string;
}

export interface GenerateRecipeResponse {
  recipe: Recipe;
}

export interface ApiError {
  error: string;
  details?: string;
}

export type DietaryPreference =
  | 'Vegetarian'
  | 'Vegan'
  | 'Gluten-Free'
  | 'Dairy-Free'
  | 'Keto'
  | 'Low-Carb'
  | 'High-Protein';

export type MealType =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Snack'
  | 'Dessert'
  | 'Appetizer';

export type CuisineStyle =
  | 'Italian'
  | 'Asian'
  | 'Mexican'
  | 'Mediterranean'
  | 'American'
  | 'Indian'
  | 'French'
  | 'Thai'
  | 'Any';
