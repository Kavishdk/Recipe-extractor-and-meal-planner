from pydantic import BaseModel, HttpUrl
from typing import List, Dict, Optional
from datetime import datetime

class ExtractRequest(BaseModel):
    url: HttpUrl

class RecipeIngredient(BaseModel):
    quantity: str
    unit: str
    item: str

class NutritionEstimate(BaseModel):
    calories: str
    protein: str
    carbs: str
    fat: str

class RecipeData(BaseModel):
    title: str
    cuisine: str
    prep_time: str
    cook_time: str
    total_time: str
    servings: str
    difficulty: str
    ingredients: List[RecipeIngredient]
    instructions: List[str]
    nutrition_estimate: NutritionEstimate
    substitutions: List[str]
    shopping_list: Dict[str, List[str]]
    related_recipes: List[str]

class RecipeResponse(BaseModel):
    id: int
    url: str
    title: str
    cuisine: str
    difficulty: str
    recipe_data: RecipeData
    created_at: datetime

    class Config:
        from_attributes = True
