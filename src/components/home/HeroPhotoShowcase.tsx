import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  X,
  Award,
  Laptop,
  GraduationCap,
  Sparkles,
  MapPin,
  Calendar,
  CheckCircle2,
} from 'lucide-react';

export interface ShowcasePhoto {
  id: string;
  src: string;
  type: 'ceremony' | 'lab';
  badge: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  highlights: string[];
}

export const SHOWCASE_PHOTOS: ShowcasePhoto[] = [
  {
    id: 'master-campus-banner',
    src: '/images/banners/bano-qabil-ryk-master-banner.jpg',
    type: 'ceremony',
    badge: '🏛️ Official Campus Composite',
    title: 'Bano Qabil Rahim Yar Khan — Campus & Lab Composite',
    subtitle: 'Female & male IT computer coding labs, grand convocation gathering, and modern campus facilities.',
    location: 'District Rahim Yar Khan',
    date: 'Official Master Brand',
    highlights: ['Female Coding Lab', 'Male IT Labs', 'Grand Convocation', 'Campus Entrance'],
  },
  {
    id: 'campaign-youth-banner',
    src: '/images/banners/bano-qabil-youth-banner.jpg',
    type: 'ceremony',
    badge: '🌟 Free IT Education for Youth',
    title: 'Free IT Education & Digital Employment Drive',
    subtitle: 'Extending support to empower the youth of District Rahim Yar Khan through modern digital skills and free scholarships.',
    location: 'District Rahim Yar Khan',
    date: 'Official Campaign',
    highlights: ['100% Free Education', 'Digital Employment', 'Youth Empowerment'],
  },
  {
    id: 'ceremony-1',
    src: '/images/graduation-ceremony/grad-1.jpg',
    type: 'ceremony',
    badge: '🎓 Grand Convocation Ceremony',
    title: 'Certified IT Graduates Convocation 2026',
    subtitle: 'Hundreds of passionate youth receiving accredited, QR-verified IT diplomas in Rahim Yar Khan.',
    location: 'Main Auditorium, Rahim Yar Khan',
    date: 'Recent Convocation',
    highlights: ['100% Free Scholarships', 'Accredited Diplomas', 'District-Wide Event'],
  },
  {
    id: 'lab-1',
    src: '/images/it-lab/lab-1.jpg',
    type: 'lab',
    badge: '💻 Modern IT Computer Lab',
    title: 'Hands-on Web & AI Coding Workstations',
    subtitle: 'Students working on production-ready React, Node.js, and Python projects with optical fiber connectivity.',
    location: 'Railway Road Main Campus, RYK',
    date: 'Daily Physical Classes',
    highlights: ['Dedicated PC Terminals', 'Fiber Internet', 'Live Code Reviews'],
  },
  {
    id: 'ceremony-3',
    src: '/images/graduation-ceremony/grad-3.jpg',
    type: 'ceremony',
    badge: '🏆 Academic Honors & Distinctions',
    title: 'Merit Shields & Top Achiever Recognitions',
    subtitle: 'Distinguished students honored on stage for outstanding capstone projects and freelancing milestones.',
    location: 'Alkhidmat Convocation Arena, RYK',
    date: 'Merit Awards',
    highlights: ['Distinction Shields', 'Capstone Winners', 'Top Freelancers'],
  },
  {
    id: 'lab-2',
    src: '/images/it-lab/lab-2.jpg',
    type: 'lab',
    badge: '💻 Advanced Coding Lab',
    title: 'Interactive Learning & Industry Simulation',
    subtitle: 'Software house environment where students collaborate on team repositories and agile sprints.',
    location: 'City Tech Center, Khanpur Road, RYK',
    date: 'Daily Practical Labs',
    highlights: ['Dual Displays', 'Git Workflows', 'Sprint Planning'],
  },
  {
    id: 'ceremony-4',
    src: '/images/graduation-ceremony/grad-4.jpg',
    type: 'ceremony',
    badge: '🎓 Diploma Conferment',
    title: 'Official Graduation Diploma Conferment',
    subtitle: 'Graduates officially receiving their verifiable credentials ready for local and international tech careers.',
    location: 'Auditorium Hall, Rahim Yar Khan',
    date: 'Annual Convocation',
    highlights: ['QR Verifiable', 'Job-Ready Candidates', 'Industry Recognized'],
  },
  {
    id: 'lab-3',
    src: '/images/it-lab/lab-3.jpg',
    type: 'lab',
    badge: '💻 1-on-1 Mentorship Lab',
    title: 'Direct Senior Instructor Guidance',
    subtitle: 'Expert faculty assisting students through debugging, portfolio reviews, and client proposal writing.',
    location: 'Trust Colony Campus, RYK',
    date: 'Live Lab Mentorship',
    highlights: ['1-on-1 Guidance', 'Bug Solving', 'Freelance Proposals'],
  },
  {
    id: 'ceremony-6',
    src: '/images/graduation-ceremony/grad-6.jpg',
    type: 'ceremony',
    badge: '🎓 Class of Digital Leaders',
    title: 'Graduation Class in Official Robes',
    subtitle: 'Next-generation developers, UI/UX designers, and digital marketers representing Southern Punjab.',
    location: 'Convocation Arena, RYK',
    date: 'Class Celebration',
    highlights: ['Robes & Caps', 'Future Leaders', 'Southern Punjab Pride'],
  },
  {
    id: 'ceremony-2',
    src: '/images/graduation-ceremony/grad-2.jpg',
    type: 'ceremony',
    badge: '🎖️ Dignitaries & Academic Patrons',
    title: 'Alkhidmat Leadership & Keynote Dignitaries',
    subtitle: 'Distinguished scholars and community leaders inspiring the youth to lead the national digital economy.',
    location: 'Main Auditorium, Rahim Yar Khan',
    date: 'Keynote Addresses',
    highlights: ['Keynote Addresses', 'Tech Industry Leaders', 'Youth Inspiration'],
  },
  {
    id: 'ceremony-5',
    src: '/images/graduation-ceremony/grad-5.jpg',
    type: 'ceremony',
    badge: '👨‍👩‍👧 Family Pride & Celebration',
    title: 'Parents Witnessing Student Triumphs',
    subtitle: 'Families celebrating their sons and daughters stepping into high-paying, remote freelancing careers.',
    location: 'Convocation Hall, Rahim Yar Khan',
    date: 'Family Gathering',
    highlights: ['Community Support', 'Proud Parents', 'Dignified Education'],
  },
  {
    id: 'ceremony-7',
    src: '/images/graduation-ceremony/grad-7.jpg',
    type: 'ceremony',
    badge: '🌟 Alkhidmat Foundation Movement',
    title: 'Alkhidmat IT Education Drive in RYK',
    subtitle: 'Transforming Southern Punjab by providing free, world-standard technology education to over 15,000 youth.',
    location: 'District Rahim Yar Khan',
    date: 'Institutional Drive',
    highlights: ['15,000+ Enrolled', '3 District Campuses', 'Zero Student Debt'],
  },
];

