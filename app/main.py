
from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from core.search import search
from app.schema import SearchResponse

app = FastAPI(title="CurryScope API")


@app.get("/search", response_model=SearchResponse)
def search_recipes(q: str, top_k: int = 5):
    results = search(q, top_k=top_k)
    return SearchResponse(query=q, results=results)


BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

app.mount(
    "/",
    StaticFiles(directory=FRONTEND_DIR, html=True),
    name="frontend"
)
