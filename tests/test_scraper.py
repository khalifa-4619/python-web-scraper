from app.processor import clean_book_data


def test_clean_book_data():
    raw_books = [
        {
            "title": "  A Light in the Attic  ",
            "price": "£51.77",
            "rating": "Three",
            "availability": "In stock",
            "url": "https://example.com/book"
        }
    ]

    result = clean_book_data(raw_books)

    assert len(result) == 1
    assert result[0]["title"] == "A Light in the Attic"
    assert result[0]["price"] == 51.77
    assert result[0]["currency"] == "GBP"
    assert result[0]["rating"] == 3
    assert result[0]["availability"] is True
    assert result[0]["url"] == "https://example.com/book"


def test_clean_empty_book_list():
    result = clean_book_data([])

    assert result == []
