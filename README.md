# BookNest — Python Web Scraper

BookNest is a full-stack book discovery application built with Python and React. It scrapes book information from Books to Scrape, processes the extracted data, stores it in an SQLite database, and presents it through a responsive web interface.

## Features

- Scrape book information from an external website.
- Extract book titles, prices, ratings, availability and URLs.
- Clean and standardize extracted information.
- Store book records using SQLite and SQLAlchemy.
- Search books by title.
- Retrieve individual book records.
- Display book information through a responsive React interface.
- Provide user feedback through toast notifications.
- Automated backend tests using pytest.

## Technology Stack

### Backend
- Python
- FastAPI
- Requests
- BeautifulSoup4
- SQLAlchemy
- SQLite

### Frontend
- React
- Vite
- Tailwind CSS
- Sonner

### Testing
- pytest
- FastAPI TestClient

## Project Structure

```text
python-web-scraper/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── routes.py
│   ├── scraper.py
│   ├── processor.py
│   ├── database.py
│   └── models.py
├── tests/
│   ├── __init__.py
│   ├── test_api.py
│   └── test_scraper.py
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone git@github.com:khalifa-4619/python-web-scraper.git
cd python-web-scraper
```

### 2. Set up the Python backend

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Start the backend

```bash
uvicorn app.main:app --reload
```

Backend:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

The SQLite database is automatically initialized when the application starts.

### 4. Set up the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd python-web-scraper/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/books` | Retrieve available books |
| GET | `/books/search?q=light` | Search books by title |
| GET | `/books/{book_id}` | Retrieve a book by ID |

## Running Tests

From the project root, run:

```bash
pytest -v
```

## Data Source

Book information is extracted from:

https://books.toscrape.com/

This website provides sample book data for web scraping practice and educational projects.

## Author

Built by IndispensableGee.

© 2026 BookNest. All rights reserved.
```

After saving the README, commit it:

```bash
git add README.md
git commit -m "docs: add project setup and usage documentation"
git push origin main
```

**One final thing:** Once you've pushed everything, we'll perform a quick end-to-end check of the backend, frontend and database together. That way, you can confidently demonstrate the project to your lecturer.
