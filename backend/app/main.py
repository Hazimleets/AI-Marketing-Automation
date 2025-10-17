# ai_marketing_automation/backend/app/main.py

# ai_marketing_automation/backend/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.db import init_db
from services.scheduler import start_scheduler
from api import auth, posts, admin, accounts, schedule

app = FastAPI(title="Social Scheduler - FastAPI")

# ✅ Enable CORS for frontend (Next.js)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()
    start_scheduler()

@app.get("/")
def read_root():
    return {"message": "Welcome to Social Scheduler API"}

# ✅ Include routers
app.include_router(auth.router)
app.include_router(posts.router)
app.include_router(admin.router)
app.include_router(accounts.router)
app.include_router(schedule.router)

# ✅ Serve uploaded files (for browser access)
UPLOAD_DIR = os.path.join(os.getcwd(), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")
