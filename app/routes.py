from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Book
from app.scraper import scrape_books
from app.processor import clean_book_data


router = APIRouter()


def refresh_books(db: Session):
    """
    Scrape books and synchronize them with the database.
    """

    scraped_data = scrape_books()

    if not scraped_data:
        return False

    cleaned_data = clean_book_data(scraped_data)

    for book_data in cleaned_data:

        existing_book = (
            db.query(Book)
            .filter(Book.url == book_data["url"])
            .first()
        )

        if existing_book:

            existing_book.title = book_data["title"]
            existing_book.price = book_data["price"]
            existing_book.currency = book_data["currency"]
            existing_book.rating = book_data["rating"]
            existing_book.availability = book_data["availability"]
            existing_book.image_url = book_data["image_url"]

        else:

            new_book = Book(**book_data)

            db.add(new_book)

    db.commit()

    return True


def serialize_book(book):
    """
    Convert a database book record into a JSON-friendly dictionary.
    """

    return {
        "id": book.id,
        "title": book.title,
        "price": book.price,
        "currency": book.currency,
        "rating": book.rating,
        "availability": book.availability,
        "url": book.url,
        "image_url": book.image_url
    }


@router.get("/")
def home():
    return {
        "message": "Welcome to BookNest API",
        "status": "running"
    }


@router.get("/books")
def get_books(db: Session = Depends(get_db)):

    refreshed = refresh_books(db)

    books = db.query(Book).all()

    return {
        "total": len(books),
        "source": "live" if refreshed else "database_cache",
        "books": [serialize_book(book) for book in books]
    }


@router.get("/books/search")
def search_books(
    q: str,
    db: Session = Depends(get_db)
):

    refreshed = refresh_books(db)

    books = (
        db.query(Book)
        .filter(Book.title.ilike(f"%{q}%"))
        .all()
    )

    return {
        "query": q,
        "total": len(books),
        "source": "live" if refreshed else "database_cache",
        "books": [serialize_book(book) for book in books]
    }


@router.get("/books/{book_id}")
def get_book(
    book_id: int,
    db: Session = Depends(get_db)
):

    book = db.query(Book).filter(Book.id == book_id).first()

    if not book:
        refresh_books(db)
        book = db.query(Book).filter(Book.id == book_id).first()

    if not book:
        raise HTTPException(
            status_code=404,
            detail="Book not found"
        )

    return serialize_book(book)
