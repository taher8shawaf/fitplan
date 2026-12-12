"""The public landing page at /welcome/ and how logged-out visitors reach it."""

import re
from pathlib import Path

LANDING = Path(__file__).parent.parent / "landing"


def test_landing_page_is_served(client):
    res = client.get("/welcome/")
    assert res.status_code == 200
    assert "Gym and food planner for lifters" in res.text
    assert 'href="/?signup"' in res.text  # the main action opens sign-up in the app
    assert 'href="/?login"' in res.text


def test_landing_page_files_are_served(client):
    for path in (
        "/welcome/assets/system.js",
        "/welcome/fonts/gabarito-latin-wght-normal.woff2",
        "/welcome/favicon.svg",
    ):
        assert client.get(path).status_code == 200, path


def test_every_local_file_the_landing_page_links_exists():
    html = (LANDING / "index.html").read_text(encoding="utf-8")
    refs = re.findall(r'(?:src|href)="([^"#?]+)"', html) + re.findall(r'url\("([^"]+)"\)', html)
    local = [r for r in refs if not r.startswith(("http", "/", "mailto:"))]
    assert local, "expected local files"
    missing = [r for r in local if not (LANDING / r).exists()]
    assert missing == []


def test_logged_out_visitors_are_sent_to_the_landing_page(client):
    html = client.get("/").text
    # the redirect runs before paint, only without a saved token, and never on the sign-in or sign-up links
    assert 'location.replace("/welcome/")' in html
    assert "login|signup" in html


def test_signup_link_opens_the_register_form():
    js = (Path(__file__).parent.parent / "app" / "static" / "app.js").read_text(encoding="utf-8")
    assert 'has("signup") ? "register" : "login"' in js
