from typing import cast
from flask import Blueprint, jsonify
from flask_login import login_required, current_user
from app.models.user_model import User

users_bp = Blueprint("users", __name__)


@users_bp.route("/", methods=["GET"])
@login_required
def get_profile():
    user = cast(User, current_user)
    return jsonify({"user": user.to_dict()}), 200