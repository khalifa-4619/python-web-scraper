def clean_book_data(books):
    cleaned_books = []

    rating_map = {
        "One": 1,
        "Two": 2,
        "Three": 3,
        "Four": 4,
        "Five": 5
    }

    for book in books:
        title = book["title"].strip()

        price = book["price"].replace("£", "").strip()
        price_value = float(price)

        rating = rating_map.get(book["rating"], 0)

        availability = "In stock" in book["availability"]

        cleaned_books.append({
            "title": title,
            "price": price_value,
            "currency": "GBP",
            "rating": rating,
            "availability": availability,
            "url": book["url"],
            "image_url": book.get("image_url")
        })

    return cleaned_books
