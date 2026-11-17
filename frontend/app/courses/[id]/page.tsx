"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Lesson {
  id: number;
  title: string;
  content: string;
}

interface CourseDetail {
  id: number;
  title: string;
  lessons: Lesson[];
  completed_lessons: number[];
}

export default function CoursePage() {
  const { id } = useParams();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/courses/{id}`)
      .then((res) => res.json())
      .then((data: CourseDetail) => {
        setCourse(data);
        setCompleted(data.completed_lessons || []);
        if (data.lessons.length > 0) setActiveLesson(data.lessons[0]);
      });
  }, [id]);

  if (!course || !activeLesson) return <p className="p-8">Loading classroom...</p>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Lesson Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 p-6">
        <Link href="/" className="text-sm text-indigo-600 hover:underline block mb-4">
          &larr; Back to Courses
        </Link>
        <h2 className="font-bold text-lg mb-4">{course.title}</h2>
        <ul className="space-y-2">
          {course.lessons.map((lesson) => {
            const isDone = completed.includes(lesson.id);
            const isSelected = activeLesson.id === lesson.id;
            return (
              <li key={lesson.id}>
                <button
                  onClick={() => setActiveLesson(lesson)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex justify-between items-center ${
                    isSelected
                      ? "bg-indigo-50 text-indigo-700 font-semibold"
                      : "hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  <span>{lesson.title}</span>
                  {isDone && <span className="text-emerald-600 font-bold">&#10003;</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Main Lesson Content */}
      <section className="flex-1 p-8 max-w-3xl">
        <h1 className="text-2xl font-bold mb-4">{activeLesson.title}</h1>
        <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-700 leading-relaxed mb-6">
          {activeLesson.content}
        </div>
        <button
          disabled={completed.includes(activeLesson.id)}
          className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 transition"
        >
          {completed.includes(activeLesson.id) ? "Completed" : "Mark Lesson Complete"}
        </button>
      </section>
    </div>
  );
}
