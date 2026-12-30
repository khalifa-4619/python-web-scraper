from fastapi import FastAPI

from app.routes import router


app = FastAPI(
    title="Python Web Scraper API",
    description="An API for extracting book information from Books to Scrape.",
    version="1.0.0"
)


app.include_router(router)
