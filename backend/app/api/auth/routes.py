from typing import cast
from flask import Blueprint, request, jsonify
from flask_login import login_user, logout_user, login_required, current_user
from app import db
from app.models.user_model import User
from app.forms.auth_form import SignupForm, LoginForm

auth_bp = Blueprint("auth", __name__)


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
    )
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Account created successfully.", "user": user.to_dict()}), 201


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

    login_user(user)
    return jsonify({"message": "Logged in successfully.", "user": user.to_dict()}), 200


@auth_bp.route("/me", methods=["GET"])
@login_required
def me():
    user = cast(User, current_user)
    return jsonify({"user": user.to_dict()}), 200


@auth_bp.route("/logout", methods=["POST"])
@login_required
def logout():
    logout_user()
    return jsonify({"message": "Logged out."}), 200