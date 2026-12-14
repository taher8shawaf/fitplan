"""Sending email through a Gmail account (SMTP), with Python's own smtplib: no extra library.

Setup (once): turn on 2-Step Verification in the Google account, make an "app password" at
https://myaccount.google.com/apppasswords, and set two environment variables in Vercel:
SMTP_USER (the Gmail address) and SMTP_PASSWORD (the 16-letter app password). The app password
only sends mail; it can't sign in to the Google account, and it can be revoked at any time.

Gmail allows about 500 emails a day from a personal account, plenty for password resets.
"""

import logging
import os
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formataddr
from html import escape

log = logging.getLogger("fitplan.mailer")

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "465"))  # SSL from the first byte


def smtp_user() -> str:
    return os.getenv("SMTP_USER", "").strip()


def email_configured() -> bool:
    return bool(smtp_user() and os.getenv("SMTP_PASSWORD"))


def send(to: str, subject: str, text: str, html: str) -> None:
    """Send one email. Raises on any failure (wrong app password, Gmail unreachable, ...)."""
    msg = EmailMessage()
    msg["From"] = formataddr(("FitPlan", smtp_user()))
    msg["To"] = to
    msg["Subject"] = subject
    msg.set_content(text)
    msg.add_alternative(html, subtype="html")
    with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=15, context=ssl.create_default_context()) as smtp:
        # the password is the app password only; spaces Google shows between its groups are ignored
        smtp.login(smtp_user(), os.getenv("SMTP_PASSWORD", "").replace(" ", ""))
        smtp.send_message(msg)


RESET_TEXT = {
    "ar": {
        "subject": "رمز تغيير كلمة السر: {code}",
        "hi": "مرحبا {name}،",
        "body": "حدا طلب تغيير كلمة السر لحسابك على FitPlan. هاد الرمز:",
        "valid": "الرمز صالح 15 دقيقة ولمرة وحدة.",
        "ignore": "إذا ما طلبت إنت هالشي، تجاهل هالإيميل: كلمة السر ما رح تتغير، "
        "وما حدا بيقدر يستعمل الرمز بدون إيميلك.",
    },
    "en": {
        "subject": "Your FitPlan password code: {code}",
        "hi": "Hi {name},",
        "body": "Someone asked to change the password of your FitPlan account. Here's the code:",
        "valid": "The code works once, for 15 minutes.",
        "ignore": "If it wasn't you, ignore this email: your password stays the same, "
        "and nobody can use the code without your inbox.",
    },
}


def send_reset_code(to: str, name: str, code: str, lang: str) -> None:
    t = RESET_TEXT.get(lang, RESET_TEXT["en"])
    rtl = lang == "ar"
    spaced = f"{code[:3]} {code[3:]}"  # 482 913: easier to read and type
    text = "\n\n".join([t["hi"].format(name=name), t["body"], spaced, t["valid"], t["ignore"]]) + "\n\nFitPlan"
    html = f"""<!doctype html><html lang="{lang}" dir="{"rtl" if rtl else "ltr"}"><body style="margin:0;padding:24px;
background:#eceeeb;font-family:Arial,Helvetica,sans-serif;color:#1d2327">
<div style="max-width:460px;margin:0 auto;background:#fff;border-radius:14px;padding:28px;
text-align:{"right" if rtl else "left"}">
<p style="margin:0 0 6px;font-size:20px;font-weight:bold">FitPlan</p>
<p style="margin:16px 0 8px;font-size:16px">{escape(t["hi"].format(name=name))}</p>
<p style="margin:0 0 18px;font-size:16px;line-height:1.6">{escape(t["body"])}</p>
<p dir="ltr" style="margin:0 0 18px;font-size:34px;font-weight:bold;letter-spacing:6px;text-align:center;
background:#e3edd2;color:#1d2327;border-radius:10px;padding:14px 0">{spaced}</p>
<p style="margin:0 0 10px;font-size:15px">{escape(t["valid"])}</p>
<p style="margin:0;font-size:13px;color:#5b6468;line-height:1.6">{escape(t["ignore"])}</p>
</div></body></html>"""
    send(to, t["subject"].format(code=code), text, html)
