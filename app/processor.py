def clean_book_data(books):
    """
    Clean and standardize scraped book information.
    """

    cleaned_books = []

    for book in books:

        # Clean book title
        title = book["title"].strip()

        # Clean price
        price = book["price"].replace("£", "").strip()

        # Convert price to numeric value
        price_value = float(price)

        # Convert rating to numeric value
        rating_map = {
            "One": 1,
            "Two": 2,
            "Three": 3,
            "Four": 4,
            "Five": 5
        }

        rating = rating_map.get(book["rating"], 0)

        # Standardize availability
        availability = "In stock" in book["availability"]

        cleaned_books.append({
            "title": title,
            "price": price_value,
            "currency": "GBP",
            "rating": rating,
            "availability": availability,
            "url": book["url"]
        })

    return cleaned_books
