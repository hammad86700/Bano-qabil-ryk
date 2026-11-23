import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
  Pause,
  Play,
  Users,
} from 'lucide-react';

interface ActivitySlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  tag: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
}

export const CampusActivitiesSlider: React.FC = () => {
  const slides: ActivitySlide[] = [
    {
      id: 'slide-1',
      badge: 'Mega Entrance Drive',
      title: 'Grand Aptitude Test Drive at Rahim Yar Khan',
      subtitle:
        'Thousands of passionate boys and girls from Rahim Yar Khan, Sadiqabad, Khanpur, and Liaquatpur appearing for the 100% Free IT Scholarship screening.',
      location: 'Central Test Arena, Rahim Yar Khan',
      date: 'Recent Academic Cohort',
      tag: '5,000+ Candidates',
      imageUrl:
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85',
      ctaText: 'View Admission Process',
      ctaLink: '/admission-process',
    },
    {
      id: 'slide-2',
      badge: 'Modern Infrastructure',
      title: 'State-of-the-Art Practical Coding Labs',
      subtitle:
        'Hands-on full stack web development, Python programming, and graphic design sessions equipped with dedicated workstations and optical fiber connectivity.',
      location: 'Railway Road Main Campus & Trust Colony Center',
      date: 'Daily Physical Classes',
      tag: '300+ Workstations',
      imageUrl:
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1600&q=85',
      ctaText: 'Explore IT Labs & Courses',
      ctaLink: '/courses',
    },
    {
      id: 'slide-3',
      badge: 'Women In Tech',
      title: 'Dedicated Female Learning Batches & Mentors',
      subtitle:
        'Fostering a comfortable, safe, and dignified environment with specialized afternoon timings and top-tier female IT faculty.',
      location: 'City Tech Center, Khanpur Road, RYK',
      date: 'Exclusive Cohort',
      tag: 'Dedicated Safe Space',
      imageUrl:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=85',
      ctaText: 'Apply for Female Cohort',
      ctaLink: '/apply',
    },
    {
      id: 'slide-4',
      badge: 'Freelance Mastery',
      title: 'International Freelancing & Upwork Workshops',
      subtitle:
        'Practical coaching by top-rated freelancers and tech agency owners teaching students how to pitch global clients and earn in dollars.',
      location: 'Alkhidmat Digital Center, Rahim Yar Khan',
      date: 'Weekly Mentorship',
      tag: 'Remote Earning Focus',
      imageUrl:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=85',
      ctaText: 'Freelancing Syllabus',
      ctaLink: '/courses/digital-marketing-seo-freelancing',
    },
    {
      id: 'slide-5',
      badge: 'Convocation & Honor',
      title: 'Certificate Distribution Ceremony & Job Fairs',
      subtitle:
        'Celebrating our graduates who completed their intensive practical projects and received verified Bano Qabil QR-coded certificates.',
      location: 'Convention Auditorium, Rahim Yar Khan',
      date: 'Graduation Ceremony',
      tag: 'Industry Verified',
      imageUrl:
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=85',
      ctaText: 'Verify Certificates Online',
      ctaLink: '/verify-certificate',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 shadow-2xl bg-slate-950 text-white group">
      {/* Slide Image Background with Smooth Crossfade */}
      <div className="relative h-[480px] sm:h-[540px] lg:h-[580px] w-full overflow-hidden">
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105'
            } transform transition-transform duration-1000`}
          >
            <img
              src={s.imageUrl}
              alt={s.title}
              className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.1]"
            />
          </div>
        ))}

        {/* Ambient Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/40 to-transparent" />

        {/* Content Box Overlaid on Slide */}
        <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-10 lg:p-14 max-w-4xl">
          {/* Top Info Tag */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              {currentSlide.badge}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200 backdrop-blur-md border border-white/10">
              {currentSlide.tag}
            </span>
          </div>

          {/* Center Main Slide Titles */}
          <div className="space-y-4 my-auto">
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md">
              {currentSlide.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl drop-shadow-sm font-normal">
              {currentSlide.subtitle}
            </p>

            <div className="flex items-center gap-5 pt-1 text-xs text-slate-300 flex-wrap">
              <span className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg backdrop-blur-xs border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {currentSlide.location}
              </span>
              <span className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg backdrop-blur-xs border border-white/10">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                {currentSlide.date}
              </span>
            </div>

            <div className="pt-3">
              <Link
                to={currentSlide.ctaLink}
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-emerald-700/30 transition-all transform hover:-translate-y-0.5"
              >
                {currentSlide.ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            {/* Indicators */}
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-8 bg-emerald-400 shadow-sm'
                      : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows & Pause Button */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                title={isAutoPlaying ? 'Pause Auto-slide' : 'Play Auto-slide'}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
                aria-label="Toggle auto play"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={handlePrev}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white backdrop-blur-md transition-colors shadow-md"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
