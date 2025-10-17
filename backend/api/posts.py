# ai_marketing_automation/backend/api/posts.py

from fastapi import APIRouter, File, UploadFile, Form, Depends
from app.models import ContentItem
from app.db import get_session
from datetime import datetime
import os

router = APIRouter(prefix="/api", tags=["posts"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/content")
def upload_content(
    title: str = Form(...),
    file: UploadFile = File(...),
    session=Depends(get_session)
):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as f:
        f.write(file.file.read())

    content = ContentItem(title=title, file_path=file_path, created_at=datetime.utcnow())
    session.add(content)
    session.commit()
    return {"content_id": content.id, "file": file_path}
