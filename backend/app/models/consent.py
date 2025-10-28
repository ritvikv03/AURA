from sqlalchemy import Column, String, DateTime, ForeignKey, Index
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from .base import Base, UUIDMixin


class Consent(Base, UUIDMixin):
    __tablename__ = "consents"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    consent_type = Column(String(50), nullable=False)  # microphone, wearable_data, cloud_sync, analytics
    granted_at = Column(DateTime, nullable=False)
    scope_json = Column(JSONB, nullable=True)

    # Relationships
    user = relationship("User", back_populates="consents")

    # Indexes
    __table_args__ = (Index("idx_user_consent_type", "user_id", "consent_type"),)

    def __repr__(self):
        return f"<Consent(id={self.id}, user_id={self.user_id}, type={self.consent_type})>"
