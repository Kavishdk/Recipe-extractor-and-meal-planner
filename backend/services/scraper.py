import requests
import cloudscraper
from bs4 import BeautifulSoup

def scrape_recipe_content(url: str) -> str:
    """
    Scrapes the HTML content of a recipe blog and extracts visible text.
    Uses cloudscraper to bypass Cloudflare anti-bot protection.
    """
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        "DNT": "1",
        "Connection": "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
    }

    try:
        # Try cloudscraper first (handles Cloudflare)
        scraper = cloudscraper.create_scraper(
            browser={"browser": "chrome", "platform": "windows", "mobile": False}
        )
        response = scraper.get(url, headers=headers, timeout=20)
        response.raise_for_status()
    except Exception:
        try:
            # Fallback to regular requests
            response = requests.get(url, headers=headers, timeout=15)
            response.raise_for_status()
        except requests.RequestException as e:
            raise Exception(f"Failed to fetch URL: {str(e)}")

    try:
        soup = BeautifulSoup(response.content, "html.parser")

        # Remove unnecessary elements that clutter the LLM context
        for element in soup(["script", "style", "nav", "footer", "header", "aside", "form"]):
            element.extract()

        # Extract text with line breaks
        text = soup.get_text(separator="\n")

        # Clean up excessive whitespace
        lines = (line.strip() for line in text.splitlines())
        chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
        cleaned_text = "\n".join(chunk for chunk in chunks if chunk)

        return cleaned_text
    except Exception as e:
        raise Exception(f"Error scraping content: {str(e)}")

