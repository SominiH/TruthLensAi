import google.generativeai as genai
import os

from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel("gemini-2.5-flash")

def analyze_news(news_text):

    prompt = f"""
    You are an advanced AI news verification agent.

    Analyze the following news and answer with exactly one word: Real or Fake.
    Do not include any explanation, formatting, symbols, or confidence score.

    News:
    {news_text}
    """

    response = model.generate_content(prompt)
    answer = response.text.strip()
    if "real" in answer.lower() and "fake" not in answer.lower():
        return "Real"
    if "fake" in answer.lower() and "real" not in answer.lower():
        return "Fake"
    if answer.lower().startswith("real"):
        return "Real"
    if answer.lower().startswith("fake"):
        return "Fake"
    return answer
