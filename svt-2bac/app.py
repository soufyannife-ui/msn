# -*- coding: utf-8 -*-
"""
SVT 2BAC — Tableau blanc interactif
avec système de connexion utilisateur (Inscription + Connexion)

Développement local :
    python app.py
    → http://127.0.0.1:5000

Production (Railway / Linux) :
    gunicorn app:app --bind 0.0.0.0:$PORT
    Variables utiles : PORT, DATA_DIR (volume persistant), FLASK_DEBUG=0
"""

import json
import os
import hashlib
import secrets
from datetime import datetime
from functools import wraps

from flask import Flask, abort, jsonify, render_template, request, redirect, url_for, session

from content import GLOSSARY, LESSONS, QUIZZES

app = Flask(__name__)

# ── Session config ──────────────────────────────────────────────
# Stable entre les redémarrages (évite de déconnecter tout le monde)
app.secret_key = os.environ.get("SECRET_KEY", "svt2bac-dev-secret-key-12345")

# ── Users & password helpers ────────────────────────────────────
USERS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "users.json")


def _hash_password(pw: str) -> str:
    """PBKDF2-SHA256, 25000 tours, salt 16 octets — intégré à Python."""
    salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac(
        "sha256", pw.encode("utf-8"), salt.encode("utf-8"), 25000, dklen=32
    )
    return f"$pbkdf2-sha256$25000${salt}${dk.hex()}"


def _check_password(stored_hash: str, pw: str) -> bool:
    """Vérifier un mot de passe contre un hash PBKDF2."""
    try:
        parts = stored_hash.split("$")
        # parts: ["", "pbkdf2-sha256", "25000", "salt", "hash"]
        iterations = int(parts[2])
        salt = parts[3]
        expected_dk = parts[4]
        dk = hashlib.pbkdf2_hmac("sha256", pw.encode("utf-8"), salt.encode("utf-8"), iterations)
        return dk.hex() == expected_dk
    except Exception:
        return False


