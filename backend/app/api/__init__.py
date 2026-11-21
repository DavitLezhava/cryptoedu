from flask import Blueprint
from .courses.routes import course_bp
from .auth import auth_bp
from app.api.i18n import i18n_bp

api_bp = Blueprint("api", __name__)


api_bp.register_blueprint(course_bp, url_prefix='/courses')
api_bp.register_blueprint(auth_bp, url_prefix="/auth")
api_bp.register_blueprint(i18n_bp, url_prefix='/i18n')