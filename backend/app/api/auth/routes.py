import secrets
from datetime import datetime, timezone, timedelta
from typing import cast
from flask import Blueprint, request, jsonify, current_app, redirect, session
from flask_login import login_user, logout_user, login_required, current_user
from flask_mail import Message
from itsdangerous import URLSafeTimedSerializer, SignatureExpired, BadSignature
from werkzeug.security import generate_password_hash, check_password_hash
from app import db, mail
from app.models.user_model import User
from app.forms.auth_form import SignupForm, LoginForm

auth_bp = Blueprint("auth", __name__)


def _get_serializer() -> URLSafeTimedSerializer:
    secret_key = current_app.config["SECRET_KEY"]
    salt = current_app.config.get("SECURITY_PASSWORD_SALT", "email-verify-salt")
    return URLSafeTimedSerializer(secret_key, salt=salt)


def send_verification_email(user: User) -> None:
    serializer = _get_serializer()
    token = serializer.dumps({"user_id": user.id, "email": user.email})

    base_url = request.host_url.rstrip("/")
    verify_url = f"{base_url}/api/auth/verify-email/{token}"

    sender = current_app.config.get("MAIL_DEFAULT_SENDER") or current_app.config.get("MAIL_USERNAME")
    msg = Message(
        subject="Verify your CryptoLearn email address",
        sender=sender,
        recipients=[user.email],
        body=(
            f"Hi {user.name},\n\n"
            f"Please verify your email address by clicking the link below:\n"
            f"{verify_url}\n\n"
            f"This link expires in 24 hours.\n"
        ),
    )
    mail.send(msg)


def send_two_factor_code(user: User) -> None:
    code = f"{secrets.randbelow(1_000_000):06d}"
    expires_at = (datetime.now(timezone.utc) + timedelta(minutes=10)).timestamp()

    session["pending_2fa"] = {
        "user_id": user.id,
        "code_hash": generate_password_hash(code),
        "expires_at": expires_at,
        "attempts": 0,
    }

    sender = current_app.config.get("MAIL_DEFAULT_SENDER") or current_app.config.get("MAIL_USERNAME")
    msg = Message(
        subject="Your CryptoLearn 2-step verification code",
        sender=sender,
        recipients=[user.email],
        body=(
            f"Hi {user.name},\n\n"
            f"Your 6-digit sign-in verification code is: {code}\n\n"
            f"This code expires in 10 minutes. If you did not try to sign in, please change your password.\n"
        ),
    )
    mail.send(msg)

def send_enable_two_factor_code(user: User) -> None:
    code = f"{secrets.randbelow(1_000_000):06d}"
    expires_at = (datetime.now(timezone.utc) + timedelta(minutes=10)).timestamp()

    session["pending_enable_2fa"] = {
        "user_id": user.id,
        "code_hash": generate_password_hash(code),
        "expires_at": expires_at,
        "attempts": 0,
    }

    sender = current_app.config.get("MAIL_DEFAULT_SENDER") or current_app.config.get("MAIL_USERNAME")
    msg = Message(
        subject="Confirm enabling 2-step verification on CryptoLearn",
        sender=sender,
        recipients=[user.email],
        body=(
            f"Hi {user.name},\n\n"
            f"Your 6-digit code to enable 2-step verification is: {code}\n\n"
            f"This code expires in 10 minutes. If you did not request this, you can safely ignore this email.\n"
        ),
    )
    mail.send(msg)

@auth_bp.route("/signup", methods=["POST"])
def signup():
    payload = request.get_json(silent=True) or {}
    form_data = dict(payload)
    if not form_data.get("number"):
        form_data["number"] = None

    form = SignupForm(data=form_data)
    if not form.validate():
        first_error = next(iter(form.errors.values()))[0]
        return jsonify({"error": first_error, "errors": form.errors}), 400

    email = (form.email.data or "").lower().strip()
    name = (form.name.data or "").strip()
    age = form.age.data
    number = (form.number.data or "").strip() or None
    password = form.password.data or ""

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "An account with this email already exists."}), 409

    if number and User.query.filter_by(number=number).first():
        return jsonify({"error": "This phone number is already registered."}), 409

    user = User(
        name=name,
        email=email,
        age=age,
        number=number,
        is_verified=False,
        two_factor_enabled=False,
    )
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    login_user(user)
    return jsonify({"message": "Account created successfully.", "user": user.to_dict()}), 201


@auth_bp.route("/verify-email/<token>", methods=["GET"])
def verify_email(token: str):
    frontend_url = current_app.config.get("FRONTEND_URL", "http://localhost:3000").rstrip("/")
    target_path = "/profile/settings" if current_user.is_authenticated else "/login"
    serializer = _get_serializer()

    try:
        data = serializer.loads(token, max_age=86400)
    except SignatureExpired:
        return redirect(f"{frontend_url}{target_path}?verified=expired")
    except BadSignature:
        return redirect(f"{frontend_url}{target_path}?verified=invalid")

    user = db.session.get(User, data.get("user_id"))
    if not user or user.email != data.get("email"):
        return redirect(f"{frontend_url}{target_path}?verified=invalid")

    if not user.is_verified:
        user.is_verified = True
        db.session.commit()

    return redirect(f"{frontend_url}{target_path}?verified=success")


