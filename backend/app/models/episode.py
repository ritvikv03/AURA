from sqlalchemy import Column, String, DateTime, Float, ForeignKey, Index
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from .base import Base, UUIDMixin


class Episode(Base, UUIDMixin):
    __tablename__ = "episodes"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    start_ts = Column(DateTime, nullable=False, index=True)
    end_ts = Column(DateTime, nullable=True)
    source = Column(String(50), nullable=False)  # on_device_audio, wearable, manual
    label_ai = Column(String(50), nullable=True)  # AI-suggested label
    label_user = Column(String(50), nullable=True)  # User-confirmed label
    intensity = Column(Float, nullable=False)  # 0.0-1.0
    confidence = Column(Float, nullable=True)  # 0.0-1.0
    features_json = Column(JSONB, nullable=True)  # Aggregated audio features
    context_json = Column(JSONB, nullable=True)  # Context data (location, time, etc.)

    # Relationships
    user = relationship("User", back_populates="episodes")

    # Indexes
    __table_args__ = (
        Index("idx_user_start_ts", "user_id", "start_ts"),
        Index("idx_label_user", "label_user"),
    )

    def __repr__(self):
        return f"<Episode(id={self.id}, user_id={self.user_id}, start_ts={self.start_ts})>"
