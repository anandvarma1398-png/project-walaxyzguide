import React, { useEffect, useState } from 'react';
import UserNavigation from '../../components/UserNavigation';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/dataService';
import { CheckCircle2, Mail, Phone, UserRound } from 'lucide-react';

export default function ProfilePage() {
  const { userData, refreshUserData } = useAuth();
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    phone: '',
    standard: '',
    school: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setFormData({
      studentName: userData?.studentName || userData?.name || '',
      email: userData?.email || '',
      phone: userData?.phone || '',
      standard: userData?.standard || '',
      school: userData?.school || ''
    });
  }, [userData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!userData?.id) return;

    await studentService.updateStudent(userData.id, formData);
    await refreshUserData();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 md:pb-12">
      <UserNavigation />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="mb-8">
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">Student Account</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white font-display">My Profile</h1>
          <p className="text-slate-400 text-sm mt-1">Keep your student details current for classes and order delivery.</p>
        </div>

        {saved && (
          <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300 flex items-center gap-2">
            <CheckCircle2 size={17} /> Profile saved successfully.
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-panel rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-4 pb-6 mb-6 border-b border-slate-800">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center text-xl font-bold">
              {(formData.studentName || 'S').charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Student information</h2>
              <p className="text-xs text-slate-400">Your login username cannot be changed here.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
            <label className="block">
              <span className="block text-xs font-semibold text-slate-300 mb-1.5">Full name</span>
              <span className="relative block">
                <UserRound size={16} className="absolute left-3 top-3 text-slate-500" />
                <input name="studentName" value={formData.studentName} onChange={handleChange} required className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </span>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-slate-300 mb-1.5">Email</span>
              <span className="relative block">
                <Mail size={16} className="absolute left-3 top-3 text-slate-500" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </span>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-slate-300 mb-1.5">Phone number</span>
              <span className="relative block">
                <Phone size={16} className="absolute left-3 top-3 text-slate-500" />
                <input name="phone" value={formData.phone} onChange={handleChange} required className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </span>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-slate-300 mb-1.5">Standard</span>
              <input name="standard" value={formData.standard} onChange={handleChange} className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </label>

            <label className="block md:col-span-2">
              <span className="block text-xs font-semibold text-slate-300 mb-1.5">School</span>
              <input name="school" value={formData.school} onChange={handleChange} className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </label>
          </div>

          <div className="flex justify-end mt-7 pt-5 border-t border-slate-800">
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-2.5 rounded-xl shadow-glow transition text-sm">
              Save profile
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
