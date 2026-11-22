from flask import Blueprint
from .auth import auth_bp
from app.api.i18n import i18n_bp
from app.api.users import users_bp

api_bp = Blueprint("api", __name__)

api_bp.register_blueprint(auth_bp, url_prefix="/auth")
api_bp.register_blueprint(i18n_bp, url_prefix='/i18n')
api_bp.register_blueprint(users_bp, url_prefix='/me')
