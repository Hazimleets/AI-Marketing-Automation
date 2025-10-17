# ai_marketing_automation/backend/api/schedule.py

# ai_marketing_automation/backend/api/schedule.py

from fastapi import APIRouter, Form, Depends, HTTPException
from sqlmodel import Session
from typing import Optional
from datetime import datetime
from app.db import get_session
from app.models import ScheduledPost

router = APIRouter(prefix="/api", tags=["schedule"])


def parse_iso_datetime(value: str) -> datetime:
    """
    Try to parse an ISO-8601 datetime string. Uses fromisoformat() first,
    then a couple of tolerant strptime fallbacks.
    Raises ValueError if parsing fails.
    """
    # First try strict ISO parser
    try:
        return datetime.fromisoformat(value)
    except Exception:
        pass

    # Try common fallback patterns (no timezone, with space)
    fallbacks = [
        "%Y-%m-%dT%H:%M:%S",        # 2025-10-15T11:00:00
        "%Y-%m-%d %H:%M:%S",        # 2025-10-15 11:00:00
        "%Y-%m-%dT%H:%M",           # 2025-10-15T11:00
        "%Y-%m-%d %H:%M",           # 2025-10-15 11:00
    ]
    for fmt in fallbacks:
        try:
            return datetime.strptime(value, fmt)
        except Exception:
            continue

    # last resort - raise
    raise ValueError(f"Could not parse datetime: {value}")


@router.post("/schedule")
def schedule_post(
    content_id: int = Form(...),
    social_account_id: int = Form(...),
    caption: Optional[str] = Form(""),
    scheduled_time: str = Form(...),
    session: Session = Depends(get_session),
):
    # Basic validation
    if content_id is None:
        raise HTTPException(status_code=422, detail="content_id is required and must be an integer")
    if social_account_id is None:
        raise HTTPException(status_code=422, detail="social_account_id is required and must be an integer")
    if not scheduled_time:
        raise HTTPException(status_code=422, detail="scheduled_time is required and must be a valid ISO datetime string")

    # Parse datetime
    try:
        scheduled_dt = parse_iso_datetime(scheduled_time)
    except ValueError as exc:
        raise HTTPException(
            status_code=422,
            detail=(
                f"Invalid scheduled_time format: {scheduled_time}. "
                "Use ISO 8601 e.g. '2025-10-15T11:00:00+00:00' or '2025-10-15T11:00:00'."
            ),
        )

    # Create scheduled post
    post = ScheduledPost(
        content_id=content_id,
        social_account_id=social_account_id,
        caption=caption,
        scheduled_time=scheduled_dt,
    )

    session.add(post)
    session.commit()
    session.refresh(post)

    return {"message": "Post scheduled successfully", "post_id": post.id}