export const HeroPhotoShowcase: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ceremony' | 'lab'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightboxPhoto, setLightboxPhoto] = useState<ShowcasePhoto | null>(null);

  // Filtered photos
  const filteredPhotos = SHOWCASE_PHOTOS.filter((photo) => {
    if (filter === 'all') return true;
    return photo.type === filter;
  });

  // Keep index within bounds when filter changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [filter]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  // Autoplay interval
  useEffect(() => {
    if (!isPlaying || filteredPhotos.length <= 1) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide, filteredPhotos.length]);

  // Touch swipe support for mobile
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      prevSlide();
    }
  };

  const currentPhoto = filteredPhotos[currentIndex] || SHOWCASE_PHOTOS[0];

  return (
    <>
      <div className="relative w-full max-w-xl mx-auto group">
        {/* Glowing backdrop halo */}
        <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500/30 via-teal-500/20 to-blue-500/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none" />

        {/* Main Showcase Container */}
        <div className="relative bg-slate-900/90 backdrop-blur-xl border border-white/15 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-all">
          
          {/* Top Filter Bar */}
          <div className="p-3 sm:p-4 border-b border-white/10 bg-slate-950/60 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Live Campus Life
              </span>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                  filter === 'all'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All ({SHOWCASE_PHOTOS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('ceremony')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all flex items-center gap-1 ${
                  filter === 'ceremony'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <GraduationCap className="w-3 h-3" />
                Convocation (7)
              </button>
              <button
                type="button"
                onClick={() => setFilter('lab')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all flex items-center gap-1 ${
                  filter === 'lab'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Laptop className="w-3 h-3" />
                IT Labs (3)
              </button>
            </div>
          </div>

          {/* Main Photo Display Area */}
          <div
            className="relative h-[280px] sm:h-[350px] md:h-[380px] w-full overflow-hidden bg-slate-950 cursor-pointer select-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={() => setLightboxPhoto(currentPhoto)}
          >
            {/* Photos crossfade */}
            {filteredPhotos.map((photo, idx) => {
              const isActive = idx === currentIndex;
              return (
                <div
                  key={photo.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                  {/* Subtle edge vignette (keeps center 100% bright and clear) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40 pointer-events-none" />
                </div>
              );
            })}

            {/* Top Badge Overlay */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white bg-slate-950/80 backdrop-blur-md border border-white/20 shadow-lg">
                {currentPhoto.type === 'ceremony' ? (
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <Laptop className="w-3.5 h-3.5 text-emerald-400" />
                )}
                {currentPhoto.badge}
              </span>
            </div>

            {/* Top Right Zoom Icon */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxPhoto(currentPhoto);
              }}
              title="Click to view photo in full clarity"
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-emerald-600 transition-colors shadow-lg"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-20 space-y-1.5 text-left bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
              <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-semibold">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  {currentPhoto.location}
                </span>
                <span>•</span>
                <span className="text-slate-300 font-normal">{currentPhoto.date}</span>
              </div>

              <h3 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-tight leading-snug">
                {currentPhoto.title}
              </h3>

              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {currentPhoto.subtitle}
              </p>

              {/* Quick Tags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {currentPhoto.highlights.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 text-[10px] font-medium bg-white/10 backdrop-blur-xs text-slate-200 px-2 py-0.5 rounded-md border border-white/10"
                  >
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Prev & Next Floating Buttons */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              aria-label="Previous slide"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-emerald-600 border border-white/20 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              aria-label="Next slide"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-emerald-600 border border-white/20 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Bar: Indicators & Controls */}
          <div className="p-3 bg-slate-950/90 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
            {/* Auto-Slide Progress Dots */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-[200px] sm:max-w-xs scrollbar-none">
              {filteredPhotos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-7 bg-emerald-400 shadow-xs shadow-emerald-400/50'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Slide Counter & Play/Pause */}
            <div className="flex items-center gap-2.5 shrink-0 ml-auto text-slate-300">
              <span className="text-[11px] font-mono text-slate-400 font-semibold">
                {String(currentIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                title={isPlaying ? 'Pause sliding' : 'Start sliding'}
                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Floating Verified Trust Pill */}
        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 px-2">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Real photos from Rahim Yar Khan campuses</span>
          </span>
          <button
            type="button"
            onClick={() => setLightboxPhoto(currentPhoto)}
            className="text-emerald-400 hover:text-emerald-300 font-semibold hover:underline"
          >
            Click photo to zoom HD &rarr;
          </button>
        </div>
      </div>

      {/* Lightbox Fullscreen HD Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* High Definition Image */}
            <div className="w-full overflow-hidden rounded-2xl border border-white/20 shadow-2xl bg-black">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            {/* Modal Caption */}
            <div className="mt-3 text-center text-white space-y-1 max-w-2xl px-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-0.5 rounded-full border border-emerald-800">
                {lightboxPhoto.badge}
              </span>
              <h4 className="text-base sm:text-lg font-bold">{lightboxPhoto.title}</h4>
              <p className="text-xs sm:text-sm text-slate-300">{lightboxPhoto.subtitle}</p>
              <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 pt-1">
                <MapPin className="w-3 h-3 text-emerald-400" />
                {lightboxPhoto.location} • {lightboxPhoto.date}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
