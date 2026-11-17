"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Course {
  id: number;
  title: string;
  category: string;
  level: string;
  description: string;
}

export default function HomePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/courses") 
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => console.error("Failed to fetch courses:", err));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600">EduStack</h1>
          <span className="text-sm text-slate-500">Student Portal</span>
        </div>
      </header>

      {/* Hero & Course Grid */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-extrabold mb-2">Explore Courses</h2>
        <p className="text-slate-600 mb-8">
          Interactive lessons powered by Flask &amp; Next.js.
        </p>

        {loading ? (
          <p className="text-slate-500">Loading courses...</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
                    {course.category}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-slate-100 text-slate-600">
                    {course.level}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-slate-600 text-sm mb-6">{course.description}</p>
                <Link
                  href={`/courses/${course.id}`}
                  className="inline-block bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Start Learning
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
