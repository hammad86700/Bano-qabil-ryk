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
      badge: 'Convocation Ceremony',
      title: 'Grand Certificate Distribution & Convocation Ceremony',
      subtitle:
        'Hundreds of successful graduates from Rahim Yar Khan receiving accredited, QR-verified IT diplomas in a magnificent ceremony attended by community leaders.',
      location: 'Convention Auditorium, Rahim Yar Khan',
      date: 'Graduation Ceremony',
      tag: 'Certified Graduates',
      imageUrl: '/images/graduation-ceremony/grad-1.jpg',
      ctaText: 'Verify Certificates Online',
      ctaLink: '/verify-certificate',
    },
    {
      id: 'slide-2',
      badge: 'Modern IT Labs',
      title: 'State-of-the-Art Practical Coding Labs',
      subtitle:
        'Hands-on full stack web development, Python AI programming, and graphic design sessions equipped with modern PCs, dual monitors, and optical fiber connectivity.',
      location: 'Railway Road Main Campus & Trust Colony Center',
      date: 'Daily Physical Classes',
      tag: 'High-Tech Lab Gear',
      imageUrl: '/images/it-lab/lab-1.jpg',
      ctaText: 'Explore IT Labs & Courses',
      ctaLink: '/courses',
    },
    {
      id: 'slide-3',
      badge: 'Academic Excellence',
      title: 'Honors, Top Achievers & Distinction Awards',
      subtitle:
        'Honoring student projects, top cohort performers, and future tech leaders of Southern Punjab on the grand convocation stage.',
      location: 'Alkhidmat Convocation Arena, RYK',
      date: 'Merit Awards',
      tag: 'Top Achievers',
      imageUrl: '/images/graduation-ceremony/grad-3.jpg',
      ctaText: 'View Course Catalogue',
      ctaLink: '/courses',
    },
    {
      id: 'slide-4',
      badge: 'Interactive Learning',
      title: 'Real-Time Mentorship & Interactive Workstations',
      subtitle:
        'Industry-seasoned instructors providing 1-on-1 code reviews, bug fixes, and freelance proposal training directly inside our computer labs.',
      location: 'City Tech Center, Khanpur Road, RYK',
      date: 'Live Lab Sessions',
      tag: '1-on-1 Mentorship',
      imageUrl: '/images/it-lab/lab-2.jpg',
      ctaText: 'Meet Instructors',
      ctaLink: '/about',
    },
    {
      id: 'slide-5',
      badge: 'Graduation Glory',
      title: 'Ceremony Stage & Official Diploma Conferment',
      subtitle:
        'Graduates officially receiving their completion certifications after building production-grade client apps and passing practical project defense.',
      location: 'Grand Auditorium, Rahim Yar Khan',
      date: 'Annual Convocation',
      tag: 'Job-Ready Graduates',
      imageUrl: '/images/graduation-ceremony/grad-4.jpg',
      ctaText: 'Apply For Admission',
      ctaLink: '/apply',
    },
    {
      id: 'slide-6',
      badge: 'Practical IT Skills',
      title: 'Dedicated Workstations & Hands-on Lab Environment',
      subtitle:
        'Each student gets their dedicated computer terminal with modern development tools, Git version control, and cloud sandbox environments.',
      location: 'Trust Colony Campus, Rahim Yar Khan',
      date: 'Lab Operations',
      tag: 'Hands-On Tech',
      imageUrl: '/images/it-lab/lab-3.jpg',
      ctaText: 'Start Your Application',
      ctaLink: '/apply',
    },
    {
      id: 'slide-7',
      badge: 'Graduation Class',
      title: 'Graduating Class of Tech Leaders in Official Robes',
      subtitle:
        'Hundreds of ambitious youth proudly donning graduation robes, ready to capture remote global jobs and start software development agencies.',
      location: 'Convention Grounds, Rahim Yar Khan',
      date: 'Convocation Day',
      tag: 'Digital Leaders',
      imageUrl: '/images/graduation-ceremony/grad-6.jpg',
      ctaText: 'Explore IT Programs',
      ctaLink: '/courses',
    },
    {
      id: 'slide-8',
      badge: 'Alkhidmat Movement',
      title: 'Empowering Southern Punjab with 100% Free IT Education',
      subtitle:
        'Grand gathering of academic patrons, community elders, and graduates celebrating zero student debt and merit-based technology enablement.',
      location: 'Grand Auditorium, Rahim Yar Khan',
      date: 'Alkhidmat Convocation Drive',
      tag: '100% Free Education',
      imageUrl: '/images/graduation-ceremony/grad-7.jpg',
      ctaText: 'Apply for Scholarship',
      ctaLink: '/apply',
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
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl bg-slate-950 text-white group transition-colors">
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
