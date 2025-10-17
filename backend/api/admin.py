# ai_marketing_automation/backend/api/admin.py

from fastapi import APIRouter, Depends
from app.models import PostLog
from app.db import get_session
from sqlmodel import select

router = APIRouter(prefix="/api/admin", tags=["admin"])

@router.get("/logs")
def get_logs(session=Depends(get_session)):
    logs = session.exec(select(PostLog)).all()
    return logs