def _load_users():
    """Charger users.json {username: hashed_pw}"""
    if not os.path.exists(USERS_FILE):
        return {}
    try:
        with open(USERS_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
            # Si admin est resté avec le dummy hash, on le régénère proprement
            if data.get("admin") == "$pbkdf2-sha256$25000$abcd1234ef56$verysecurehashdummypasswordformigrationonly":
                data["admin"] = _hash_password("svt2bac")
                with open(USERS_FILE, "w", encoding="utf-8") as fw:
                    json.dump(data, fw, indent=2)
            return data
    except (json.JSONDecodeError, OSError):
        return {}


def _save_user(username, password):
    """Enregistrer un nouvel utilisateur."""
    users = _load_users()
    if username in users:
        return False
    users[username] = _hash_password(password)
    with open(USERS_FILE, "w", encoding="utf-8") as f:
        json.dump(users, f, indent=2)
    return True


# ── Data dir / progress ─────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.environ.get("DATA_DIR", os.path.join(BASE_DIR, "data"))
PROGRESS_FILE = os.path.join(DATA_DIR, "progress.json")
os.makedirs(DATA_DIR, exist_ok=True)


def load_progress():
    """Charger progression {username: {slug: {best, total, attempts, ...}}}"""
    if not os.path.exists(PROGRESS_FILE):
        return {}
    try:
        with open(PROGRESS_FILE, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except (json.JSONDecodeError, OSError):
        return {}


def save_progress(progress):
    os.makedirs(os.path.dirname(PROGRESS_FILE), exist_ok=True)
    with open(PROGRESS_FILE, "w", encoding="utf-8") as fh:
        json.dump(progress, fh, ensure_ascii=False, indent=2)


# ── Lessons map ─────────────────────────────────────────────────
BY_SLUG = {lesson["slug"]: lesson for lesson in LESSONS}


# ── Context Processor (navbar, etc.) ────────────────────────────
@app.context_processor
def inject_user():
    return {"user": session.get("user")}


# ── Pages ───────────────────────────────────────────────────────
@app.route("/")
def home():
    all_progress = load_progress()
    user = session.get("user")
    # On passe uniquement la progression de l'utilisateur actuel au template
    user_progress = all_progress.get(user, {}) if user else {}
    return render_template(
        "index.html",
        lessons=LESSONS,
        glossary=GLOSSARY,
        progress=user_progress,
        quiz_counts={slug: len(q) for slug, q in QUIZZES.items()},
    )


@app.route("/cours/<slug>")
def lesson(slug):
    lesson_data = BY_SLUG.get(slug)
    if lesson_data is None:
        abort(404)
    return render_template(
        lesson_data["template"], lesson=lesson_data, lessons=LESSONS
    )


@app.route("/login", methods=["GET", "POST"])
def login():
    if "user" in session:
        return redirect(url_for("home"))

    error = None
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        password = request.form.get("password", "")
        users = _load_users()
        if username in users and _check_password(users[username], password):
            session["user"] = username
            return redirect(url_for("home"))
        error = "Identifiants incorrects"

    next_url = request.args.get("next", url_for("home"))
    return render_template("login.html", next_url=next_url, error=error)


@app.route("/register", methods=["GET", "POST"])
def register():
    if "user" in session:
        return redirect(url_for("home"))

    error = None
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        password = request.form.get("password", "")
        confirm = request.form.get("confirm", "")

        if len(username) < 3:
            error = "Le pseudo doit faire au moins 3 caractères"
        elif len(password) < 4:
            error = "Le mot de passe doit faire au moins 4 caractères"
        elif password != confirm:
            error = "Les mots de passe ne correspondent pas"
        else:
            if _save_user(username, password):
                session["user"] = username
                return redirect(url_for("home"))
            error = "Ce pseudo est déjà utilisé"

    return render_template("register.html", error=error)


@app.route("/logout")
def logout():
    session.pop("user", None)
    return redirect(url_for("home"))


# ── API : quiz ──────────────────────────────────────────────────
@app.route("/api/quiz/<slug>")
def api_quiz(slug):
    if slug not in QUIZZES:
        abort(404)
    return jsonify(
        {
            "slug": slug,
            "title": BY_SLUG[slug]["title"],
            "questions": QUIZZES[slug],
        }
    )


# ── API : score (protégé, sauvegarde par utilisateur) ───────────
@app.route("/api/score", methods=["POST"])
def api_score():
    user = session.get("user")
    if not user:
        return jsonify({"ok": False, "error": "login required"}), 401

    payload = request.get_json(silent=True) or {}
    slug = payload.get("slug")

    try:
        score = int(payload.get("score", 0))
        total = int(payload.get("total", 0))
    except (TypeError, ValueError):
        return jsonify({"ok": False, "error": "données invalides"}), 400

    if slug not in QUIZZES or total <= 0 or not (0 <= score <= total):
        return jsonify({"ok": False, "error": "données invalides"}), 400

    all_progress = load_progress()
    if user not in all_progress:
        all_progress[user] = {}

    user_progress = all_progress[user]
    previous = user_progress.get(slug, {})
    best = max(score, previous.get("best", 0))
    now_str = datetime.now().strftime("%d/%m/%Y %H:%M")

    user_progress[slug] = {
        "best": best,
        "total": total,
        "attempts": previous.get("attempts", 0) + 1,
        "last_score": score,
        "last_date": now_str,
    }
    save_progress(all_progress)
    # On renvoie uniquement la progression de CET utilisateur pour le JS
    return jsonify({"ok": True, "progress": user_progress})


@app.route("/api/progress")
def api_progress():
    all_progress = load_progress()
    user = session.get("user")
    if user:
        return jsonify(all_progress.get(user, {}))
    return jsonify({})


@app.route("/healthz")
def healthz():
    return jsonify({"ok": True, "lessons": len(LESSONS)})


@app.route("/api/search")
def api_search():
    query = (request.args.get("q") or "").strip().lower()
    if len(query) < 2:
        return jsonify({"results": []})

    results = []
    for term, definition in GLOSSARY:
        if query in term.lower() or query in definition.lower():
            results.append({"type": "terme", "title": term, "text": definition})

    for lesson_data in LESSONS:
        for anchor, title in lesson_data["sections"]:
            if query in title.lower():
                results.append(
                    {
                        "type": "cours",
                        "title": title,
                        "text": lesson_data["title"],
                        "url": f"/cours/{lesson_data['slug']}#{anchor}",
                    }
                )

    return jsonify({"results": results[:12]})


@app.errorhandler(404)
def not_found(_error):
    return render_template("404.html", lessons=LESSONS), 404


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_DEBUG", "1") == "1"
    print("\n  SVT 2BAC - tableau blanc interactif")
    print(f"  Ouvrir : http://127.0.0.1:{port}\n")
    app.run(host="0.0.0.0", port=port, debug=debug)