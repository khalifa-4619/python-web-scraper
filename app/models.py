from sqlalchemy import Column, Integer, String, Float, Boolean

from app.database import Base


class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    price = Column(Float, nullable=False)

    currency = Column(String, default="GBP")

    rating = Column(Integer)

    availability = Column(Boolean, default=True)

    url = Column(String, unique=True, nullable=False)

    image_url = Column(String, nullable=True)
