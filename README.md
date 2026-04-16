# Recipe Extractor & Meal Planner

A production-ready full-stack application that extracts structured recipe data from any recipe blog URL using an LLM, stores the data in a PostgreSQL database, and allows users to generate consolidated shopping lists for meal planning.

## 🚀 Tech Stack

* **Frontend:** React 19, Vite, Tailwind CSS, Lucide React
* **Backend:** FastAPI, Python 3, SQLAlchemy, BeautifulSoup4
* **Database:** PostgreSQL (JSONB for flexible schema storage)
* **AI / LLM:** Google Gemini 2.5 Pro via LangChain

## 📂 Project Structure

```text
/
├── backend/                  # Python FastAPI Backend
│   ├── db/                   # Database configuration and SQLAlchemy models
│   ├── prompts/              # LangChain prompt templates for Gemini
│   ├── routes/               # FastAPI route handlers
│   ├── schemas/              # Pydantic models for request/response validation
│   ├── services/             # BeautifulSoup scraper and LangChain LLM logic
│   ├── main.py               # FastAPI application entry point
│   └── requirements.txt      # Python dependencies
├── src/                      # React Frontend
│   ├── components/           # Reusable UI components (Sidebar, RecipeDisplay, etc.)
│   ├── api.ts                # API client for communicating with the backend
│   ├── types.ts              # TypeScript interfaces matching backend schemas
│   ├── App.tsx               # Main application layout and routing
│   └── main.tsx              # React entry point
├── .env.example              # Example environment variables
└── package.json              # Node.js dependencies and scripts
```

## 🛠️ Local Setup Instructions

Because this application uses a Python backend and a PostgreSQL database, you must run it locally to test the full end-to-end functionality.

### 1. Prerequisites
* Python 3.9+
* Node.js 18+
* PostgreSQL installed and running locally

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `/backend` directory and add your credentials:
   ```env
   GEMINI_API_KEY="your_google_gemini_api_key"
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/recipe_db"
   ```
5. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *(The database tables will be created automatically on startup).*

### 3. Frontend Setup
1. Open a new terminal and navigate to the project root.
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:3000` (or the port Vite provides).

## 💡 Features

1. **Extract Recipe:** Paste a URL from any recipe blog. The backend scrapes the HTML, strips out the noise, and uses Gemini to extract a clean, structured JSON representation of the recipe.
2. **History Log:** View all previously extracted recipes, fetched directly from the PostgreSQL database.
3. **Meal Planner:** Select up to 5 recipes to automatically merge and deduplicate their ingredients into a categorized shopping list.
