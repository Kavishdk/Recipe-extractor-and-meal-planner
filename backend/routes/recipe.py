from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db.database import get_db
from db.models import Recipe
from schemas.recipe_schema import ExtractRequest, RecipeResponse
from services.scraper import scrape_recipe_content
from services.llm_service import extract_recipe_json

router = APIRouter()

@router.post("/extract", response_model=RecipeResponse)
def extract_recipe(request: ExtractRequest, db: Session = Depends(get_db)):
    url_str = str(request.url)

    # 1. Check if recipe already exists in DB
    existing_recipe = db.query(Recipe).filter(Recipe.url == url_str).first()
    if existing_recipe:
        return existing_recipe

    try:
        # 2. Scrape HTML content
        text_content = scrape_recipe_content(url_str)
        
        if len(text_content) < 100:
            raise HTTPException(status_code=400, detail="Not enough content found at URL.")

        # 3. Extract structured data via LLM
        recipe_json = extract_recipe_json(text_content)

        # 4. Save to PostgreSQL
        new_recipe = Recipe(
            url=url_str,
            title=recipe_json.get("title", "Unknown Title"),
            cuisine=recipe_json.get("cuisine", ""),
            difficulty=recipe_json.get("difficulty", ""),
            recipe_data=recipe_json
        )
        
        db.add(new_recipe)
        db.commit()
        db.refresh(new_recipe)

        return new_recipe

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/recipes", response_model=List[RecipeResponse])
def get_recipes(db: Session = Depends(get_db)):
    return db.query(Recipe).order_by(Recipe.created_at.desc()).all()

@router.get("/recipes/{recipe_id}", response_model=RecipeResponse)
def get_recipe(recipe_id: int, db: Session = Depends(get_db)):
    recipe = db.query(Recipe).filter(Recipe.id == recipe_id).first()
    if not recipe:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe
