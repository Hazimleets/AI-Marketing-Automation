# ai_marketing_automation/backend/api/accounts.py

from fastapi import APIRouter, Depends
from app.models import SocialAccount
from app.db import get_session
from sqlmodel import select

router = APIRouter(prefix="/api", tags=["accounts"])

@router.get("/accounts")
def get_accounts(session=Depends(get_session)):
    accounts = session.exec(select(SocialAccount)).all()
    return accounts

