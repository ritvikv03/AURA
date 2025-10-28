from sqlalchemy import Column, String, Integer, SmallInteger, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from .base import Base, UUIDMixin


class Intervention(Base, UUIDMixin):
    __tablename__ = "interventions"

    slug = Column(String(100), unique=True, nullable=False)
    type = Column(String(50), nullable=False)  # breathing, grounding, reframe, walking, journaling
    content_json = Column(JSONB, nullable=False)  # Instructions, audio URLs, scripts
    duration_seconds = Column(Integer, nullable=False)

    # Relationships
    events = relationship("InterventionEvent", back_populates="intervention")

    def __repr__(self):
        return f"<Intervention(id={self.id}, slug={self.slug}, type={self.type})>"


class InterventionEvent(Base, UUIDMixin):
    __tablename__ = "intervention_events"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    intervention_id = Column(UUID(as_uuid=True), ForeignKey("interventions.id"), nullable=False)
    ts = Column(DateTime, nullable=False, index=True)
    outcome = Column(String(20), nullable=False)  # completed, skipped, abandoned
    effectiveness_rating = Column(SmallInteger, nullable=True)  # 1-5
    feedback = Column(String, nullable=True)

    # Relationships
    user = relationship("User", back_populates="intervention_events")
    intervention = relationship("Intervention", back_populates="events")

    def __repr__(self):
        return f"<InterventionEvent(id={self.id}, intervention_id={self.intervention_id}, outcome={self.outcome})>"
