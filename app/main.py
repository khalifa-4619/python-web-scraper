from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import router
from app.database import engine, Base
from app import models


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Python Web Scraper API",
    description="An API for extracting and managing book information.",
    version="1.0.0"
)


origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://booknest-wyq9.onrender.com",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(router)
