# ai_marketing_automation/backend/app/tasks.py

from celery import Celery
import os
from dotenv import load_dotenv
load_dotenv()
CELERY_BROKER = os.getenv("CELERY_BROKER_URL", "redis://redis:6379/1")
CELERY_BACKEND = os.getenv("CELERY_RESULT_BACKEND", "redis://redis:6379/2")

celery_app = Celery("worker", broker=CELERY_BROKER, backend=CELERY_BACKEND)

from .db import engine
from .models import ScheduledPost, PostLog, ContentItem, SocialAccount
from sqlmodel import Session
from .poster_adapters import get_adapter_for

@celery_app.task(bind=True, name="dispatch_scheduled_post")
def dispatch_scheduled_post(self, scheduled_post_id: int):
    with Session(engine) as session:
        sp = session.get(ScheduledPost, scheduled_post_id)
        if not sp:
            return {"error": "not found"}

        sp.status = "processing"
        session.add(sp)
        session.commit()

        content = session.get(ContentItem, sp.content_id)
        account = session.get(SocialAccount, sp.social_account_id)

        adapter = get_adapter_for(account.provider if account else None)
        try:
            result = adapter.publish(content.file_path, sp.caption or "")
            sp.status = "posted"
            session.add(sp)
            session.commit()
            log = PostLog(scheduled_post_id=sp.id, status="posted", response=str(result))
            session.add(log)
            session.commit()
            return {"ok": True, "result": result}
        except Exception as e:
            sp.attempt_count += 1
            sp.status = "failed" if sp.attempt_count > 3 else "queued"
            sp.last_error = str(e)
            session.add(sp)
            session.commit()
            log = PostLog(scheduled_post_id=sp.id, status="failed", response=str(e))
            session.add(log)
            session.commit()
            # retry with backoff
            raise self.retry(exc=e, countdown=60)
