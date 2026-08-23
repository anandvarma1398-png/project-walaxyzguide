import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { videoService, courseService } from '../../services/dataService';
import { Video, Plus, Edit, Trash2, GripVertical, CheckCircle, X, Play, ExternalLink, Sparkles } from 'lucide-react';

export default function AddVideoPage() {
  const [videos, setVideos] = useState([]);
  const [courses, setCourses] = useState([]);
  const [editingVideo, setEditingVideo] = useState(null);
  const [previewVideo, setPreviewVideo] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    courseId: 'course-science-10',
    title: '',
    googleVideoLink: '',
    videoLink: '',
    teacherName: 'Anand Varma',
    videoDescription: '',
    thumbnail: '',
    order: 1,
    duration: '45 mins'
  });

  const loadData = async () => {
    try {
      const [vids, crss] = await Promise.all([
        videoService.getVideos(),
        courseService.getCourses()
      ]);
      setVideos(vids);
      setCourses(crss);
      if (crss.length > 0 && !formData.courseId) {
        setFormData(prev => ({ ...prev, courseId: crss[0].id }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    try {
      const targetCourse = courses.find(c => c.id === formData.courseId) || courses[0];
      await videoService.addVideo(formData.courseId, {
        ...formData,
        course: targetCourse ? targetCourse.courseName : 'Science',
        videoLink: formData.videoLink || formData.googleVideoLink,
        order: Number(formData.order) || 1
      });

      setSuccessMessage(`Video lesson "${formData.title}" added to course successfully!`);
      setTimeout(() => setSuccessMessage(''), 4000);

      setFormData({
        courseId: courses[0]?.id || 'course-science-10',
        title: '',
        googleVideoLink: '',
        videoLink: '',
        teacherName: 'Anand Varma',
        videoDescription: '',
        thumbnail: '',
        order: (videos.length || 0) + 1,
        duration: '45 mins'
      });

      loadData();
    } catch (err) {
      alert('Error adding video: ' + err.message);
    }
  };

  const handleUpdateVideo = async (e) => {
    e.preventDefault();
    try {
      await videoService.updateVideo(editingVideo.id, {
        ...editingVideo,
        order: Number(editingVideo.order) || 1
      });
      setEditingVideo(null);
      setSuccessMessage('Video updated successfully!');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadData();
    } catch (err) {
      alert('Error updating video: ' + err.message);
    }
  };

  const handleDeleteVideo = async (id) => {
    if (window.confirm('Delete this video lesson?')) {
      await videoService.deleteVideo(id);
      setSuccessMessage('Video lesson removed.');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadData();
    }
  };

  const getEmbedUrl = (link, googleLink) => {
    const target = link || googleLink || '';
    if (!target) return 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4';

    if (target.includes('drive.google.com')) {
      if (target.includes('/view') || target.includes('/preview')) {
        return target.replace('/view', '/preview');
      }
      return target;
    }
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
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Video size={14} /> Course Curriculum & Video Uploads
          </div>
          <h1 className="text-3xl font-extrabold text-white font-display">Video Lessons Management</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Add Google Video Links, Drive embed links, and lecture videos to courses
          </p>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-center gap-2 animate-slide-up">
            <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Add Video Form */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-indigo-500/30 mb-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
              <Plus size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-display">Add New Course Video Lesson</h3>
              <p className="text-xs text-slate-400">Configure Google Drive video link or YouTube embed</p>
            </div>
          </div>

          <form onSubmit={handleAddVideo} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Course Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Course *</label>
              <select
                name="courseId"
                value={formData.courseId}
                onChange={handleInputChange}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.courseName} ({c.subject})
                  </option>
                ))}
              </select>
            </div>

            {/* Video Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Video Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g. Lesson 01: Chemical Reactions and Equations"
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              />
            </div>

            {/* Teacher Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Teacher Name *</label>
              <input
                type="text"
                name="teacherName"
                value={formData.teacherName}
                onChange={handleInputChange}
                placeholder="e.g. Anand Varma"
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              />
            </div>

            {/* Google Video Link */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-indigo-400 mb-1.5">
                Google Video Link (Google Drive / YouTube Link / Direct URL) *
              </label>
              <input
                type="url"
                name="googleVideoLink"
                value={formData.googleVideoLink}
                onChange={handleInputChange}
                placeholder="e.g. https://drive.google.com/file/d/.../preview or https://youtu.be/..."
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-indigo-500/50 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              />
            </div>

            {/* Order / Position */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Video Order / Position *</label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleInputChange}
                min="1"
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                required
              />
            </div>

            {/* Thumbnail URL */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Thumbnail Image URL</label>
              <input
                type="url"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleInputChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Duration</label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                placeholder="e.g. 45 mins"
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Video Description</label>
              <textarea
                name="videoDescription"
                value={formData.videoDescription}
                onChange={handleInputChange}
                rows="3"
                placeholder="Key lecture highlights, solved derivations, and study guidelines..."
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="submit"
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-glow transition flex items-center gap-2"
              >
                <Plus size={16} />
                <span>Add Video to Course</span>
              </button>
            </div>
          </form>
        </div>

        {/* Videos Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white font-display">All Course Video Lessons ({videos.length})</h3>
              <p className="text-xs text-slate-400 mt-0.5">Manage and reorder lessons for student playback</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Order</th>
                  <th className="px-5 py-3.5 font-bold">Lesson Title</th>
                  <th className="px-5 py-3.5 font-bold">Course Name</th>
                  <th className="px-5 py-3.5 font-bold">Teacher</th>
                  <th className="px-5 py-3.5 font-bold">Duration</th>
                  <th className="px-5 py-3.5 text-center font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {videos.map((vid) => (
                  <tr key={vid.id} className="hover:bg-slate-900/50 transition">
                    <td className="px-5 py-4 font-bold text-indigo-400">
                      <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs">
                        {vid.order || 1}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-white max-w-xs truncate">{vid.title}</td>
                    <td className="px-5 py-4 text-slate-300">{vid.course}</td>
                    <td className="px-5 py-4 text-slate-400">{vid.teacherName || 'Anand Varma'}</td>
                    <td className="px-5 py-4 text-slate-400">{vid.duration || 'Lecture'}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setPreviewVideo(vid)}
                          className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/40"
                          title="Preview Video"
                        >
                          <Play size={14} />
                        </button>
                        <button
                          onClick={() => setEditingVideo(vid)}
                          className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/40"
                          title="Edit Video"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteVideo(vid.id)}
                          className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/40"
                          title="Delete Video"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Edit Video Modal */}
      {editingVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white font-display">Edit Video Lesson</h3>
              <button onClick={() => setEditingVideo(null)} className="text-slate-400">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateVideo} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Video Title</label>
                <input
                  type="text"
                  value={editingVideo.title || ''}
                  onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Google Video Link</label>
                <input
                  type="url"
                  value={editingVideo.googleVideoLink || editingVideo.videoLink || ''}
                  onChange={(e) => setEditingVideo({ ...editingVideo, googleVideoLink: e.target.value, videoLink: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Teacher</label>
                  <input
                    type="text"
                    value={editingVideo.teacherName || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, teacherName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Order / Position</label>
                  <input
                    type="number"
                    value={editingVideo.order || 1}
                    onChange={(e) => setEditingVideo({ ...editingVideo, order: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  value={editingVideo.videoDescription || ''}
                  onChange={(e) => setEditingVideo({ ...editingVideo, videoDescription: e.target.value })}
                  rows="3"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingVideo(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold"
                >
                  Save Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Video Modal */}
      {previewVideo && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-3xl rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{previewVideo.title}</h3>
                <p className="text-xs text-slate-400">Course: {previewVideo.course} • Teacher: {previewVideo.teacherName}</p>
              </div>
              <button onClick={() => setPreviewVideo(null)} className="text-slate-400">
                <X size={20} />
              </button>
            </div>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black mb-4">
              <iframe
                src={getEmbedUrl(previewVideo.videoLink, previewVideo.googleVideoLink)}
                title={previewVideo.title}
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>

            <button
              onClick={() => setPreviewVideo(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold"
            >
              Close Video Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
