from fastapi import APIRouter, HTTPException, Query, Depends
from sqlalchemy.orm import Session

from app.scraper import scrape_books
from app.processor import clean_book_data
from app.database import get_db
from app.models import Book


router = APIRouter()


def refresh_books(db: Session):
    """
    Scrape books, process the data and save it to SQLite.
    """

    raw_books = scrape_books()

    if not raw_books:
        return False

    books = clean_book_data(raw_books)

    for item in books:

        existing_book = db.query(Book).filter(
            Book.url == item["url"]
        ).first()

        if existing_book:

            existing_book.title = item["title"]
            existing_book.price = item["price"]
            existing_book.currency = item["currency"]
            existing_book.rating = item["rating"]
            existing_book.availability = item["availability"]

        else:

            new_book = Book(**item)
            db.add(new_book)

    db.commit()

    return True


@router.get("/")
def home():
    return {
        "message": "Welcome to Python Web Scraper API",
        "status": "running"
    }


@router.get("/books")
def get_books(db: Session = Depends(get_db)):

    refreshed = refresh_books(db)

    books = db.query(Book).all()

    if not books:
        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve books"
        )

    return {
        "total": len(books),
        "books": [
            {
                "title": book.title,
                "price": book.price,
                "currency": book.currency,
                "rating": book.rating,
                "availability": book.availability,
                "url": book.url
            }
            for book in books
        ],
        "source": "live" if refreshed else "database_cache"
    }


@router.get("/books/search")
def search_books(
    q: str = Query(..., min_length=1),
    db: Session = Depends(get_db)
):

    refreshed = refresh_books(db)

    results = db.query(Book).filter(
        Book.title.ilike(f"%{q}%")
    ).all()

    if not results and not refreshed:
        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve books"
        )

    return {
        "query": q,
        "total": len(results),
        "books": [
            {
                "title": book.title,
                "price": book.price,
                "currency": book.currency,
                "rating": book.rating,
                "availability": book.availability,
                "url": book.url
            }
            for book in results
        ]
    }


@router.get("/books/{book_id}")
def get_book(
    book_id: int,
    db: Session = Depends(get_db)
):

    book = db.query(Book).filter(
        Book.id == book_id
    ).first()

    if not book:
        refresh_books(db)

        book = db.query(Book).filter(
            Book.id == book_id
        ).first()

    if not book:
        raise HTTPException(
            status_code=404,
            detail="Book not found"
        )

    return {
        "title": book.title,
        "price": book.price,
        "currency": book.currency,
        "rating": book.rating,
        "availability": book.availability,
        "url": book.url
    }
