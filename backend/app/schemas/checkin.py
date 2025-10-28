from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID


class CheckInBase(BaseModel):
    ts: datetime
    mood: int = Field(..., ge=-2, le=2)
    tags: Optional[list[str]] = None
    note: Optional[str] = Field(None, max_length=500)


class CheckInCreate(CheckInBase):
    """Schema for creating a new check-in"""
    pass


class CheckIn(CheckInBase):
    """Schema for check-in response"""
    id: UUID
    user_id: UUID

    model_config = ConfigDict(from_attributes=True)


class CheckInList(BaseModel):
    """Schema for listing check-ins"""
    checkins: list[CheckIn]
    total_count: int
    has_more: bool
