import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavigation from '../../components/AdminNavigation';
import { courseService, videoService, studentService } from '../../services/dataService';
import { BookOpen, Plus, Edit, Trash2, Video, Users, Sparkles, CheckCircle, X, ExternalLink } from 'lucide-react';

export default function CoursesPage() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [viewingCourseStudents, setViewingCourseStudents] = useState(null);
  const [allStudents, setAllStudents] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    courseName: '',
    subject: 'Science',
    teacher: 'Anand Varma',
    thumbnail: '',
    description: ''
  });

  const loadCourses = async () => {
    try {
      const [crsList, stdList] = await Promise.all([
        courseService.getCourses(),
        studentService.getStudents()
      ]);
      setCourses(crsList);
      setAllStudents(stdList);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      await courseService.addCourse(formData);
      setSuccessMessage(`Course "${formData.courseName}" created successfully!`);
      setTimeout(() => setSuccessMessage(''), 4000);
      setFormData({
        courseName: '',
        subject: 'Science',
        teacher: 'Anand Varma',
        thumbnail: '',
        description: ''
      });
      setShowAddForm(false);
      loadCourses();
    } catch (err) {
      alert('Error creating course: ' + err.message);
    }
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    try {
      await courseService.updateCourse(editingCourse.id, editingCourse);
      setEditingCourse(null);
      setSuccessMessage('Course updated successfully!');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadCourses();
    } catch (err) {
      alert('Error updating course: ' + err.message);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm('Are you sure you want to delete this course and its curriculum references?')) {
      await courseService.deleteCourse(id);
      setSuccessMessage('Course deleted.');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadCourses();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider mb-1">
              <BookOpen size={14} /> Academic Courses & Curriculum
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display">Courses Management</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
              Create, modify, and monitor Science courses, batch enrollments, and lessons
            </p>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={() => navigate('/admin/add-video')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            >
              <Video size={16} className="text-indigo-400" />
              <span>Add Videos</span>
            </button>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-glow-purple transition flex items-center gap-1.5"
            >
              {showAddForm ? <X size={16} /> : <Plus size={16} />}
              <span>{showAddForm ? 'Close' : 'Create Course'}</span>
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-center gap-2 animate-slide-up">
            <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Add Course Form */}
        {showAddForm && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 mb-8 shadow-2xl animate-slide-up">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
                <BookOpen size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">Create New Course Batch</h3>
                <p className="text-xs text-slate-400">Design new subject curriculum for student dashboards</p>
              </div>
            </div>

            <form onSubmit={handleAddCourse} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Course Name *</label>
                <input
                  type="text"
                  name="courseName"
                  value={formData.courseName}
                  onChange={handleInputChange}
                  placeholder="e.g. Class 10 Science Masterclass"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subject / Category *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="e.g. Science / Physics / Chemistry / Biology"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Teacher / Faculty Name *</label>
                <input
                  type="text"
                  name="teacher"
                  value={formData.teacher}
                  onChange={handleInputChange}
                  placeholder="e.g. Anand Varma"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Thumbnail Image URL</label>
                <input
                  type="url"
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Course Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Detailed breakdown of syllabus, target exams, and learning outcomes..."
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                ></textarea>
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold shadow-glow-purple"
                >
                  Save Course Batch
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="glass-card rounded-3xl overflow-hidden border border-slate-800 hover:border-purple-500/40 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img src={course.thumbnail} alt={course.courseName} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-purple-600/90 text-white text-xs font-bold px-3 py-1 rounded-lg">
                    {course.subject}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-white font-display mb-1">{course.courseName}</h3>
                  <p className="text-xs text-purple-300 font-semibold mb-2">Faculty: {course.teacher || 'Anand Varma'}</p>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">{course.description}</p>

                  <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-slate-800 text-center text-xs">
                    <div>
                      <p className="text-slate-500 text-[11px]">Video Lessons</p>
                      <p className="text-base font-bold text-white mt-0.5">{course.videosCount || 0}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[11px]">Enrolled Students</p>
                      <p className="text-base font-bold text-emerald-400 mt-0.5">{course.studentsCount || 0}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 flex gap-2">
                <button
                  onClick={() => setViewingCourseStudents(course)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 rounded-xl border border-slate-700 transition flex items-center justify-center gap-1.5"
                >
                  <Users size={14} className="text-blue-400" />
                  <span>Students</span>
                </button>
                <button
                  onClick={() => setEditingCourse(course)}
                  className="p-2.5 bg-blue-600/20 text-blue-400 hover:bg-blue-600/40 rounded-xl"
                  title="Edit Course"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  className="p-2.5 bg-red-500/20 text-red-400 hover:bg-red-500/40 rounded-xl"
                  title="Delete Course"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Edit Course Modal */}
      {editingCourse && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white font-display">Edit Course Batch</h3>
              <button onClick={() => setEditingCourse(null)} className="text-slate-400">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateCourse} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Course Name</label>
                <input
                  type="text"
                  value={editingCourse.courseName || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, courseName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Subject</label>
                <input
                  type="text"
                  value={editingCourse.subject || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, subject: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Teacher</label>
                <input
                  type="text"
                  value={editingCourse.teacher || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, teacher: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  value={editingCourse.description || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  rows="3"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingCourse(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold"
                >
                  Save Updates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Course Students Modal */}
      {viewingCourseStudents && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display">
                  Enrolled Students in {viewingCourseStudents.courseName}
                </h3>
                <p className="text-xs text-slate-400">Total: {viewingCourseStudents.studentsCount || 0} active students</p>
              </div>
              <button onClick={() => setViewingCourseStudents(null)} className="text-slate-400">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto mb-6 pr-1">
              {allStudents
                .filter(s => s.assignedCourses && (s.assignedCourses.includes(viewingCourseStudents.id) || s.assignedCourses.includes(viewingCourseStudents.courseName) || s.assignedCourses.includes(viewingCourseStudents.subject)))
                .map((student) => (
                  <div key={student.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-white">{student.studentName || student.name}</p>
                      <p className="text-[11px] text-slate-400">{student.standard} • Roll: {student.tuitionRollNumber}</p>
                    </div>
                    <span className="font-mono text-emerald-400">{student.username}</span>
                  </div>
                ))}
            </div>

            <button
              onClick={() => setViewingCourseStudents(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
