import base64
import hashlib
import re
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from sqlmodel import Session

from app.database import engine, init_db
from app.routers import (
    auth,
    coach,
    meal_planner,
    meals,
    notifications,
    profile,
    progress,
    social,
    streaks,
    tracking,
    workouts,
)
from app.seed import seed_foods

STATIC_DIR = Path(__file__).parent / "static"
# The public landing page (landing/index.html), built with the Taste skill. Logged-out visitors land on it.
LANDING_DIR = Path(__file__).parent.parent / "landing"


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    with Session(engine) as session:
        seed_foods(session)
    yield


app = FastAPI(
    title="FitPlan API",
    description="Gym workout scheduling and meal tracking / تنظيم التمارين والأكل",
    version="1.0.0",
    lifespan=lifespan,
)


def inline_script_hashes(*pages: Path) -> list[str]:
    """CSP hashes of the small inline <script> blocks in our own pages (the theme switch, for example).

    Only these exact scripts may run inline; anything else, such as a script someone managed to slip
    into a food name, is blocked by the browser.
    """
    hashes = set()
    for page in pages:
        for body in re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", page.read_text("utf-8"), re.S):
            digest = base64.b64encode(hashlib.sha256(body.encode()).digest()).decode()
            hashes.add(f"'sha256-{digest}'")
    return sorted(hashes)


CSP = "; ".join(
    [
        "default-src 'self'",
        "script-src 'self' " + " ".join(inline_script_hashes(STATIC_DIR / "index.html", *LANDING_DIR.glob("*.html"))),
        # Inline style attributes are used for sizes and colours; styles can't run code.
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: blob:",
        "connect-src 'self'",
        "manifest-src 'self'",
        "worker-src 'self'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "frame-ancestors 'none'",
    ]
)

SECURITY_HEADERS = {
    "Content-Security-Policy": CSP,
    "X-Content-Type-Options": "nosniff",  # a file is only ever read as the type it says it is
    "X-Frame-Options": "DENY",  # no page can show FitPlan in a frame and trick clicks (clickjacking)
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Strict-Transport-Security": "max-age=63072000; includeSubDomains",  # https only, for two years
}


@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    for name, value in SECURITY_HEADERS.items():
        if name == "Content-Security-Policy" and request.url.path in ("/docs", "/redoc"):
            continue  # the API docs page loads its own scripts from a CDN
        response.headers.setdefault(name, value)
    if request.url.path.startswith("/api/"):
        response.headers.setdefault("Cache-Control", "no-store")  # personal data never sits in a shared cache
    return response


app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(workouts.router)
app.include_router(meals.router)
app.include_router(social.router)
app.include_router(tracking.router)
app.include_router(progress.router)
app.include_router(meal_planner.router)
app.include_router(coach.router)
app.include_router(streaks.router)
app.include_router(notifications.router)


@app.get("/health", tags=["meta"])
def health():
    return {"status": "ok"}


app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
app.mount("/welcome", StaticFiles(directory=LANDING_DIR, html=True), name="welcome")


def _versioned_index() -> str:
    """index.html with ?v=<content hash> on the CSS and JS links.

    Browsers (phones especially) can keep old copies of these files; a new hash on every
    change makes them fetch the new version, so everyone sees an update right away.
    """
    html = (STATIC_DIR / "index.html").read_text(encoding="utf-8")
    for name in ("styles.css", "app.js"):
        digest = hashlib.sha256((STATIC_DIR / name).read_bytes()).hexdigest()[:10]
        html = html.replace(f"/static/{name}", f"/static/{name}?v={digest}")
    return html


INDEX_HTML = _versioned_index()


@app.get("/", include_in_schema=False)
def index():
    # no-cache: the page itself is always re-checked, so it always points at the newest files
    return HTMLResponse(INDEX_HTML, headers={"Cache-Control": "no-cache"})