@auth_bp.route("/resend-verification", methods=["POST"])
def resend_verification():
    payload = request.get_json(silent=True) or {}
    email = (payload.get("email") or "").lower().strip()

    if not email and current_user.is_authenticated:
        email = cast(User, current_user).email

    if not email:
        return jsonify({"error": "Email is required."}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"message": "If that account exists and is unverified, a new link has been sent."}), 200

    if user.is_verified:
        return jsonify({"message": "Email is already verified."}), 200

    try:
        send_verification_email(user)
    except Exception as exc:
        current_app.logger.exception("Failed to resend verification email: %s", exc)
        return jsonify({"error": "Could not send verification email."}), 500

    return jsonify({"message": "Verification email sent."}), 200


@auth_bp.route("/2fa/toggle", methods=["POST"])
@login_required
def toggle_two_factor():
    user = cast(User, current_user)
    payload = request.get_json(silent=True) or {}
    desired = payload.get("enabled")

    next_state = (not user.two_factor_enabled) if desired is None else bool(desired)

    if next_state:
        if not user.is_verified:
            return jsonify({
                "error": "Please verify your email address before enabling 2-step verification."
            }), 400

        if user.two_factor_enabled:
            return jsonify({
                "message": "Two-factor authentication is already enabled.",
                "user": user.to_dict(),
            }), 200

        try:
            send_enable_two_factor_code(user)
        except Exception as exc:
            current_app.logger.exception("Failed to send 2FA setup code: %s", exc)
            return jsonify({"error": "Could not send confirmation code."}), 500

        return jsonify({
            "requires_confirmation": True,
            "message": f"We sent a 6-digit confirmation code to {user.email}.",
        }), 200

    # Turning OFF 2FA: require email confirmation code
    session.pop("pending_enable_2fa", None)
    code = f"{secrets.randbelow(1_000_000):06d}"
    expires_at = (datetime.now(timezone.utc) + timedelta(minutes=10)).timestamp()

    session["pending_disable_2fa"] = {
        "user_id": user.id,
        "code_hash": generate_password_hash(code),
        "expires_at": expires_at,
        "attempts": 0,
    }

    sender = current_app.config.get("MAIL_DEFAULT_SENDER") or current_app.config.get("MAIL_USERNAME")
    msg = Message(
        subject="Confirm disabling 2-step verification on CryptoLearn",
        sender=sender,
        recipients=[user.email],
        body=(
            f"Hi {user.name},\n\n"
            f"Your 6-digit code to disable 2-step verification is: {code}\n\n"
            f"This code expires in 10 minutes. If you did not request this, keep 2-step verification enabled.\n"
        ),
    )
    try:
        mail.send(msg)
    except Exception as exc:
        current_app.logger.exception("Failed to send 2FA disable code: %s", exc)
        return jsonify({"error": "Could not send confirmation code."}), 500

    return jsonify({
        "requires_disable_confirmation": True,
        "message": f"We sent a 6-digit confirmation code to {user.email}.",
    }), 200

@auth_bp.route("/2fa/confirm-disable", methods=["POST"])
@login_required
def confirm_disable_two_factor():
    user = cast(User, current_user)
    pending = session.get("pending_disable_2fa")

    if not pending or pending.get("user_id") != user.id:
        return jsonify({"error": "No pending 2FA disable request found. Toggle 2FA again to get a code."}), 400

    payload = request.get_json(silent=True) or {}
    code = str(payload.get("code") or "").strip()

    if len(code) != 6 or not code.isdigit():
        return jsonify({"error": "Enter the 6-digit confirmation code sent to your email."}), 400

    now_ts = datetime.now(timezone.utc).timestamp()
    if now_ts > pending.get("expires_at", 0):
        session.pop("pending_disable_2fa", None)
        return jsonify({"error": "Confirmation code expired. Toggle 2FA again to request a new one."}), 400

    attempts = pending.get("attempts", 0) + 1
    if attempts > 5:
        session.pop("pending_disable_2fa", None)
        return jsonify({"error": "Too many invalid attempts. Toggle 2FA again to request a new code."}), 429

    if not check_password_hash(pending["code_hash"], code):
        pending["attempts"] = attempts
        session["pending_disable_2fa"] = pending
        return jsonify({"error": "Invalid confirmation code."}), 401

    session.pop("pending_disable_2fa", None)
    user.two_factor_enabled = False
    db.session.commit()

    return jsonify({
        "message": "Two-factor authentication disabled.",
        "user": user.to_dict(),
    }), 200


