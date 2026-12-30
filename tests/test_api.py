import pytest

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from fastapi.testclient import TestClient

from app.main import app
from app.database import Base, get_db


# Create an isolated in-memory database for testing
test_engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=test_engine
)


def override_get_db():
    db = TestingSessionLocal()

    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)


@pytest.fixture(autouse=True)
def setup_test_database():
    Base.metadata.drop_all(bind=test_engine)
    Base.metadata.create_all(bind=test_engine)

    yield

    Base.metadata.drop_all(bind=test_engine)


def test_home_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["status"] == "running"


def test_search_books(monkeypatch):

    sample_books = [
        {
            "title": "A Light in the Attic",
            "price": "£51.77",
            "rating": "Three",
            "availability": "In stock",
            "url": "https://example.com/book"
        }
    ]

    monkeypatch.setattr(
        "app.routes.scrape_books",
        lambda: sample_books
    )

    response = client.get("/books/search?q=light")

    assert response.status_code == 200
    assert response.json()["total"] == 1
    assert response.json()["books"][0]["title"] == "A Light in the Attic"


def test_book_not_found(monkeypatch):

    monkeypatch.setattr(
        "app.routes.scrape_books",
        lambda: []
    )

    response = client.get("/books/100")

    assert response.status_code == 404
    assert response.json()["detail"] == "Book not found"
