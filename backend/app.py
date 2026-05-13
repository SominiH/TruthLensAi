from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from analyzer import analyze_news

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NewsInput(BaseModel):
    text: str

@app.get("/")
def home():
    return {"message": "TruthLens AI Running"}

@app.post("/analyze")
def analyze(data: NewsInput):
    result = analyze_news(data.text)
    return {"analysis": result}
