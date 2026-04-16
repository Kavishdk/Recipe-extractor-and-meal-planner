-- PostgreSQL Database Schema for Recipe Extractor & Meal Planner

-- Create the recipes table
CREATE TABLE IF NOT EXISTS recipes (
    id SERIAL PRIMARY KEY,
    url VARCHAR(2048) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    cuisine VARCHAR(100),
    difficulty VARCHAR(50),
    
    -- JSONB column to store the entire structured output from the LLM natively
    recipe_data JSONB NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster querying
CREATE INDEX IF NOT EXISTS idx_recipes_url ON recipes(url);
CREATE INDEX IF NOT EXISTS idx_recipes_title ON recipes(title);
CREATE INDEX IF NOT EXISTS idx_recipes_created_at ON recipes(created_at DESC);

-- Example of a GIN index if we wanted to query inside the JSONB data (e.g., finding specific ingredients)
-- CREATE INDEX IF NOT EXISTS idx_recipes_data_gin ON recipes USING GIN (recipe_data);
