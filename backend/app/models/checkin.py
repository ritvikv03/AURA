from sqlalchemy import Column, String, DateTime, SmallInteger, ForeignKey, Text, Index
from sqlalchemy.dialects.postgresql import UUID, ARRAY
from sqlalchemy.orm import relationship
from .base import Base, UUIDMixin


class CheckIn(Base, UUIDMixin):
    __tablename__ = "checkins"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    ts = Column(DateTime, nullable=False, index=True)
    mood = Column(SmallInteger, nullable=False)  # -2 to +2
    tags = Column(ARRAY(Text), nullable=True)
    note = Column(Text, nullable=True)

    # Relationships
    user = relationship("User", back_populates="checkins")

    # Indexes
    __table_args__ = (
        Index("idx_user_ts", "user_id", "ts"),
        Index("idx_tags", "tags", postgresql_using="gin"),
    )

    def __repr__(self):
        return f"<CheckIn(id={self.id}, user_id={self.user_id}, mood={self.mood})>"
