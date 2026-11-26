import React, { useState } from 'react';
import { Camera, Eye, MapPin, Tag, X, ExternalLink, ThumbsUp, Calendar } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'tests' | 'labs' | 'female' | 'convocation' | 'seminars';
  categoryLabel: string;
  image: string;
  campus: string;
  date: string;
  description: string;
  facebookUrl?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  // Authentic Graduation Ceremony Photos
  {
    id: 'grad-1',
    title: 'Grand Convocation Ceremony 2026',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-1.jpg',
    campus: 'Main Auditorium, Rahim Yar Khan',
    date: 'Recent Academic Convocation',
    description: 'Hundreds of proud graduates in their official graduation gowns receiving accredited IT diplomas in a prestigious ceremony.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'grad-2',
    title: 'Leadership & Keynote Dignitaries on Stage',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-2.jpg',
    campus: 'Alkhidmat Convocation Arena, RYK',
    date: 'Recent Academic Convocation',
    description: 'Eminent scholars, tech industry patrons, and Alkhidmat leadership addressing the graduating youth of Southern Punjab.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'grad-3',
    title: 'Merit Honors & Distinction Awards',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-3.jpg',
    campus: 'Main Auditorium, Rahim Yar Khan',
    date: 'Recent Academic Convocation',
    description: 'Distinction shields and certificates of merit awarded to top performers across Web Development, Python AI, and UI/UX Design.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'grad-4',
    title: 'Official IT Diploma & Certificate Conferment',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-4.jpg',
    campus: 'Alkhidmat Convocation Arena, RYK',
    date: 'Recent Academic Convocation',
    description: 'Successful candidates receiving verified digital credentials backed by QR code verification for international employers.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'grad-5',
    title: 'Parents & Community Pride Celebration',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-5.jpg',
    campus: 'Main Auditorium, Rahim Yar Khan',
    date: 'Recent Academic Convocation',
    description: 'Parents and family elders witnessing their children step into thriving tech careers with 100% free institutional education.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'grad-6',
    title: 'Next-Gen IT Professionals & Freelancers Class',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-6.jpg',
    campus: 'Convention Grounds, Rahim Yar Khan',
    date: 'Recent Academic Convocation',
    description: 'Graduates standing united with their diplomas, ready to capture remote global opportunities and drive digital exports.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'grad-7',
    title: 'Alkhidmat Foundation Youth Empowerment Vision',
    category: 'convocation',
    categoryLabel: 'Graduation Ceremony',
    image: '/images/graduation-ceremony/grad-7.jpg',
    campus: 'Main Auditorium, Rahim Yar Khan',
    date: 'Recent Academic Convocation',
    description: 'Commitment to scaling 100% free IT scholarships to over 15,000 students across District Rahim Yar Khan.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },

  // Authentic IT Lab Photos
  {
    id: 'lab-1',
    title: 'Advanced Computer Lab — Web & AI Session',
    category: 'labs',
    categoryLabel: 'IT Computer Labs',
    image: '/images/it-lab/lab-1.jpg',
    campus: 'Railway Road Main Campus, RYK',
    date: 'Daily Physical Classes',
    description: 'Students actively coding full stack web applications and Python scripts at dedicated individual terminals with high-speed internet.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'lab-2',
    title: 'Modern Coding Workstations & Optical Fiber Network',
    category: 'labs',
    categoryLabel: 'IT Computer Labs',
    image: '/images/it-lab/lab-2.jpg',
    campus: 'City Tech Center, Khanpur Road, RYK',
    date: 'Daily Physical Classes',
    description: 'State-of-the-art computer lab infrastructure designed to simulate real software house environments for students.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'lab-3',
    title: 'Hands-on Instructor Guidance & Code Reviews',
    category: 'labs',
    categoryLabel: 'IT Computer Labs',
    image: '/images/it-lab/lab-3.jpg',
    campus: 'Trust Colony Campus, Rahim Yar Khan',
    date: 'Daily Physical Classes',
    description: 'Mentors working directly alongside students, resolving programming bugs and coaching on GitHub and cloud deployment.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },

  // Other Campus Activities
  {
    id: 'test-1',
    title: 'Aptitude Test Mega Drive 2026',
    category: 'tests',
    categoryLabel: 'Entry Test',
    image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?q=80&w=1200&auto=format&fit=crop',
    campus: 'Khawaja Fareed Auditorium, RYK',
    date: 'February 2026',
    description: 'Over 8,500 youth from Rahim Yar Khan, Khanpur, and Sadiqabad gathered for the 100% scholarship entry test for IT courses.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'female-1',
    title: 'Dedicated Female Cohort - Web & Graphic Design',
    category: 'female',
    categoryLabel: 'Female Batches',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop',
    campus: 'Trust Colony Campus (Alkhidmat Complex), RYK',
    date: 'January 2026',
    description: 'Empowering young women of Southern Punjab with in-demand UI/UX and Full Stack development in a secure, supportive environment.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: 'seminar-1',
    title: 'Freelancing & Upwork Success Summit',
    category: 'seminars',
    categoryLabel: 'Seminars & Workshops',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop',
    campus: 'City Tech Center, Khanpur Road, RYK',
    date: 'April 2026',
    description: 'Top rated Fiverr and Upwork freelancers guiding students on foreign remittance, client pitching, and portfolio creation.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  }
];

export const CampusGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Moments' },
    { id: 'convocation', label: '🎓 Graduation Ceremony' },
    { id: 'labs', label: '💻 IT Computer Labs' },
    { id: 'female', label: '👩‍💻 Female Cohorts' },
    { id: 'tests', label: '📝 Entry Test Drives' },
    { id: 'seminars', label: '🚀 Freelancing Seminars' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Camera className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Rahim Yar Khan Campus Life
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Moments That Define Our Movement
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Real scenes from our entry tests, computer labs, workshops, and graduation ceremonies across District Rahim Yar Khan.
          </p>

          {/* Facebook Link Pill */}
          <div className="mt-5">
            <a
              href="https://www.facebook.com/BanoQabilRYK/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800/60 px-4 py-2 rounded-full transition-colors"
            >
              <ThumbsUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Follow daily photo & event updates on Facebook (@BanoQabilRYK)
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group relative bg-white dark:bg-slate-800/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700/80 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Category badge */}
                <span className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs text-slate-900 dark:text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-xs">
                  {item.categoryLabel}
                </span>

                {/* Hover Quick View Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-emerald-600/90 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 backdrop-blur-xs shadow-lg">
                    <Eye className="w-4 h-4" /> View Details
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{item.campus}</span>
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between text-xs text-slate-400 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold group-hover:underline">
                    Expand &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative aspect-16/9 bg-slate-900">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                    {selectedPhoto.categoryLabel}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <span className="flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-800/50">
                    <MapPin className="w-3.5 h-3.5" /> {selectedPhoto.campus}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {selectedPhoto.date}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-2">
                  {selectedPhoto.title}
                </h3>

                <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                  {selectedPhoto.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={selectedPhoto.facebookUrl || 'https://www.facebook.com/BanoQabilRYK/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl transition-colors shadow-sm"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    View & Like on Facebook Page
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>

                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-4 py-2"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