@auth_bp.route("/2fa/confirm-enable", methods=["POST"])
@login_required
def confirm_enable_two_factor():
    user = cast(User, current_user)
    pending = session.get("pending_enable_2fa")

    if not pending or pending.get("user_id") != user.id:
        return jsonify({"error": "No pending 2FA setup found. Toggle 2FA again to get a code."}), 400

    payload = request.get_json(silent=True) or {}
    code = str(payload.get("code") or "").strip()

    if len(code) != 6 or not code.isdigit():
        return jsonify({"error": "Enter the 6-digit confirmation code sent to your email."}), 400

    now_ts = datetime.now(timezone.utc).timestamp()
    if now_ts > pending.get("expires_at", 0):
        session.pop("pending_enable_2fa", None)
        return jsonify({"error": "Confirmation code expired. Toggle 2FA again to request a new one."}), 400

    attempts = pending.get("attempts", 0) + 1
    if attempts > 5:
        session.pop("pending_enable_2fa", None)
        return jsonify({"error": "Too many invalid attempts. Toggle 2FA again to request a new code."}), 429

    if not check_password_hash(pending["code_hash"], code):
        pending["attempts"] = attempts
        session["pending_enable_2fa"] = pending
        return jsonify({"error": "Invalid confirmation code."}), 401

    session.pop("pending_enable_2fa", None)
    user.two_factor_enabled = True
    db.session.commit()

    return jsonify({
        "message": "Two-factor authentication enabled.",
        "user": user.to_dict(),
    }), 200


@auth_bp.route("/login", methods=["POST"])
def login():
    payload = request.get_json(silent=True) or {}
    form = LoginForm(data=payload)

    if not form.validate():
        first_error = next(iter(form.errors.values()))[0]
        return jsonify({"error": first_error, "errors": form.errors}), 400

    email = (form.email.data or "").lower().strip()
    password = form.password.data or ""

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({"error": "Invalid email or password."}), 401

    if user.two_factor_enabled:
        try:
            send_two_factor_code(user)
        except Exception as exc:
            current_app.logger.exception("Failed to send 2FA code: %s", exc)
            return jsonify({"error": "Could not send 2-step verification code."}), 500

        return jsonify({
            "requires_2fa": True,
            "email": user.email,
            "message": "A 6-digit verification code has been sent to your email.",
        }), 200

    login_user(user)
    return jsonify({"message": "Logged in successfully.", "user": user.to_dict()}), 200


@auth_bp.route("/login/verify-2fa", methods=["POST"])
def verify_two_factor_login():
    pending = session.get("pending_2fa")
    if not pending:
        return jsonify({"error": "Your verification session expired. Please sign in again."}), 400

    payload = request.get_json(silent=True) or {}
    code = str(payload.get("code") or "").strip()

    if len(code) != 6 or not code.isdigit():
        return jsonify({"error": "Enter the 6-digit code sent to your email."}), 400

    now_ts = datetime.now(timezone.utc).timestamp()
    if now_ts > pending.get("expires_at", 0):
        session.pop("pending_2fa", None)
        return jsonify({"error": "Code expired. Please sign in again."}), 400

    attempts = pending.get("attempts", 0) + 1
    if attempts > 5:
        session.pop("pending_2fa", None)
        return jsonify({"error": "Too many invalid attempts. Please sign in again."}), 429

    if not check_password_hash(pending["code_hash"], code):
        pending["attempts"] = attempts
        session["pending_2fa"] = pending
        return jsonify({"error": "Invalid verification code."}), 401

    user = db.session.get(User, pending["user_id"])
    session.pop("pending_2fa", None)

    if not user:
        return jsonify({"error": "User not found."}), 404

    login_user(user)
    return jsonify({"message": "Logged in successfully.", "user": user.to_dict()}), 200


@auth_bp.route("/login/resend-2fa", methods=["POST"])
def resend_two_factor_login():
    pending = session.get("pending_2fa")
    if not pending:
        return jsonify({"error": "Your verification session expired. Please sign in again."}), 400

    user = db.session.get(User, pending["user_id"])
    if not user:
        session.pop("pending_2fa", None)
        return jsonify({"error": "User not found."}), 404

    try:
        send_two_factor_code(user)
    except Exception as exc:
        current_app.logger.exception("Failed to resend 2FA code: %s", exc)
        return jsonify({"error": "Could not resend verification code."}), 500

    return jsonify({"message": "A new 6-digit code has been sent to your email."}), 200


@auth_bp.route("/me", methods=["GET"])
@login_required
def me():
    user = cast(User, current_user)
    return jsonify({"user": user.to_dict()}), 200


@auth_bp.route("/logout", methods=["POST"])
@login_required
def logout():
    session.pop("pending_2fa", None)
    logout_user()
    return jsonify({"message": "Logged out."}), 200