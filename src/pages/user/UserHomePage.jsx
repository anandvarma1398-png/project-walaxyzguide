import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavigation from '../../components/UserNavigation';
import AnnouncementSlider from '../../components/AnnouncementSlider';
import { useAuth } from '../../context/AuthContext';
import { courseService, videoService } from '../../services/dataService';
import { BookOpen, Play, Award, Flame, Star, CheckCircle, Video, ArrowRight, Sparkles, Clock, Users, X, ExternalLink } from 'lucide-react';

export default function UserHomePage() {
  const { userData } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courseVideos, setCourseVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const studentName = userData?.studentName || userData?.displayName || userData?.name || 'Student';
  const assignedCourses = userData?.assignedCourses || ['course-science-10'];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const list = await courseService.getCourses();
        setCourses(list);
      } catch (e) {
        console.error('Error fetching courses:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleOpenCourseModal = async (course) => {
    setSelectedCourse(course);
    try {
      const vids = await videoService.getVideos(course.id);
      setCourseVideos(vids);
    } catch (e) {
      setCourseVideos([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 md:pb-12 selection:bg-blue-600 selection:text-white">
      <UserNavigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-500/30 p-6 md:p-10 mb-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles size={14} className="text-blue-400" /> Guide Classes Online Portal
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-3 font-display">
              Welcome, {studentName}! 👋
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
              Empowering your Science education with structured video lectures, numerical solving kits, and personalized mentorship by <strong>Anand Varma</strong>.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/user/courses')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl shadow-glow transition flex items-center gap-2 text-sm"
              >
                <BookOpen size={18} />
                <span>Go to My Courses</span>
              </button>
              <button
                onClick={() => navigate('/user/store')}
                className="bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold px-6 py-3 rounded-xl border border-slate-700 transition flex items-center gap-2 text-sm"
              >
                <span>Browse Marketplace</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Announcement / Motivational Thought Slider */}
        <AnnouncementSlider />

        {/* Learning Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="glass-card rounded-2xl p-5 border border-slate-800 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-3">
              <BookOpen size={20} />
            </div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Enrolled Courses</p>
            <p className="text-2xl md:text-3xl font-extrabold text-white mt-1">
              {assignedCourses.length || 2}
            </p>
            <span className="text-[11px] text-emerald-400 font-medium">● Active Batches</span>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3">
              <Play size={20} />
            </div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Videos Available</p>
            <p className="text-2xl md:text-3xl font-extrabold text-white mt-1">15+</p>
            <span className="text-[11px] text-slate-400">Class 10, 11 & 12 Science</span>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3">
              <Flame size={20} />
            </div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Learning Streak</p>
            <p className="text-2xl md:text-3xl font-extrabold text-white mt-1">7 Days</p>
            <span className="text-[11px] text-amber-400 font-medium">🔥 Consistent learner</span>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3">
              <Award size={20} />
            </div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Mentorship</p>
            <p className="text-xl md:text-2xl font-extrabold text-white mt-1">Anand Varma</p>
            <span className="text-[11px] text-purple-400 font-medium">Guide Classes Faculty</span>
          </div>
        </div>

        {/* Featured Courses Header */}
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white font-display">Featured Courses</h2>
            <p className="text-xs md:text-sm text-slate-400 mt-1">Expertly curated curriculum for board exams & competitive readiness</p>
          </div>
          <button
            onClick={() => navigate('/user/courses')}
            className="text-xs md:text-sm text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 transition"
          >
            <span>View All</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Featured Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const isEnrolled = assignedCourses.some(
              cId => cId === course.id || cId === course.courseName || cId === course.subject
            );

            return (
              <div
                key={course.id}
                className="glass-card rounded-2xl overflow-hidden border border-slate-800/80 hover:border-blue-500/40 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                {/* Course Thumbnail */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  
                  {/* Subject Tag */}
                  <span className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-lg">
                    {course.subject}
                  </span>

                  {/* Access Status Badge */}
                  {isEnrolled ? (
                    <span className="absolute top-3 right-3 bg-emerald-600/90 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <CheckCircle size={12} /> Enrolled
                    </span>
                  ) : (
                    <span className="absolute top-3 right-3 bg-slate-800/90 backdrop-blur-md text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-lg">
                      Guide Batch
                    </span>
                  )}
                </div>

                {/* Course Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition mb-1.5 font-display">
                      {course.courseName}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {course.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-slate-800/80">
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span className="flex items-center gap-1 text-slate-300">
                        <Users size={14} className="text-blue-400" /> By {course.teacher || 'Anand Varma'}
                      </span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <Video size={14} className="text-indigo-400" /> {course.videosCount || 5} Videos
                      </span>
                    </div>

                    <button
                      onClick={() => handleOpenCourseModal(course)}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-xl shadow-glow transition flex items-center justify-center gap-2 text-xs"
                    >
                      <BookOpen size={16} />
                      <span>View Course & Lessons</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border border-slate-800 shadow-2xl p-6 md:p-8 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{selectedCourse.subject}</span>
                <h2 className="text-2xl font-bold text-white mt-1 font-display">{selectedCourse.courseName}</h2>
                <p className="text-xs text-slate-400 mt-0.5">Faculty: {selectedCourse.teacher || 'Anand Varma'}</p>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              {selectedCourse.description}
            </p>

            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Video size={18} className="text-blue-400" />
              Course Syllabus & Video Lessons ({courseVideos.length})
            </h3>

            <div className="space-y-2.5 mb-6">
              {courseVideos.length > 0 ? (
                courseVideos.map((vid, idx) => (
                  <div
                    key={vid.id}
                    className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 font-bold flex items-center justify-center text-[11px]">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{vid.title}</p>
                        <p className="text-slate-400 text-[11px] mt-0.5">{vid.videoDescription || 'Video lesson by Anand Varma'}</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 bg-slate-800 px-2 py-1 rounded">
                      {vid.duration || 'Lesson'}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 py-4 text-center">Video lessons available in My Courses classroom.</p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setSelectedCourse(null);
                  navigate('/user/courses');
                }}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 px-4 rounded-xl shadow-glow transition flex items-center justify-center gap-2 text-sm"
              >
                <Play size={18} />
                <span>Open in Video Player Classroom</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
