import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin


BASE_URL = "https://books.toscrape.com/"


def scrape_books(url=BASE_URL):
    """
    Extract book information from Books to Scrape.
    """

    try:
        # Send HTTP request
        response = requests.get(url, timeout=15)
        response.raise_for_status()

        # Ensure correct character encoding
        response.encoding = "utf-8"

        # Parse HTML content
        soup = BeautifulSoup(response.text, "html.parser")

        # Find all book containers
        books = soup.find_all("article", class_="product_pod")

        scraped_books = []

        for book in books:

            # Extract title
            title = book.h3.a["title"]

            # Extract price
            price = book.find("p", class_="price_color").text

            # Extract rating
            rating_element = book.find(
                "p", class_="star-rating"
            )
            rating = rating_element["class"][1]

            # Extract availability
            availability = book.find(
                "p", class_="availability"
            ).text.strip()

            # Extract book URL
            book_path = book.h3.a["href"]
            book_url = urljoin(url, book_path)

            scraped_books.append({
                "title": title,
                "price": price,
                "rating": rating,
                "availability": availability,
                "url": book_url
            })

        return scraped_books

    except requests.RequestException as error:
        print(f"Request error: {error}")
        return []
