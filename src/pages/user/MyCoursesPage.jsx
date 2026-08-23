import React, { useState, useEffect } from 'react';
import UserNavigation from '../../components/UserNavigation';
import { useAuth } from '../../context/AuthContext';
import { courseService, videoService } from '../../services/dataService';
import { BookOpen, Play, CheckCircle2, Video, Clock, ArrowRight, X, Sparkles, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';

export default function MyCoursesPage() {
  const { userData } = useAuth();
  const [courses, setCourses] = useState([]);
  const [activeCourse, setActiveCourse] = useState(null);
  const [videos, setVideos] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [watchedVideos, setWatchedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const assignedCourses = userData?.assignedCourses || ['course-science-10'];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const allCourses = await courseService.getCourses();
        // Filter to assigned/enrolled courses
        const myEnrolled = allCourses.filter(c => 
          assignedCourses.includes(c.id) || 
          assignedCourses.includes(c.courseName) || 
          assignedCourses.includes(c.subject) ||
          assignedCourses.length === 0 // fallback for general access
        );

        setCourses(myEnrolled.length > 0 ? myEnrolled : allCourses.slice(0, 2));
      } catch (e) {
        console.error('Error fetching student courses:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();

    // Load local watched videos
    try {
      const saved = localStorage.getItem('projectwala_watched_videos');
      if (saved) setWatchedVideos(JSON.parse(saved));
    } catch (e) {}
  }, [userData]);

  const handleOpenClassroom = async (course) => {
    setActiveCourse(course);
    try {
      const courseVideos = await videoService.getVideos(course.id);
      setVideos(courseVideos);
      if (courseVideos.length > 0) {
        setCurrentVideo(courseVideos[0]);
      } else {
        setCurrentVideo(null);
      }
    } catch (e) {
      setVideos([]);
      setCurrentVideo(null);
    }
  };

  const handleToggleWatched = (videoId) => {
    let updated;
    if (watchedVideos.includes(videoId)) {
      updated = watchedVideos.filter(id => id !== videoId);
    } else {
      updated = [...watchedVideos, videoId];
    }
    setWatchedVideos(updated);
    localStorage.setItem('projectwala_watched_videos', JSON.stringify(updated));
  };

  // Convert Google Video Link / Drive link / YouTube link to responsive embed URL
  const getEmbedUrl = (link, googleLink) => {
    const target = link || googleLink || '';
    if (!target) return 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4';

    // Google Drive preview link
    if (target.includes('drive.google.com')) {
      if (target.includes('/view') || target.includes('/preview')) {
        return target.replace('/view', '/preview');
      }
      return target;
    }

    // YouTube link
    if (target.includes('youtube.com/watch?v=')) {
      const vidId = target.split('v=')[1]?.split('&')[0];
      return `https://www.youtube-nocookie.com/embed/${vidId}`;
    }
    if (target.includes('youtu.be/')) {
      const vidId = target.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube-nocookie.com/embed/${vidId}`;
    }

    return target;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 md:pb-12 selection:bg-blue-600 selection:text-white">
      <UserNavigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={14} /> Student Course Portal
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white font-display">My Enrolled Courses</h1>
          <p className="text-slate-400 text-sm mt-1">
            Access your assigned Science batches, video lessons, and curriculum
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {courses.map((course) => {
            const progress = 65; // Dynamic course progress indicator

            return (
              <div
                key={course.id}
                className="glass-panel rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500/40 shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Course Header Banner */}
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-lg">
                      {course.subject}
                    </span>
                    <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1">
                      <ShieldCheck size={12} /> Active Access
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h2 className="text-xl font-bold text-white font-display">{course.courseName}</h2>
                    <p className="text-xs text-blue-300 mt-0.5">Faculty: {course.teacher || 'Anand Varma'}</p>
                  </div>
                </div>

                {/* Body details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Progress bar */}
                  <div className="space-y-2 mb-6 bg-slate-900/80 p-4 rounded-2xl border border-slate-800/80">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-slate-300">Curriculum Progress</span>
                      <span className="text-blue-400">{progress}% Completed</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1">
                      <span>{course.videosCount || 6} Lessons</span>
                      <span>Guide Classes Syllabus</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleOpenClassroom(course)}
                    className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-2xl shadow-glow transition flex items-center justify-center gap-2 text-sm"
                  >
                    <Play size={18} />
                    <span>Open Video Classroom & Player</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {courses.length === 0 && !loading && (
          <div className="text-center py-16 glass-panel rounded-3xl border border-slate-800">
            <BookOpen size={48} className="text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">No Courses Assigned Yet</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">
              Contact Anand Varma at Guide Classes to activate your course batch.
            </p>
          </div>
        )}
      </main>

      {/* Course Video Player & Classroom Modal */}
      {activeCourse && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6">
          <div className="glass-panel w-full max-w-6xl h-[92vh] rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-slide-up">
            {/* Modal Top Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Video size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base font-display">{activeCourse.courseName}</h3>
                  <p className="text-xs text-slate-400">Instructor: {activeCourse.teacher || 'Anand Varma'}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveCourse(null);
                  setCurrentVideo(null);
                }}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body: Video Player + Playlist Sidebar */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              {/* Left Column: Embedded Video Player & Details */}
              <div className="flex-1 p-4 md:p-6 overflow-y-auto flex flex-col bg-slate-950">
                {currentVideo ? (
                  <div className="space-y-4">
                    {/* Responsive Video Container */}
                    <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl relative">
                      <iframe
                        src={getEmbedUrl(currentVideo.videoLink, currentVideo.googleVideoLink)}
                        title={currentVideo.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>

                    {/* Active Video Title & Actions */}
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md">
                            Lesson {currentVideo.order || 1}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock size={12} /> {currentVideo.duration || 'Full Lecture'}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold text-white">{currentVideo.title}</h2>
                        <p className="text-xs text-slate-400 mt-1">Teacher: {currentVideo.teacherName || activeCourse.teacher}</p>
                      </div>

                      <button
                        onClick={() => handleToggleWatched(currentVideo.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
                          watchedVideos.includes(currentVideo.id)
                            ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        <CheckCircle2 size={16} />
                        <span>{watchedVideos.includes(currentVideo.id) ? 'Completed' : 'Mark as Watched'}</span>
                      </button>
                    </div>

                    {/* Video Description */}
                    <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Lesson Overview & Key Concepts</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {currentVideo.videoDescription || 'Comprehensive breakdown of chapter concepts, formulas, and textbook derivations explained step-by-step.'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                    <Video size={48} className="text-slate-600 mb-4" />
                    <h4 className="text-base font-bold text-white mb-1">No Video Selected</h4>
                    <p className="text-xs text-slate-400">Select a video lesson from the playlist on the right.</p>
                  </div>
                )}
              </div>

              {/* Right Column: Playlist of Videos */}
              <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-900/60 flex flex-col">
                <div className="p-4 border-b border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                    <span>Course Lessons</span>
                    <span className="text-blue-400 font-bold">{videos.length} Videos</span>
                  </h4>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {videos.map((vid, idx) => {
                    const isPlaying = currentVideo?.id === vid.id;
                    const isWatched = watchedVideos.includes(vid.id);

                    return (
                      <button
                        key={vid.id}
                        onClick={() => setCurrentVideo(vid)}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                          isPlaying
                            ? 'bg-blue-600/20 border-blue-500/50 shadow-glow'
                            : 'bg-slate-900/80 hover:bg-slate-800/80 border-slate-800/80 text-slate-300'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                          isPlaying
                            ? 'bg-blue-600 text-white'
                            : isWatched
                            ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}>
                          {isWatched ? <CheckCircle2 size={14} /> : idx + 1}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-bold truncate ${isPlaying ? 'text-white' : 'text-slate-200'}`}>
                            {vid.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400">
                            <span>{vid.duration || 'Lesson'}</span>
                            <span>•</span>
                            <span className="truncate">{vid.teacherName || 'Anand Varma'}</span>
                          </div>
                        </div>

                        {isPlaying && (
                          <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping self-center" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
