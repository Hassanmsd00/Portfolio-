"""
Portfolio backend (FastAPI).

Receives contact-form messages forwarded by the Next.js route (/api/contact),
validates them again, rate-limits per IP, stores them in messages.jsonl, and
optionally emails them to you over SMTP.

Run:  uvicorn main:app --reload --port 8000
"""
from __future__ import annotations

import json
import os
import smtplib
import time
from collections import defaultdict, deque
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

try:  # optional: lets you keep settings in backend/.env
    from dotenv import load_dotenv

    load_dotenv(Path(__file__).with_name(".env"))
except ImportError:
    pass

API_KEY = os.getenv("API_KEY", "")  # must match PYTHON_API_KEY in the Next.js app
ALLOWED_ORIGINS = [o for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",") if o]
STORE = Path(os.getenv("MESSAGES_FILE", Path(__file__).with_name("messages.jsonl")))

# Optional email delivery. Leave SMTP_HOST empty to only store messages on disk.
SMTP_HOST = os.getenv("SMTP_HOST", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASS = os.getenv("SMTP_PASS", "")
MAIL_TO = os.getenv("MAIL_TO", "hassanmehsud956@gmail.com")

RATE_LIMIT = 5          # messages ...
RATE_WINDOW = 10 * 60   # ... per 10 minutes, per IP
_hits: dict[str, deque[float]] = defaultdict(deque)

app = FastAPI(title="Hassan Abid portfolio API", docs_url="/docs")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type", "X-API-Key"],
)


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    subject: str = Field(min_length=1, max_length=150)
    message: str = Field(min_length=10, max_length=4000)


def _rate_limited(ip: str) -> bool:
    now = time.monotonic()
    q = _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


def _send_email(msg: ContactIn) -> None:
    mail = EmailMessage()
    mail["Subject"] = f"[Portfolio] {msg.subject}"
    mail["From"] = SMTP_USER or MAIL_TO
    mail["To"] = MAIL_TO
    mail["Reply-To"] = msg.email
    mail.set_content(f"From: {msg.name} <{msg.email}>\n\n{msg.message}")
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=10) as server:
        server.starttls()
        if SMTP_USER:
            server.login(SMTP_USER, SMTP_PASS)
        server.send_message(mail)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/contact", status_code=201)
def contact(
    body: ContactIn,
    request: Request,
    background: BackgroundTasks,
    x_api_key: str = Header(default=""),
) -> dict[str, bool]:
    if API_KEY and x_api_key != API_KEY:
        raise HTTPException(status_code=401, detail="Invalid API key")

    ip = request.client.host if request.client else "unknown"
    if _rate_limited(ip):
        raise HTTPException(status_code=429, detail="Too many messages. Try again later.")

    record = {
        "received_at": datetime.now(timezone.utc).isoformat(),
        "ip": ip,
        **body.model_dump(),
    }
    with STORE.open("a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")

    if SMTP_HOST:
        background.add_task(_send_email, body)
    return {"ok": True}
