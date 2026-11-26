import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Users,
  BookOpen,
  Building,
  Award,
  Clock,
  MapPin,
  Calendar,
  ChevronRight,
  ShieldCheck,
  Laptop,
  HeartHandshake,
  TrendingUp,
  ThumbsUp,
  ExternalLink,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Course, CourseCategory, Announcement, FAQ, Campus } from '../../types/database';
import { BanoQabilLogo } from '../../components/common/BanoQabilLogo';
import { CampusActivitiesSlider } from '../../components/home/CampusActivitiesSlider';
import { CampusGallery } from '../../components/home/CampusGallery';
import { HeroBackgroundSlider } from '../../components/home/HeroBackgroundSlider';

export const HomePage: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<CourseCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [cList, catList, annList, faqList, campList] = await Promise.all([
          dbService.getCourses(true),
          dbService.getCategories(),
          dbService.getAnnouncements(true),
          dbService.getFAQs(),
          dbService.getCampuses(),
        ]);
        setCourses(cList);
        setCategories(catList);
        setAnnouncements(annList.slice(0, 3));
        setFaqs(faqList.slice(0, 5));
        setCampuses(campList);
      } catch (err) {
        console.error('Failed to load homepage data', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const filteredCourses =
    selectedCategory === 'all'
      ? courses
      : courses.filter((c) => c.category_id === selectedCategory);

  return (
    <div className="space-y-20 pb-16">
      {/* 1. HERO SECTION WITH GRADUATION CEREMONY BACKGROUND SLIDESHOW */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-28 md:pt-24 md:pb-36 min-h-[90vh] flex flex-col justify-center">
        {/* Animated Graduation Ceremony Background Slideshow */}
        <HeroBackgroundSlider />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <BanoQabilLogo size="sm" light={true} showSubtitle={false} />
                <span className="hidden sm:inline-block text-slate-600">|</span>
                <a
                  href="https://www.facebook.com/BanoQabilRYK/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold hover:bg-blue-500/25 transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5 text-blue-400" />
                  Official Page: @BanoQabilRYK
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
                <span>Bano Qabil Rahim Yar Khan • Batch 1 Admissions Open</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Rahim Yar Khan</span> Through Digital Skills
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transforming the ambitious youth of District Rahim Yar Khan into industry-ready full-stack developers, AI engineers, creative graphic designers, and remote freelancing leaders through 100% free, merit-based IT education.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  to="/apply"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-base font-semibold rounded-xl shadow-lg shadow-emerald-600/30 transition-all transform hover:-translate-y-0.5"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/courses"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-base font-semibold rounded-xl border border-slate-700 transition-colors"
                >
                  Explore IT Courses
                </Link>

                <Link
                  to="/track"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  Track Application Status →
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-800 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Free Scholarships</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Physical Lab Classes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dedicated Female Slots</span>
                </div>
              </div>
            </div>

            {/* Hero Right Card / Visual */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 border border-slate-700/80 rounded-2xl p-6 shadow-2xl">
                {/* Header Tag */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Admissions Desk RYK</h4>
                      <p className="text-[11px] text-emerald-400">Youth Intake Cycle 2026</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 rounded-full">
                    Open Now
                  </span>
                </div>

                {/* Admission Highlights List */}
                <div className="py-4 space-y-3.5 text-xs text-slate-300">
                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <Calendar className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <strong className="text-white block">Application Deadline:</strong>
                      <span>December 31, 2026 • Rolling Selection</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <Award className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <strong className="text-white block">Selection Criteria:</strong>
                      <span>Aptitude Test + Short Interview (100% Merit)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <strong className="text-white block">Test Locations:</strong>
                      <span>Main Campus (Railway Rd) & City Tech (Khanpur Rd)</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/apply"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-md"
                >
                  Fill Online Admission Form
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL INSTITUTE STATISTICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 transition-colors">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            <div className="pt-4 lg:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mb-2">
                <BookOpen className="w-6 h-6" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">6+</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">Industry IT Programs</p>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 mb-2">
                <Building className="w-6 h-6" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{campuses.length || 3}</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">Campuses in District RYK</p>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 mb-2">
                <Users className="w-6 h-6" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">100%</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">Free Merit Scholarships</p>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mb-2">
                <Laptop className="w-6 h-6" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">300+</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">Available Lab Seats</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 CAMPUS ACTIVITIES SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CampusActivitiesSlider />
      </section>

      {/* 3. WHY CHOOSE BANO QABIL RAHIM YAR KHAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
            Our Commitment
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Why Choose Bano Qabil Rahim Yar Khan?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            We are dedicated to unlocking modern digital careers for the youth of Rahim Yar Khan through rigorous, practical, and community-backed education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">100% Free Merit Education</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              No admission fees, tuition charges, or hidden costs. Scholarships are awarded strictly on aptitude and commitment to learn.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-400 flex items-center justify-center font-bold">
              <Laptop className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">High-Tech Campus Labs</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Equipped with high-performance workstations, optical fiber internet, and continuous power backup located right in Rahim Yar Khan.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Separate Female Batches</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Providing secure, dignified, and comfortable learning environments with flexible afternoon slots and dedicated female mentors.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-400 flex items-center justify-center font-bold">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Freelancing & Client Acquisition</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Specialized coaching on Upwork, Fiverr, portfolio presentations, proposal writing, and international dollar earning.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Verified Certificates with QR</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Graduates receive verifiable digital credentials with QR validation that international and local employers can authenticate online.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-400 flex items-center justify-center font-bold">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Accessible Campuses Across RYK</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Campuses situated at Railway Road, Khanpur Road, and Sadiqabad ensure ease of daily commute for students across the district.
            </p>
          </div>
        </div>
      </section>

      {/* 4. DYNAMIC IT COURSES CATALOGUE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
              Catalogue
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2">
              Available IT Courses
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              Select an IT track to view modules, schedules, and eligibility criteria.
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
          >
            View Complete Catalogue →
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            All Courses ({courses.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-lg hover:border-emerald-500/50 transition-all group"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={course.image_url}
                  alt={course.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                  {course.category_name || 'IT Course'}
                </div>
                <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                  100% Free
                </div>
              </div>

              {/* Course Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {course.duration}
                    </span>
                    <span>•</span>
                    <span>{course.level}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {course.name}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {course.short_description}
                  </p>
                </div>

                {/* Footer Info */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    Seats: <strong className="text-slate-800 dark:text-slate-200">{course.available_seats}</strong>
                  </span>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="px-3 py-1.5 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 font-medium text-xs rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      Details
                    </Link>
                    <Link
                      to="/apply"
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-2xs transition-colors"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4.5 CAMPUS LIFE & ACTIVITIES GALLERY */}
      <CampusGallery />

      {/* 5. VISUAL ADMISSION PROCESS PREVIEW */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
              Admission Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Simple Step-by-Step Path to Enrollment
            </h2>
            <p className="text-slate-400 text-sm">
              Follow our clear, transparent merit timeline from online application to batch commencement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 space-y-2 relative">
              <span className="text-2xl font-black text-emerald-400">01</span>
              <h4 className="text-sm font-bold text-white">Online Application</h4>
              <p className="text-xs text-slate-400">
                Submit basic bio-data, academic info, CNIC, and select preferred courses online.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 space-y-2 relative">
              <span className="text-2xl font-black text-emerald-400">02</span>
              <h4 className="text-sm font-bold text-white">Document Review</h4>
              <p className="text-xs text-slate-400">
                Admissions desk verifies applicant eligibility and issues entrance test slips.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 space-y-2 relative">
              <span className="text-2xl font-black text-emerald-400">03</span>
              <h4 className="text-sm font-bold text-white">Entrance Aptitude Test</h4>
              <p className="text-xs text-slate-400">
                Basic computer knowledge, logic, and English comprehension assessment.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 space-y-2 relative">
              <span className="text-2xl font-black text-emerald-400">04</span>
              <h4 className="text-sm font-bold text-white">Interview & Merit List</h4>
              <p className="text-xs text-slate-400">
                Merit list published on the portal with batch and timing allocations.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 space-y-2 relative">
              <span className="text-2xl font-black text-emerald-400">05</span>
              <h4 className="text-sm font-bold text-white">Orientation & Classes</h4>
              <p className="text-xs text-slate-400">
                Commence physical lab sessions with expert instructors and mentor support.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/admission-process"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              View Detailed 10-Step Admission Journey & Guidelines →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. LATEST ANNOUNCEMENTS & MERIT NOTICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
              Updates
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2">
              Latest Announcements & Schedules
            </h2>
          </div>
          <Link
            to="/announcements"
            className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
          >
            All Announcements →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 rounded-full">
                    {ann.category}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500">
                    {new Date(ann.published_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {ann.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                  {ann.content}
                </p>
              </div>

              <Link
                to="/announcements"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 pt-2 border-t border-slate-100 dark:border-slate-800"
              >
                Read Announcement <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS PREVIEW */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
            Help & Guidance
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            Quick answers about courses, entry tests, and campus life in Rahim Yar Khan.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 transition-colors"
            >
              <summary className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200 cursor-pointer text-sm sm:text-base list-none">
                <span>{faq.question}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-4 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/faqs"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
          >
            Explore All Categorized FAQs →
          </Link>
        </div>
      </section>

      {/* 7.5 OFFICIAL FACEBOOK COMMUNITY HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-blue-900 via-indigo-950 to-slate-900 border border-blue-500/30 p-8 sm:p-12 text-white shadow-2xl">
          {/* Subtle decorative circles */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-semibold">
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Official Social Media Channel • @BanoQabilRYK</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Join 25,000+ Students & Parents on Our Official Facebook Page
              </h2>

              <p className="text-blue-100 text-sm sm:text-base max-w-2xl leading-relaxed">
                Stay updated daily with real entry test photos, classroom highlights, instructor announcements, merit list releases, and student success stories across District Rahim Yar Khan.
              </p>

              {/* Quick stats pills */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-blue-200">
                <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Live Event Coverage
                </span>
                <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                  📸 Daily Activity Albums
                </span>
                <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                  📢 Official Circulars
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-4">
              <a
                href="https://www.facebook.com/BanoQabilRYK/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-2xl shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Visit Facebook Page
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>

              <p className="text-xs text-blue-300 text-center">
                facebook.com/BanoQabilRYK
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CAMPUSES CONTACT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 to-teal-800 rounded-2xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to Build Your Tech Career in Rahim Yar Khan?
            </h2>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Admissions are filling fast for Batch 1. Apply online right now or contact our student admissions counseling desk.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-emerald-900 font-bold text-sm rounded-xl hover:bg-emerald-50 transition-colors shadow-md"
            >
              Apply Online Today
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-900/60 hover:bg-emerald-900 text-white font-medium text-sm rounded-xl border border-emerald-700/60 transition-colors"
            >
              Contact Campuses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
