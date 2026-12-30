import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin

BASE_URL = "https://books.toscrape.com/"


def scrape_books(url=BASE_URL):
    """
    Extract book information, including cover image URLs,
    from Books to Scrape.
    """
    try:
        response = requests.get(url, timeout=15)
        response.raise_for_status()
        response.encoding = "utf-8"

        soup = BeautifulSoup(response.text, "html.parser")

        books = soup.find_all("article", class_="product_pod")

        scraped_books = []

        for book in books:
            title = book.h3.a["title"]

            price = book.find(
                "p", class_="price_color"
            ).text

            rating_element = book.find(
                "p", class_="star-rating"
            )

            rating = rating_element["class"][1]

            availability = book.find(
                "p", class_="availability"
            ).text.strip()

            book_path = book.h3.a["href"]
            book_url = urljoin(url, book_path)

            # Extract book cover image
            image_element = book.find("img")

            image_url = None

            if image_element:
                image_path = image_element.get("src")

                if image_path:
                    image_url = urljoin(url, image_path)

            scraped_books.append({
                "title": title,
                "price": price,
                "rating": rating,
                "availability": availability,
                "url": book_url,
                "image_url": image_url
            })

        return scraped_books

    except requests.RequestException as error:
        print(f"Request error: {error}")
        return []
