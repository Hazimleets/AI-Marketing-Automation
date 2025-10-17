# 🤖 AI Marketing Automation — Social Scheduler

A full-stack AI-driven social media scheduler built with **FastAPI (Python)** for the backend and **Next.js (React + TypeScript)** for the frontend.  
It allows users to:
- Register / Login
- Upload content (images, captions)
- Connect mock social media accounts (LinkedIn, Facebook, Instagram)
- Schedule automated posts
- View logs of posting activities (simulated posting system)

---

## 🏗️ Project Structure

ai_marketing_automation/
│
├── backend/
│ └── app/
│ ├── main.py # FastAPI entry point
│ ├── db.py # Database connection & session
│ ├── models.py # SQLModel database models
│ ├── celery_app.py # Celery configuration (optional)
│ ├── poster_adapters.py # Mock social network posting adapters
│ ├── tasks.py # Background job logic
│ ├── services/
│ │ └── scheduler.py # Background scheduler loop
│ └── api/
│ ├── auth.py # User register/login + connect endpoints
│ ├── posts.py # Upload content
│ ├── schedule.py # Schedule posts
│ ├── accounts.py # List connected accounts
│ └── admin.py # Fetch post logs
│
└── frontend/
└── src/
└── app/
├── login/page.tsx
├── register/page.tsx
├── create/page.tsx
├── schedule/page.tsx
├── connect/page.tsx
├── admin/page.tsx
└── layout.tsx


---

## 🚀 Features

| Module | Description |
|--------|--------------|
| 🔐 **Auth** | Register & login users via REST APIs |
| 🖼️ **Upload** | Upload content (images, captions) |
| 📆 **Scheduler** | Schedule posts for future times |
| 🧠 **Mock Social Posting** | Simulates publishing via LinkedIn/Facebook/Instagram |
| 🧩 **Admin Logs** | View all post logs and statuses |
| 🌐 **Frontend (Next.js)** | Clean UI for managing uploads, schedules, and logs |
| 🗄️ **Database** | PostgreSQL (configurable in `.env`) |
