import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import recipe
from db.database import engine, Base, SessionLocal
from sqlalchemy import text

# Create database tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Recipe Extractor & Meal Planner API",
    description="API for extracting recipes via LLM and managing meal plans.",
    version="1.0.0"
)

# Configure CORS
allowed_origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(recipe.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "Recipe Extractor API is running. Visit /docs for Swagger UI."}

@app.get("/health")
def health_check():
    try:
        # Try to create a connection and execute a simple query
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "database": "disconnected", "error": str(e)}
