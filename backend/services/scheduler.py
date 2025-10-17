# ai_marketing_automation/backend/services/scheduler.py

# ai_marketing_automation/backend/app/services/scheduler.py

import time
import threading
import webbrowser
import os
from datetime import datetime
from sqlmodel import select
from app.db import get_session
from app.models import ScheduledPost, PostLog, ContentItem

def process_scheduled_posts():
    """
    Checks every 30 seconds for any scheduled posts that are due.
    Marks them as posted, logs the result, and opens the image in the browser
    through FastAPI's /uploads/ route.
    """
    while True:
        with next(get_session()) as session:
            posts = session.exec(
                select(ScheduledPost).where(ScheduledPost.status == "queued")
            ).all()
            now = datetime.utcnow()

            for post in posts:
                if post.scheduled_time <= now:
                    post.status = "posted"
                    session.add(post)
                    session.commit()

                    # 🔹 Get related content info
                    content = session.get(ContentItem, post.content_id)
                    file_path = content.file_path if content else "unknown"

                    # 🔹 Log post activity
                    log = PostLog(
                        scheduled_post_id=post.id,
                        status="posted",
                        response=f'{{"status": "posted", "file": "{file_path}"}}',
                    )
                    session.add(log)
                    session.commit()

                    # 🔹 Open uploaded file in browser via HTTP (not file://)
                    if content and os.path.exists(file_path):
                        filename = os.path.basename(file_path)
                        url = f"http://localhost:8000/uploads/{filename}"
                        webbrowser.open_new_tab(url)
                        print(f"🌐 Opened image in browser: {url}")
                    else:
                        print(f"⚠️ File not found or missing content for post {post.id}")

                    print(f"✅ Posted: {post.caption} ({file_path})")

        time.sleep(30)

def start_scheduler():
    """Start background thread to check and process scheduled posts."""
    thread = threading.Thread(target=process_scheduled_posts, daemon=True)
    thread.start()
