from flask import jsonify
from .   import course_bp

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

@course_bp.route("/", methods=["GET"])
def get_courses():
    return jsonify(COURSES)

@course_bp.route("/<int:course_id>", methods=["GET"])
def get_course(course_id):
    course = next((c for c in COURSES if c["id"] == course_id), None)
    if not course:
        return jsonify({"error": "Course not found"}), 404
    return jsonify({**course, "completed_lessons": list(COMPLETED_LESSONS)})
