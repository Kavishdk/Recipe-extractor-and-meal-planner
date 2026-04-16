import os
import json
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.prompts import PromptTemplate
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get the API Key from environment variables
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    # We raise an error early to avoid LangChain falling back to GCP Application Default Credentials (ADC)
    raise ValueError("GEMINI_API_KEY is missing. Please check your .env file.")

# Initialize Gemini via LangChain strictly using the API Key
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=api_key,
    temperature=0.1
)

def extract_recipe_json(html_text: str) -> dict:
    """
    Sends scraped text to Gemini to extract structured recipe JSON.
    """
    prompt_path = os.path.join(os.path.dirname(__file__), "..", "prompts", "recipe_prompt.txt")
    
    try:
        with open(prompt_path, "r", encoding="utf-8") as f:
            template = f.read()
    except FileNotFoundError:
        # Robust fallback template
        template = """
        Extract the recipe details from the following text into a strict JSON format.
        Text: {text}
        JSON:
        """

    prompt = PromptTemplate(
        input_variables=["text"],
        template=template
    )

    chain = prompt | llm

    try:
        # Limit text length (Gemini 1.5 Pro has 1M+ context, but 30k is more than enough for recipes)
        truncated_text = html_text[:30000] 
        
        response = chain.invoke({"text": truncated_text})
        content = response.content

        # Clean markdown formatting if present
        content = content.strip()
        if content.startswith("```json"):
            content = content[7:]
        if content.startswith("```"):
            content = content[3:]
        if content.endswith("```"):
            content = content[:-3]
        
        return json.loads(content.strip())
        
    except json.JSONDecodeError:
        raise Exception("LLM failed to return valid JSON. The model might have encountered unexpected content.")
    except Exception as e:
        raise Exception(f"LLM Extraction failed: {str(e)}")
