import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Award,
  Laptop,
  Maximize2,
  X,
  MapPin,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface ReelPhoto {
  id: string;
  src: string;
  category: 'ceremony' | 'lab';
  categoryLabel: string;
  title: string;
  description: string;
  location: string;
}

const REEL_PHOTOS: ReelPhoto[] = [
  {
    id: 'master-campus-banner',
    src: '/images/banners/bano-qabil-ryk-master-banner.jpg',
    category: 'ceremony',
    categoryLabel: '🏛️ Official Campus Composite',
    title: 'Bano Qabil Rahim Yar Khan — Master Campus & Lab Showcase',
    description: 'Female & male IT coding labs, grand convocation audience, and campus entrance in Rahim Yar Khan.',
    location: 'District Rahim Yar Khan',
  },
  {
    id: 'grad-1',
    src: '/images/graduation-ceremony/grad-1.jpg',
    category: 'ceremony',
    categoryLabel: '🎓 Convocation Ceremony',
    title: 'Grand Convocation Ceremony 2026',
    description: 'Hundreds of proud graduates in official gowns receiving accredited IT diplomas in Rahim Yar Khan.',
    location: 'Main Auditorium, Rahim Yar Khan',
  },
  {
    id: 'lab-1',
    src: '/images/it-lab/lab-1.jpg',
    category: 'lab',
    categoryLabel: '💻 Hands-on Coding Lab',
    title: 'Advanced Computer Lab — Web & AI Session',
    description: 'Students working with optical fiber internet and modern dual-monitor workstations.',
    location: 'Railway Road Main Campus, RYK',
  },
  {
    id: 'grad-3',
    src: '/images/graduation-ceremony/grad-3.jpg',
    category: 'ceremony',
    categoryLabel: '🏆 Merit Honors & Awards',
    title: 'Distinction Awards & Top Achievers',
    description: 'Recognizing outstanding capstone projects and top freelance earners of Southern Punjab.',
    location: 'Alkhidmat Convocation Arena, RYK',
  },
  {
    id: 'lab-2',
    src: '/images/it-lab/lab-2.jpg',
    category: 'lab',
    categoryLabel: '💻 Practical Workstations',
    title: 'Modern Coding Workstations & Lab Setup',
    description: 'Students actively coding real-world client applications with modern developer toolkits.',
    location: 'City Tech Center, Khanpur Road, RYK',
  },
  {
    id: 'grad-4',
    src: '/images/graduation-ceremony/grad-4.jpg',
    category: 'ceremony',
    categoryLabel: '🎓 Diploma Conferment',
    title: 'Official IT Diploma Conferment Stage',
    description: 'Graduates proudly receiving QR-verifiable credentials for global job placement.',
    location: 'Auditorium Arena, Rahim Yar Khan',
  },
  {
    id: 'lab-3',
    src: '/images/it-lab/lab-3.jpg',
    category: 'lab',
    categoryLabel: '💻 1-on-1 Mentorship',
    title: 'Dedicated Workstations & Code Reviews',
    description: 'Mentors working directly alongside students, resolving programming bugs and coaching.',
    location: 'Trust Colony Campus, Rahim Yar Khan',
  },
  {
    id: 'grad-6',
    src: '/images/graduation-ceremony/grad-6.jpg',
    category: 'ceremony',
    categoryLabel: '🎓 Digital Leaders Class',
    title: 'Graduation Class in Official Robes',
    description: 'Next-generation tech professionals and freelancers trained through 100% free scholarships.',
    location: 'Convention Grounds, Rahim Yar Khan',
  },
  {
    id: 'grad-2',
    src: '/images/graduation-ceremony/grad-2.jpg',
    category: 'ceremony',
    categoryLabel: '🎖️ Dignitaries & Patrons',
    title: 'Leadership & Keynote Patrons on Stage',
    description: 'Alkhidmat leadership and senior academics guiding student pathways into digital exports.',
    location: 'Main Auditorium, Rahim Yar Khan',
  },
  {
    id: 'grad-5',
    src: '/images/graduation-ceremony/grad-5.jpg',
    category: 'ceremony',
    categoryLabel: '👨‍👩‍👧 Community Pride',
    title: 'Parents & Community Pride Celebration',
    description: 'Families witnessing their sons and daughters step into thriving digital technology careers.',
    location: 'Convocation Arena, Rahim Yar Khan',
  },
  {
    id: 'grad-7',
    src: '/images/graduation-ceremony/grad-7.jpg',
    category: 'ceremony',
    categoryLabel: '🌟 Youth Empowerment Drive',
    title: 'District Convocation Drive — Rahim Yar Khan',
    description: 'Empowering over 15,000 students across District Rahim Yar Khan with free digital education.',
    location: 'District Rahim Yar Khan',
  },
];

