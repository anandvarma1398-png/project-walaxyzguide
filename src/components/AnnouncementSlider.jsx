import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Volume2, Bell } from 'lucide-react';
import { announcementService } from '../services/dataService';

export default function AnnouncementSlider() {
  const [announcements, setAnnouncements] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const loadAnnouncements = async () => {
    try {
      const active = await announcementService.getActiveAnnouncements();
      if (active && active.length > 0) {
        setAnnouncements(active);
      } else {
        setAnnouncements([
          { id: 'def-1', title: 'Daily Thought', message: 'Believe in yourself and keep learning. Consistency is key!' },
          { id: 'def-2', title: 'Guide Classes', message: 'Excellence is not a skill, it is an attitude. Powered by Anand Varma.' },
        ]);
      }
    } catch (e) {
      console.error('Error loading announcements:', e);
    }
  };

  useEffect(() => {
    loadAnnouncements();

    const handleUpdate = () => loadAnnouncements();
    window.addEventListener('projectwala_data_updated', handleUpdate);
    return () => window.removeEventListener('projectwala_data_updated', handleUpdate);
  }, []);

  useEffect(() => {
    if (announcements.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 5500);

    return () => clearInterval(interval);
  }, [announcements, isPaused]);

  if (announcements.length === 0) return null;

  const current = announcements[currentIndex] || announcements[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900/60 border border-blue-500/20 p-4 md:p-5 mb-8 shadow-xl backdrop-blur-md"
    >
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-64 h-full bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between gap-3 relative z-10">
        {/* Left Badge */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 flex-shrink-0">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <div className="hidden sm:block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block">
              {current?.type || 'Thought of the Day'}
            </span>
            <span className="text-xs font-semibold text-white">Notice Board</span>
          </div>
        </div>

        {/* Center Content */}
        <div className="flex-1 text-center px-2">
          <p className="text-sm md:text-base font-semibold text-white tracking-wide animate-fade-in">
            "{current?.message}"
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            {announcements.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-blue-400 w-6' : 'bg-slate-700 hover:bg-slate-600 w-2'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Arrow Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length)}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            aria-label="Previous Thought"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % announcements.length)}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            aria-label="Next Thought"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
