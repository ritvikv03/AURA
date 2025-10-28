from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, ConfigDict
from uuid import UUID


class UserBase(BaseModel):
    email: EmailStr
    age_bracket: Optional[str] = None
    region: Optional[str] = None


class UserCreate(UserBase):
    """Schema for user registration"""
    password: str


class UserUpdate(BaseModel):
    """Schema for updating user info"""
    age_bracket: Optional[str] = None
    region: Optional[str] = None


class User(UserBase):
    """Schema for user response"""
    id: UUID
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserPreferences(BaseModel):
    """Schema for user preferences"""
    notifications: dict = {
        "checkin_reminders": True,
        "weekly_report": True,
        "intervention_suggestions": True,
    }
    quiet_hours: Optional[dict] = None
    low_stimulus_mode: bool = False


class Token(BaseModel):
    """Schema for authentication token"""
    access_token: str
    token_type: str = "bearer"
    refresh_token: Optional[str] = None


class TokenData(BaseModel):
    """Schema for token payload"""
    user_id: Optional[UUID] = None