export const CampusLifeReel: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ceremony' | 'lab'>('all');
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<ReelPhoto | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);

  const filteredPhotos = REEL_PHOTOS.filter((photo) => {
    if (filter === 'all') return true;
    return photo.category === filter;
  });

  // Smooth automatic continuous sliding
  useEffect(() => {
    if (!isAutoScrolling) return;

    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    const step = () => {
      if (!isHovered.current && scrollContainer) {
        scrollContainer.scrollLeft += 1;
        // Infinite wrap-around
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth - 5) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isAutoScrolling, filteredPhotos.length]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 360;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <section className="py-12 bg-slate-900/50 dark:bg-slate-950/80 border-y border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden transition-colors">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                Live Photographic Evidence
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Convocation Ceremonies & Modern IT Labs
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Witness authentic moments of student learning, lab workstations, and official graduation diploma conferments in Rahim Yar Khan.
              </p>
            </div>

            {/* Filter Pills & Controls */}
            <div className="flex items-center gap-3 shrink-0 flex-wrap">
              {/* Category Filters */}
              <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    filter === 'all'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  All ({REEL_PHOTOS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('ceremony')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
                    filter === 'ceremony'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Award className="w-3 h-3 text-amber-500" />
                  Ceremonies (7)
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('lab')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
                    filter === 'lab'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Laptop className="w-3 h-3 text-emerald-500" />
                  IT Labs (3)
                </button>
              </div>

              {/* Prev / Next & Play / Pause Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsAutoScrolling(!isAutoScrolling)}
                  title={isAutoScrolling ? 'Pause continuous sliding' : 'Start continuous sliding'}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
                >
                  {isAutoScrolling ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll('left')}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll('right')}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Continuous Sliding Cards Reel */}
          <div
            ref={scrollRef}
            onMouseEnter={() => {
              isHovered.current = true;
            }}
            onMouseLeave={() => {
              isHovered.current = false;
            }}
            className="flex gap-5 overflow-x-auto pb-4 pt-2 scrollbar-none select-none cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: 'auto' }}
          >
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="shrink-0 w-[290px] sm:w-[330px] md:w-[360px] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-emerald-400 dark:hover:border-emerald-500/50 transition-all duration-300 overflow-hidden group flex flex-col justify-between cursor-pointer transform hover:-translate-y-1"
              >
                {/* Photo with zoom & badge */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-950">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/20 shadow-md">
                    {photo.categoryLabel}
                  </div>
                  {/* Zoom HD Button */}
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-slate-950/80 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/20 shadow-md">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 mb-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{photo.location}</span>
                    </p>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                      {photo.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Bano Qabil RYK</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold group-hover:underline flex items-center gap-0.5">
                      View Photo &rarr;
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Full-Screen Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full overflow-hidden rounded-2xl border border-white/20 shadow-2xl bg-black">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            <div className="mt-3 text-center text-white space-y-1 max-w-2xl px-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-0.5 rounded-full border border-emerald-800">
                {selectedPhoto.categoryLabel}
              </span>
              <h4 className="text-base sm:text-lg font-bold">{selectedPhoto.title}</h4>
              <p className="text-xs sm:text-sm text-slate-300">{selectedPhoto.description}</p>
              <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 pt-1">
                <MapPin className="w-3 h-3 text-emerald-400" />
                {selectedPhoto.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
