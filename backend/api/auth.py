# ai_marketing_automation/backend/api/auth.py

from fastapi import APIRouter, HTTPException, Depends
from app.models import User, SocialAccount
from app.db import get_session
from sqlmodel import select
from datetime import datetime

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register")
def register(user: User, session=Depends(get_session)):
    existing = session.exec(select(User).where(User.email == user.email)).first()
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    session.add(user)
    session.commit()
    return {"message": "User created successfully"}

@router.post("/login")
def login(form: dict, session=Depends(get_session)):
    user = session.exec(select(User).where(User.email == form["email"])).first()
    if not user or user.password != form["password"]:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"access_token": "dummy-token", "user": user.email}

# ✅ Mocked "Connect Social Account" logic — called from frontend Connect page
@router.get("/connect/{provider}")
def connect_provider(provider: str, session=Depends(get_session)):
    # Simulate creating a connected account (no real OAuth yet)
    fake_account = SocialAccount(
        provider=provider.lower(),
        account_id=f"{provider[:3]}_{int(datetime.utcnow().timestamp())}",
        display_name=f"My {provider.capitalize()} Account"
    )
    session.add(fake_account)
    session.commit()
    return {
        "message": f"✅ {provider.capitalize()} connected successfully!",
        "account_id": fake_account.id,
        "display_name": fake_account.display_name,
    }
