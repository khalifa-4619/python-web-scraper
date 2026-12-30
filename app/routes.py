from fastapi import APIRouter, HTTPException, Query

from app.scraper import scrape_books
from app.processor import clean_book_data


router = APIRouter()


@router.get("/")
def home():
    return {
        "message": "Welcome to Python Web Scraper API",
        "status": "running"
    }


@router.get("/books")
def get_books():
    raw_books = scrape_books()

    if not raw_books:
        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve books from the website"
        )

    books = clean_book_data(raw_books)

    return {
        "total": len(books),
        "books": books
    }
@router.get("/books/search")
def search_books(q: str = Query(..., min_length=1)):

    raw_books = scrape_books()

    if not raw_books:
        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve books"
        )

    books = clean_book_data(raw_books)

    results = [
        book for book in books
        if q.lower() in book["title"].lower()
    ]

    return {
        "query": q,
        "total": len(results),
        "books": results
    }


@router.get("/books/{book_id}")
def get_book(book_id: int):

    raw_books = scrape_books()

    if not raw_books:
        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve books"
        )

    books = clean_book_data(raw_books)

    if book_id < 1 or book_id > len(books):
        raise HTTPException(
            status_code=404,
            detail="Book not found"
        )

    return books[book_id - 1]


