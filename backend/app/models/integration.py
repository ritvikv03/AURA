from sqlalchemy import Column, String, DateTime, ForeignKey, LargeBinary, Index
from sqlalchemy.dialects.postgresql import UUID, ARRAY
from sqlalchemy.orm import relationship
from .base import Base, UUIDMixin, TimestampMixin


class Integration(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "integrations"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    provider = Column(String(50), nullable=False)  # healthkit, googlefit, fitbit, oura
    scopes = Column(ARRAY(String), nullable=False)
    status = Column(String(20), nullable=False)  # pending, active, inactive, error
    credentials_encrypted = Column(LargeBinary, nullable=True)

    # Relationships
    user = relationship("User", back_populates="integrations")

    # Indexes
    __table_args__ = (Index("idx_user_provider", "user_id", "provider"),)

    def __repr__(self):
        return f"<Integration(id={self.id}, provider={self.provider}, status={self.status})>"
