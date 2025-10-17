# ai_marketing_automation/backend/app/models.py

from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel, Field

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str
    email: str
    password: str  # ⚠️ Plaintext for demo/testing only

class SocialAccount(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    provider: str
    account_id: str
    display_name: Optional[str] = None
    access_token: Optional[str] = None
    refresh_token: Optional[str] = None
    expires_at: Optional[datetime] = None

class ContentItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: Optional[str] = None
    file_path: str
    source: Optional[str] = "upload"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    caption_template: Optional[str] = None

class ScheduledPost(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    content_id: int
    social_account_id: int
    caption: Optional[str] = None
    scheduled_time: datetime
    status: str = Field(default="queued")
    attempt_count: int = Field(default=0)
    last_error: Optional[str] = None

class PostLog(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    scheduled_post_id: int
    status: str
    response: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)
