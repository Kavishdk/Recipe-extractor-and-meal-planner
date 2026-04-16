export interface RecipeIngredient {
  quantity: string;
  unit: string;
  item: string;
}

export interface NutritionEstimate {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface RecipeData {
  title: string;
  cuisine: string;
  prep_time: string;
  cook_time: string;
  total_time: string;
  servings: string;
  difficulty: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  nutrition_estimate: NutritionEstimate;
  substitutions: string[];
  shopping_list: Record<string, string[]>;
  related_recipes: string[];
}

export interface Recipe {
  id: number;
  url: string;
  title: string;
  cuisine: string;
  difficulty: string;
  recipe_data: RecipeData;
  created_at: string;
}
