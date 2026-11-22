from flask import Flask, request, session, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager
from flask_wtf import CSRFProtect
from flask_migrate import Migrate
from flask_babel import Babel
from flask_mail import Mail
from dotenv import load_dotenv

from app.config.config import Config

load_dotenv()

migrate = Migrate()
csrf = CSRFProtect()
db = SQLAlchemy()
login_manager = LoginManager()
babel = Babel()
mail = Mail()


def get_locale() -> str:
    supported = {"en", "ka"}

    lang = (request.args.get("lang") or "").lower()
    if lang in supported:
        session["lang"] = lang
        return lang

    header_lang = (request.headers.get("X-Lang") or "").lower()
    if header_lang in supported:
        return header_lang

    session_lang = (session.get("lang") or "").lower()
    if session_lang in supported:
        return session_lang

    return request.accept_languages.best_match(["en", "ka"]) or "en"


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

    csrf.init_app(app)
    login_manager.init_app(app)

    @login_manager.unauthorized_handler
    def unauthorized():
        return jsonify({"error": "Authentication required."}), 401

    mail.init_app(app)

    db.init_app(app)
    migrate.init_app(app, db)
    babel.init_app(app, locale_selector=get_locale)

    from app.models.user_model import User

    @login_manager.user_loader
    def load_user(user_id):
        return User.query.get(int(user_id))

    from .api import api_bp
    from .api.auth import auth_bp
    csrf.exempt(api_bp)
    csrf.exempt(auth_bp)
    app.register_blueprint(api_bp, url_prefix="/api")

    return app