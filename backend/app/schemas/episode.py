from datetime import datetime
from typing import Optional, Dict, Any
from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID


class EpisodeBase(BaseModel):
    start_ts: datetime
    end_ts: Optional[datetime] = None
    source: str = Field(..., pattern="^(on_device_audio|wearable|manual)$")
    label_ai: Optional[str] = Field(None, pattern="^(stress|sadness|frustration|exhaustion|none)$")
    label_user: Optional[str] = None
    intensity: float = Field(..., ge=0.0, le=1.0)
    confidence: Optional[float] = Field(None, ge=0.0, le=1.0)
    features: Optional[Dict[str, Any]] = None
    context: Optional[Dict[str, Any]] = None


class EpisodeCreate(EpisodeBase):
    """Schema for creating a new episode"""
    pass


class EpisodeUpdate(BaseModel):
    """Schema for updating an episode"""
    end_ts: Optional[datetime] = None
    label_user: Optional[str] = None
    context: Optional[Dict[str, Any]] = None


class Episode(EpisodeBase):
    """Schema for episode response"""
    id: UUID
    user_id: UUID

    model_config = ConfigDict(from_attributes=True)


class EpisodeList(BaseModel):
    """Schema for listing episodes"""
    episodes: list[Episode]
    total_count: int
    has_more: bool
