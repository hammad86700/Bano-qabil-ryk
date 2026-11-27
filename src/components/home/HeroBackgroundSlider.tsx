import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Award, Sparkles } from 'lucide-react';

export interface CeremonyPhoto {
  src: string;
  title: string;
  caption: string;
}

export const CEREMONY_PHOTOS: CeremonyPhoto[] = [
  {
    src: '/images/banners/bano-qabil-ryk-master-banner.jpg',
    title: 'Bano Qabil Rahim Yar Khan — Official Campus & Lab Master Collage',
    caption: 'Female & Male High-Tech IT Labs, Convocation Arena, and Campus Entrance in RYK',
  },
  {
    src: '/images/graduation-ceremony/grad-1.jpg',
    title: 'Grand Convocation Ceremony',
    caption: 'Graduating students receiving accredited IT diplomas in Rahim Yar Khan',
  },
  {
    src: '/images/it-lab/lab-1.jpg',
    title: 'Advanced IT Computer Lab',
    caption: 'Hands-on practical coding workstations with optical fiber internet',
  },
  {
    src: '/images/graduation-ceremony/grad-3.jpg',
    title: 'Academic Honors & Awards',
    caption: 'Recognizing high achievers in Full Stack Development, AI, and Design',
  },
  {
    src: '/images/it-lab/lab-2.jpg',
    title: 'Modern Coding Workstations',
    caption: 'State-of-the-art software house simulation environment for students',
  },
  {
    src: '/images/graduation-ceremony/grad-4.jpg',
    title: 'Ceremony Stage & Conferment',
    caption: 'Proud graduates accepting industry-recognized QR-verified credentials',
  },
  {
    src: '/images/it-lab/lab-3.jpg',
    title: '1-on-1 Instructor Mentorship',
    caption: 'Experienced software engineers guiding students through debugging and portfolios',
  },
  {
    src: '/images/graduation-ceremony/grad-6.jpg',
    title: 'Graduation Class of Digital Leaders',
    caption: 'Trained and ready for remote international freelancing and tech careers',
  },
  {
    src: '/images/graduation-ceremony/grad-2.jpg',
    title: 'Leadership & Academic Patrons',
    caption: 'Dignitaries and Alkhidmat leadership inspiring the youth of Southern Punjab',
  },
  {
    src: '/images/graduation-ceremony/grad-5.jpg',
    title: 'Pride of Rahim Yar Khan',
    caption: 'Family members and community elders celebrating student triumphs',
  },
  {
    src: '/images/graduation-ceremony/grad-7.jpg',
    title: 'Alkhidmat Foundation Convocation Drive',
    caption: 'Empowering Southern Punjab through merit-based 100% free IT scholarships',
  },
];

interface HeroBackgroundSliderProps {
  onPhotoChange?: (photo: CeremonyPhoto, index: number) => void;
}

export const HeroBackgroundSlider: React.FC<HeroBackgroundSliderProps> = ({ onPhotoChange }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % CEREMONY_PHOTOS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + CEREMONY_PHOTOS.length) % CEREMONY_PHOTOS.length);
  }, []);

  const goToSlide = (idx: number) => {
    setCurrentIndex(idx);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  useEffect(() => {
    if (onPhotoChange) {
      onPhotoChange(CEREMONY_PHOTOS[currentIndex], currentIndex);
    }
  }, [currentIndex, onPhotoChange]);

  const currentPhoto = CEREMONY_PHOTOS[currentIndex];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Background Images with smooth crossfade and subtle zoom */}
      {CEREMONY_PHOTOS.map((photo, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={photo.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-1' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={photo.src}
              alt={photo.title}
              className={`w-full h-full object-cover object-center transform transition-transform duration-7000 ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        );
      })}

      {/* Multi-layered cinematic gradient scrim */}
      {/* 1. Left-to-right darken to ensure text readability on the left while keeping right clear */}
      <div className="absolute inset-0 z-2 bg-gradient-to-r from-slate-950/95 via-slate-950/60 to-slate-950/30" />

      {/* 2. Top and bottom fade for seamless transition */}
      <div className="absolute inset-0 z-2 bg-gradient-to-b from-slate-950/70 via-transparent to-slate-950/90" />

      {/* 3. Radial ambient emerald glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-3xl z-2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-teal-500/15 rounded-full blur-3xl z-2 pointer-events-none" />

      {/* Controls & Slide Ticker bar (re-enable pointer events for interactive controls) */}
      <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 z-10 pointer-events-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-2xl py-2 px-3 sm:px-4 shadow-2xl">
            {/* Live Convocation Badge + Caption */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-emerald-600/90 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-500/30">
                <Award className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60">
                    Graduation Highlights
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(CEREMONY_PHOTOS.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-xs font-semibold text-white truncate max-w-[260px] sm:max-w-md lg:max-w-lg mt-0.5">
                  {currentPhoto.title} — <span className="text-slate-300 font-normal">{currentPhoto.caption}</span>
                </p>
              </div>
            </div>

            {/* Dots / Thumbnails & Navigation Buttons */}
            <div className="flex items-center gap-2 shrink-0 ml-auto">
              {/* Dot Indicators */}
              <div className="hidden md:flex items-center gap-1.5 px-2">
                {CEREMONY_PHOTOS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? 'w-7 bg-emerald-400 shadow-sm shadow-emerald-400/50'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              {/* Pause / Play */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                title={isPlaying ? 'Pause auto-slide' : 'Play auto-slide'}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
              </button>

              {/* Prev Slide */}
              <button
                onClick={prevSlide}
                title="Previous ceremony photo"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Next Slide */}
              <button
                onClick={nextSlide}
                title="Next ceremony photo"
                className="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
