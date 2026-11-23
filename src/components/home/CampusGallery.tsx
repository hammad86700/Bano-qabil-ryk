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
  {
    id: '1',
    title: 'Aptitude Test Mega Drive 2026',
    category: 'tests',
    categoryLabel: 'Entry Test',
    image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?q=80&w=1200&auto=format&fit=crop',
    campus: 'Khawaja Fareed Auditorium / Railway Road Campus, RYK',
    date: 'February 2026',
    description: 'Over 8,500 youth from Rahim Yar Khan, Khanpur, and Sadiqabad gathered for the 100% scholarship entry test for IT courses.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: '2',
    title: 'High-Tech Computer Lab - Batch 03 Python Session',
    category: 'labs',
    categoryLabel: 'Tech Labs',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop',
    campus: 'Main Campus, Railway Road, Rahim Yar Khan',
    date: 'March 2026',
    description: 'Students building automated machine learning models and web backends under industry mentors.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: '3',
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
    id: '4',
    title: 'Freelancing & Upwork Success Summit',
    category: 'seminars',
    categoryLabel: 'Seminars & Workshops',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop',
    campus: 'City Tech Center, Khanpur Road, RYK',
    date: 'April 2026',
    description: 'Top rated Fiverr and Upwork freelancers guiding students on foreign remittance, client pitching, and portfolio creation.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: '5',
    title: 'Annual Certificate Award Convocation',
    category: 'convocation',
    categoryLabel: 'Convocation',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
    campus: 'Alkhidmat Community Hall, Rahim Yar Khan',
    date: 'May 2026',
    description: 'Graduates receiving Government-endorsed certificates with distinguished guests, scholars, and community patrons.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: '6',
    title: 'Cyber Security & Network Defense Workshop',
    category: 'labs',
    categoryLabel: 'Tech Labs',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    campus: 'Railway Road Main Campus, RYK',
    date: 'February 2026',
    description: 'Hands-on ethical hacking simulations and perimeter defense training for aspiring security analysts.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: '7',
    title: 'Orientation Day for New Admissions',
    category: 'seminars',
    categoryLabel: 'Seminars & Workshops',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop',
    campus: 'Trust Colony Campus, RYK',
    date: 'January 2026',
    description: 'Welcoming enrolled scholars to the Bano Qabil family and outlining the 4-month skills-to-employment roadmap.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  },
  {
    id: '8',
    title: 'Women in AI & Digital Marketing Bootcamp',
    category: 'female',
    categoryLabel: 'Female Batches',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200&auto=format&fit=crop',
    campus: 'Sadiqabad Sub-Campus (Model Town), Dist. RYK',
    date: 'March 2026',
    description: 'Special weekend bootcamp covering prompt engineering, Meta Ads manager, and international brand marketing.',
    facebookUrl: 'https://www.facebook.com/BanoQabilRYK/'
  }
];

export const CampusGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Activities' },
    { id: 'tests', label: 'Entry Test Drives' },
    { id: 'labs', label: 'Computer Labs' },
    { id: 'female', label: 'Female Cohorts' },
    { id: 'seminars', label: 'Workshops & Seminars' },
    { id: 'convocation', label: 'Convocations' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <Camera className="w-4 h-4 text-emerald-600" />
            Rahim Yar Khan Campus Life
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Moments That Define Our Movement
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Real scenes from our entry tests, computer labs, workshops, and graduation ceremonies across District Rahim Yar Khan.
          </p>

          {/* Facebook Link Pill */}
          <div className="mt-5">
            <a
              href="https://www.facebook.com/BanoQabilRYK/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-4 py-2 rounded-full transition-colors"
            >
              <ThumbsUp className="w-4 h-4 text-blue-600" />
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
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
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
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Category badge */}
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-slate-900 text-xs font-bold px-2.5 py-1 rounded-md shadow-xs">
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
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{item.campus}</span>
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="text-emerald-600 font-semibold group-hover:underline">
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
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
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
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span className="flex items-center gap-1 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                    <MapPin className="w-3.5 h-3.5" /> {selectedPhoto.campus}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {selectedPhoto.date}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mt-2">
                  {selectedPhoto.title}
                </h3>

                <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
                  {selectedPhoto.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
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
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4 py-2"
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
