"use client";

import React from "react";
import { Clock, BookOpen, ArrowRight } from "lucide-react";

interface Course {
  id: string;
  number: string;
  badge: string;
  level: string;
  duration: string;
  title: string;
  description: string;
  lessons: number;
  gradientClass: string;
  iconType: "bitcoin" | "hexagon";
}

const COURSES: Course[] = [
  {
    id: "intro-crypto",
    number: "01",
    badge: "FREE COURSE",
    level: "Beginner",
    duration: "2h 15m",
    title: "Introduction to Cryptocurrency",
    description:
      "Understand digital currencies, how they work, and why they matter.",
    lessons: 12,
    gradientClass: "from-[#6B5CE7] via-[#7C5DFA] to-[#9B51E0]",
    iconType: "bitcoin",
  },
  {
    id: "blockchain-fundamentals",
    number: "02",
    badge: "FREE COURSE",
    level: "Beginner",
    duration: "3h 10m",
    title: "Blockchain Fundamentals",
    description:
      "Learn the technology powering a new generation of the internet.",
    lessons: 16,
    gradientClass: "from-[#0A8F82] via-[#13A096] to-[#1DB8AE]",
    iconType: "hexagon",
  },
];

function CourseArtwork({ type }: { type: Course["iconType"] }) {
  if (type === "bitcoin") {
    return (
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center shadow-inner">
        <span className="text-4xl sm:text-5xl font-bold text-white select-none">
          ₿
        </span>
      </div>
    );
  }

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-20 h-20 sm:w-24 sm:h-24 text-white/90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 12L83 31V69L50 88L17 69V31L50 12Z"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function FeaturedCourses() {
  return (
    <section
      id="courses"
      className="bg-[#F8FAFC] text-slate-900 py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <p className="text-xs font-bold tracking-widest uppercase text-[#635BFF] mb-2">
          START YOUR JOURNEY
        </p>

        {/* Section Header + Link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Featured courses
            </h2>
            <p className="mt-2 text-base text-slate-500">
              Begin with clear, expert-led lessons built for every level.
            </p>
          </div>

          <a
            href="#all-courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#4F46E5] transition-colors shrink-0"
          >
            <span>View all courses</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {COURSES.map((course) => (
            <article
              key={course.id}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              {/* Top Gradient Banner */}
              <div
                className={`relative h-64 sm:h-72 bg-gradient-to-br ${course.gradientClass} p-5 flex items-center justify-center`}
              >
                {/* Free Course Pill */}
                <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-white text-slate-800 text-[11px] font-bold tracking-wider uppercase shadow-xs">
                  {course.badge}
                </span>

                {/* Center Emblem */}
                <CourseArtwork type={course.iconType} />

                {/* Bottom-Right Course Number */}
                <span className="absolute bottom-4 right-5 text-sm font-semibold text-white/85 tabular-nums">
                  {course.number}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {/* Level + Duration */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-[#635BFF] text-xs font-semibold">
                      {course.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#635BFF] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-500 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    {course.lessons} lessons
                  </span>

                  <a
                    href={`#course-${course.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#635BFF] hover:text-[#4F46E5] transition-colors"
                  >
                    <span>Start learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}