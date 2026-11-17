from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_babel import Babel
from flask_login import LoginManager
from flask_wtf import CSRFProtect # security that protects app from CSRF attacks
from flask_mail import Mail
from flask_migrate import Migrate
from dotenv import load_dotenv
from flask_admin import Admin
import os
import stripe

load_dotenv()

csrf = CSRFProtect()
db = SQLAlchemy()
babel = Babel()
login_manager = LoginManager()
mail = Mail()
admin = Admin(name='')

def create_app():
    app = Flask(__name__)

    CORS(app)  # Allows requests from http://localhost:3000

    csrf.init_app(app)

    login_manager.init_app(app)

    app.config.from_object(Config)

    mail.init_app(app)

    admin.init_app(app)

    db.init_app(app)
    
     
     
    return app


COURSES = [
    {
        "id": 1,
        "title": "Python & Flask Fundamentals",
        "category": "Backend",
        "level": "Beginner",
        "description": "Learn how to build REST APIs and web servers with Python.",
        "lessons": [
            {"id": 101, "title": "Setting up your environment", "content": "Install Python and create a virtual environment using venv."},
            {"id": 102, "title": "Creating your first route", "content": "Use @app.route('/api/hello') to return JSON responses."}
        ]
    },
    {
        "id": 2,
        "title": "Modern UI with React & Tailwind",
        "category": "Frontend",
        "level": "Intermediate",
        "description": "Build responsive, component-driven interfaces quickly.",
        "lessons": [
            {"id": 201, "title": "Utility-first styling", "content": "Combine classes like flex, p-6, and bg-blue-600 directly in JSX."},
            {"id": 202, "title": "Fetching API data", "content": "Use fetch() inside React components or Next.js Server Components."}
        ]
    }
]

COMPLETED_LESSONS = set()

@app.route("/api/courses", methods=["GET"])
def get_courses():
    return jsonify(COURSES)

@app.route("/api/courses/<int:course_id>", methods=["GET"])
def get_course(course_id):
    course = next((c for c in COURSES if c["id"] == course_id), None)
    if not course:
        return jsonify({"error": "Course not found"}), 404
    return jsonify({**course, "completed_lessons": list(COMPLETED_LESSONS)})
