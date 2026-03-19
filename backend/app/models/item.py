from sqlalchemy import Boolean, Column, String, Text

from app.models.base import BaseModel


class Item(BaseModel):
    """Item model"""

    __tablename__ = "items"

    title = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
