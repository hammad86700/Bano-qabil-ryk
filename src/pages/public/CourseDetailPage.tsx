import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Calendar,
  CheckCircle,
  Laptop,
  GraduationCap,
  Users,
  Award,
  BookOpen,
  MapPin,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Course, Campus } from '../../types/database';

export const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [course, setCourse] = useState<Course | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [campus, setCampus] = useState<Campus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetail = async () => {
      if (!slug) return;
      try {
        const found = await dbService.getCourseBySlug(slug);
        setCourse(found);
        if (found) {
          const all = await dbService.getCourses(true);
          setRelatedCourses(all.filter((c) => c.id !== found.id).slice(0, 3));
          if (found.campus_id) {
            const camps = await dbService.getCampuses();
            setCampus(camps.find((cp) => cp.id === found.campus_id) || camps[0]);
          }
        }
      } finally {
        setLoading(false);
      }
    };
    loadDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-pulse space-y-4 max-w-lg mx-auto">
          <div className="h-8 bg-slate-200 rounded w-3/4 mx-auto" />
          <div className="h-4 bg-slate-200 rounded w-1/2 mx-auto" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <GraduationCap className="w-16 h-16 text-slate-300 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-800">Course Not Found</h2>
        <p className="text-sm text-slate-500">
          The requested IT course does not exist or has been archived.
        </p>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-24">
      {/* Course Header Banner */}
      <section className="bg-slate-900 text-white py-12 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                  {course.category_name || 'IT Course'}
                </span>
                <span className="text-xs bg-slate-800 text-slate-300 font-medium px-3 py-1 rounded-full border border-slate-700">
                  {course.level}
                </span>
                <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded-full">
                  100% Free Scholarship
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {course.name}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {course.short_description}
              </p>

              <div className="flex items-center gap-6 pt-2 flex-wrap text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span>Duration: <strong>{course.duration}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>Schedule: <strong>{course.weekly_hours}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Seats: <strong>{course.available_seats} Students</strong></span>
                </div>
              </div>
            </div>

            {/* Quick Action Card on Right */}
            <div className="lg:col-span-4">
              <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-700">
                  <span className="text-slate-400">Course Fee:</span>
                  <span className="text-emerald-400 font-bold text-sm">PKR 0 (Free Scholarship)</span>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Class Mode:</span>
                    <strong className="text-white">Physical Lab Sessions</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Campus:</span>
                    <strong className="text-white">{campus?.name || 'Main Campus RYK'}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Certification:</span>
                    <strong className="text-white">Verified with QR Code</strong>
                  </div>
                </div>

                <Link
                  to={`/apply?course=${course.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-lg shadow-emerald-700/20"
                >
                  Apply for This Course
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Syllabus & Modules */}
          <div className="lg:col-span-8 space-y-8">
            {/* Detailed Description */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-2xs">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">About the Course</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {course.detailed_description}
              </p>
            </div>

            {/* Modules Breakdown */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Course Modules & Curriculum ({course.modules?.length || course.total_modules} Modules)
                </h2>
                <span className="text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold px-2.5 py-1 rounded-md">
                  Practical Focus
                </span>
              </div>

              <div className="space-y-4">
                {course.modules && course.modules.length > 0 ? (
                  course.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded">
                          Module {mod.module_number} ({mod.duration_weeks} Weeks)
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{mod.title}</h3>
                      {mod.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{mod.description}</p>
                      )}
                      {mod.learning_outcomes && mod.learning_outcomes.length > 0 && (
                        <div className="pt-2">
                          <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                            Learning Outcomes:
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-600 dark:text-slate-300">
                            {mod.learning_outcomes.map((lo, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                                <span>{lo}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Detailed module outlines are shared upon batch orientation.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Requirements & Info */}
          <div className="lg:col-span-4 space-y-6">
            {/* Eligibility & Prerequisites */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Eligibility Criteria
              </h3>
              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">Required Qualification:</strong>
                  {course.required_qualification}
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">Prerequisites:</strong>
                  {course.prerequisites}
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">Required Equipment:</strong>
                  {course.required_equipment}
                </div>
              </div>
            </div>

            {/* Campus Allocation */}
            {campus && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-2xs">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Assigned Campus
                </h3>
                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <p className="font-bold text-slate-800 dark:text-slate-200">{campus.name}</p>
                  <p>{campus.address}</p>
                  <p className="text-slate-500 dark:text-slate-400 pt-1">In-charge: {campus.in_charge_name}</p>
                </div>
              </div>
            )}

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xs">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Related IT Courses</h3>
                <div className="space-y-3">
                  {relatedCourses.map((rc) => (
                    <Link
                      key={rc.id}
                      to={`/courses/${rc.slug}`}
                      className="block p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors"
                    >
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400">
                        {rc.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{rc.duration} • {rc.level}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
