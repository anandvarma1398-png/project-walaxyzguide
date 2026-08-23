import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { studentService, courseService } from '../../services/dataService';
import { 
  Users, UserPlus, Search, Edit, Trash2, ShieldCheck, 
  X, CheckCircle, AlertTriangle, KeyRound, Power, Eye, EyeOff, BookOpen, GraduationCap
} from 'lucide-react';

import { useLocation } from 'react-router-dom';

export default function StudentsPage() {
  const location = useLocation();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(location.pathname === '/admin/add-student');
  
  // Modals state
  const [viewingStudent, setViewingStudent] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [resettingPasswordStudent, setResettingPasswordStudent] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    motherName: '',
    standard: '10th',
    school: '',
    tuitionRollNumber: '',
    phone: '',
    additionalPhone: '',
    email: '',
    course: 'course-science-10',
    username: '',
    password: ''
  });

  const loadData = async () => {
    try {
      const [stds, crss] = await Promise.all([
        studentService.getStudents(),
        courseService.getCourses()
      ]);
      setStudents(stds);
      setCourses(crss);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
    if (location.pathname === '/admin/add-student') {
      setShowAddForm(true);
    }
  }, [location.pathname]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      await studentService.addStudent({
        ...formData,
        assignedCourses: [formData.course]
      });

      setSuccessMessage(`Student account "${formData.studentName}" created successfully with username "${formData.username}"!`);
      setTimeout(() => setSuccessMessage(''), 4000);

      setFormData({
        studentName: '',
        fatherName: '',
        motherName: '',
        standard: '10th',
        school: '',
        tuitionRollNumber: '',
        phone: '',
        additionalPhone: '',
        email: '',
        course: 'course-science-10',
        username: '',
        password: ''
      });

      setShowAddForm(false);
      loadData();
    } catch (err) {
      alert('Error adding student: ' + err.message);
    }
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    try {
      await studentService.updateStudent(editingStudent.id, editingStudent);
      setEditingStudent(null);
      setSuccessMessage('Student details updated successfully!');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadData();
    } catch (err) {
      alert('Error updating student: ' + err.message);
    }
  };

  const handleToggleStatus = async (id) => {
    await studentService.toggleStatus(id);
    loadData();
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    if (!newPassword.trim()) return;
    await studentService.resetPassword(resettingPasswordStudent.id, newPassword);
    setResettingPasswordStudent(null);
    setNewPassword('');
    setSuccessMessage('Password reset successfully!');
    setTimeout(() => setSuccessMessage(''), 4000);
    loadData();
  };

  const handleDeleteStudent = async (id) => {
    await studentService.deleteStudent(id);
    setDeleteConfirmId(null);
    setSuccessMessage('Student record removed.');
    setTimeout(() => setSuccessMessage(''), 4000);
    loadData();
  };

  // Filter students
  const filteredStudents = students.filter(s => {
    const name = s.studentName || s.name || '';
    const email = s.email || '';
    const user = s.username || '';
    const roll = s.tuitionRollNumber || '';
    const phone = s.phone || '';

    const matchesSearch = 
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      roll.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phone.includes(searchTerm);

    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Users size={14} /> Student Records & Credentials Manager
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display">Students Management</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
              Enroll new tuition students, manage batch assignments, and maintain credentials
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-glow transition flex items-center gap-2 text-xs"
          >
            {showAddForm ? <X size={16} /> : <UserPlus size={16} />}
            <span>{showAddForm ? 'Close Add Form' : 'Add New Student'}</span>
          </button>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-center gap-2 animate-slide-up">
            <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Add Student Form */}
        {showAddForm && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/30 mb-8 shadow-2xl animate-slide-up">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <UserPlus size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">Add New Student to Guide Classes</h3>
                <p className="text-xs text-slate-400">Creates student login credentials and batch enrollment</p>
              </div>
            </div>

            <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Student Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Student Name *</label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleInputChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              {/* Father Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Father's Name *</label>
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleInputChange}
                  placeholder="e.g. Ramesh Sharma"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              {/* Mother Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mother's Name *</label>
                <input
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleInputChange}
                  placeholder="e.g. Sunita Sharma"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              {/* Standard / Class */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Standard / Class *</label>
                <select
                  name="standard"
                  value={formData.standard}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="9th">Class 9th</option>
                  <option value="10th">Class 10th (Science)</option>
                  <option value="11th">Class 11th (PCM / PCB)</option>
                  <option value="12th">Class 12th (PCM / PCB)</option>
                  <option value="NEET">NEET Prep</option>
                  <option value="JEE">JEE Prep</option>
                </select>
              </div>

              {/* School Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">School Name *</label>
                <input
                  type="text"
                  name="school"
                  value={formData.school}
                  onChange={handleInputChange}
                  placeholder="e.g. St. Xavier High School"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              {/* Tuition Roll Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tuition Roll Number *</label>
                <input
                  type="text"
                  name="tuitionRollNumber"
                  value={formData.tuitionRollNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. PW-105"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              {/* Primary Phone */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Student / Parent Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="10-digit phone"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              {/* Additional Phone (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Additional Phone (Optional)</label>
                <input
                  type="tel"
                  name="additionalPhone"
                  value={formData.additionalPhone}
                  onChange={handleInputChange}
                  placeholder="Alternate contact"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. rahul@projectwala.com"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Course Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Enrolled Course Batch *</label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="course-science-10">Science (Class 10 Masterclass)</option>
                  <option value="course-physics-11-12">Physics (Class 11 & 12)</option>
                  <option value="course-chemistry-prep">Chemistry Essentials</option>
                  <option value="course-biology-diagrams">Biology & Life Processes</option>
                </select>
              </div>

              {/* Login Username */}
              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1.5">Login Username *</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="e.g. rahul10"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-emerald-500/50 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold"
                  required
                />
              </div>

              {/* Login Password */}
              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1.5">Login Password *</label>
                <input
                  type="text"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="e.g. password123"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-emerald-500/50 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold"
                  required
                />
              </div>

              {/* Submit Buttons */}
              <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-glow-emerald transition flex items-center gap-2"
                >
                  <CheckCircle size={16} />
                  <span>Create Student Account & Save</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="glass-panel rounded-2xl p-4 mb-6 border border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search by student name, username, roll number, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs text-slate-400">Status:</span>
            {['All', 'active', 'inactive'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                  statusFilter === st
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Students Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Roll No</th>
                  <th className="px-5 py-3.5 font-bold">Student Name</th>
                  <th className="px-5 py-3.5 font-bold">Class / Standard</th>
                  <th className="px-5 py-3.5 font-bold">Username</th>
                  <th className="px-5 py-3.5 font-bold">Phone Number</th>
                  <th className="px-5 py-3.5 font-bold">Status</th>
                  <th className="px-5 py-3.5 text-center font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-900/50 transition">
                    <td className="px-5 py-4 font-bold text-blue-400">{student.tuitionRollNumber || 'N/A'}</td>
                    <td className="px-5 py-4">
                      <div className="font-bold text-white">{student.studentName || student.name}</div>
                      <div className="text-[11px] text-slate-400">{student.school || 'Guide Classes'}</div>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-300">{student.standard || 'Science'}</td>
                    <td className="px-5 py-4 font-mono font-bold text-emerald-400">{student.username}</td>
                    <td className="px-5 py-4 text-slate-300">{student.phone}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] capitalize ${
                        student.status === 'active'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-red-500/15 text-red-400 border border-red-500/30'
                      }`}>
                        {student.status || 'active'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* View Full Profile */}
                        <button
                          onClick={() => setViewingStudent(student)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                          title="View Details"
                        >
                          <BookOpen size={14} />
                        </button>

                        {/* Edit Student */}
                        <button
                          onClick={() => setEditingStudent(student)}
                          className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/40"
                          title="Edit Student"
                        >
                          <Edit size={14} />
                        </button>

                        {/* Reset Password */}
                        <button
                          onClick={() => setResettingPasswordStudent(student)}
                          className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/40"
                          title="Reset Password"
                        >
                          <KeyRound size={14} />
                        </button>

                        {/* Toggle Active / Inactive */}
                        <button
                          onClick={() => handleToggleStatus(student.id)}
                          className={`p-1.5 rounded-lg ${
                            student.status === 'active'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-slate-800 text-slate-500'
                          }`}
                          title="Toggle Active Status"
                        >
                          <Power size={14} />
                        </button>

                        {/* Delete Student */}
                        <button
                          onClick={() => setDeleteConfirmId(student.id)}
                          className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/40"
                          title="Delete Student"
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

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <Users size={40} className="text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No students match the criteria</p>
            </div>
          )}
        </div>
      </main>

      {/* View Student Modal */}
      {viewingStudent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center font-bold text-white">
                  {(viewingStudent.studentName || viewingStudent.name || 'S').charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">{viewingStudent.studentName || viewingStudent.name}</h3>
                  <p className="text-xs text-blue-400 font-semibold">Roll No: {viewingStudent.tuitionRollNumber || 'N/A'}</p>
                </div>
              </div>
              <button onClick={() => setViewingStudent(null)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400">
                <X size={18} />
              </button>
            </div>

            <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Standard / Class:</span>
                <span className="font-bold text-white">{viewingStudent.standard}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">School Name:</span>
                <span className="font-semibold text-white">{viewingStudent.school || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Father's Name:</span>
                <span className="font-semibold text-white">{viewingStudent.fatherName || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Mother's Name:</span>
                <span className="font-semibold text-white">{viewingStudent.motherName || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Phone Number:</span>
                <span className="font-semibold text-white">{viewingStudent.phone}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Additional Phone:</span>
                <span className="font-semibold text-white">{viewingStudent.additionalPhone || 'None'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Login Username:</span>
                <span className="font-mono font-bold text-emerald-400">{viewingStudent.username}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Enrolled Courses:</span>
                <span className="font-bold text-blue-400">{(viewingStudent.assignedCourses || ['Science']).join(', ')}</span>
              </div>
            </div>

            <button
              onClick={() => setViewingStudent(null)}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold"
            >
              Close Profile
            </button>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-3xl border border-slate-800 shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white font-display">Edit Student Details</h3>
              <button onClick={() => setEditingStudent(null)} className="text-slate-400">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateStudent} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Student Name</label>
                <input
                  type="text"
                  value={editingStudent.studentName || editingStudent.name || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, studentName: e.target.value, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Standard / Class</label>
                <input
                  type="text"
                  value={editingStudent.standard || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, standard: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Father's Name</label>
                <input
                  type="text"
                  value={editingStudent.fatherName || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, fatherName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Mother's Name</label>
                <input
                  type="text"
                  value={editingStudent.motherName || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, motherName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Tuition Roll No</label>
                <input
                  type="text"
                  value={editingStudent.tuitionRollNumber || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, tuitionRollNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Phone</label>
                <input
                  type="text"
                  value={editingStudent.phone || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {resettingPasswordStudent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-sm rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up">
            <h3 className="text-base font-bold text-white font-display mb-1">Reset Password</h3>
            <p className="text-xs text-slate-400 mb-4">
              Set new password for student: <strong className="text-white">{resettingPasswordStudent.studentName || resettingPasswordStudent.username}</strong>
            </p>

            <form onSubmit={handleResetPasswordSubmit} className="space-y-3">
              <input
                type="text"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                required
              />

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setResettingPasswordStudent(null)}
                  className="flex-1 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-sm rounded-3xl border border-red-500/40 shadow-2xl p-6 text-center animate-slide-up">
            <AlertTriangle className="text-red-400 mx-auto mb-3" size={36} />
            <h3 className="text-base font-bold text-white mb-1">Confirm Student Deletion?</h3>
            <p className="text-xs text-slate-400 mb-5">
              Are you sure you want to delete this student record? This action cannot be undone.
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteStudent(deleteConfirmId)}
                className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs shadow-lg"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
