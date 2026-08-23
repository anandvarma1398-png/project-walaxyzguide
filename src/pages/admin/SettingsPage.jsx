import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { settingsService, announcementService } from '../../services/dataService';
import { Settings, Save, Sparkles, Plus, Trash2, Power, Edit, RotateCcw, CheckCircle, Bell } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    companyName: 'PROJECT WALA',
    tagline: 'Learn & Shop Online',
    poweredBy: 'Anand Varma',
    tuitionName: 'Guide Classes',
    whatsappNumber: '919657060806',
    supportEmail: 'support@projectwala.com',
    address: 'Guide Classes Center, Near City Tower, India',
    defaultGST: 18,
    defaultTax: 0,
    maintenanceMode: false,
    emailNotifications: true,
    smsNotifications: false
  });

  const [announcements, setAnnouncements] = useState([]);
  const [saved, setSaved] = useState(false);
  const [showAddThought, setShowAddThought] = useState(false);
  const [newThought, setNewThought] = useState({
    title: 'Daily Motivation',
    message: '',
    type: 'Thought',
    active: true
  });

  const loadData = async () => {
    try {
      const currentSettings = settingsService.getSettings();
      if (currentSettings) setSettings(currentSettings);

      const list = await announcementService.getAnnouncements();
      setAnnouncements(list);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    settingsService.saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAddThoughtSubmit = async (e) => {
    e.preventDefault();
    if (!newThought.message.trim()) return;

    await announcementService.addAnnouncement(newThought);
    setNewThought({
      title: 'Daily Motivation',
      message: '',
      type: 'Thought',
      active: true
    });
    setShowAddThought(false);
    loadData();
  };

  const handleToggleThought = async (id) => {
    await announcementService.toggleAnnouncement(id);
    loadData();
  };

  const handleDeleteThought = async (id) => {
    await announcementService.deleteAnnouncement(id);
    loadData();
  };

  const handleResetDemoData = () => {
    if (window.confirm('Reset all demo data (courses, videos, students, products, orders, announcements) to defaults?')) {
      settingsService.resetAllData();
      alert('Platform database reset to initial seed values.');
      loadData();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Settings size={14} /> System Configuration & Thoughts Manager
          </div>
          <h1 className="text-3xl font-extrabold text-white font-display">Platform Settings</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Configure branding, WhatsApp integrations, tax defaults, and home announcement slider ticker
          </p>
        </div>

        {/* Success Alert */}
        {saved && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-center gap-2 animate-slide-up">
            <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
            <span>Settings saved and synchronized successfully!</span>
          </div>
        )}

        {/* Section 1: Announcements & Motivational Thoughts Manager */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/30 mb-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <Bell size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">
                  Home Thought Slider & Announcements Manager
                </h3>
                <p className="text-xs text-slate-400">
                  Manage the scrolling thought ticker shown on student dashboards
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAddThought(!showAddThought)}
              className="self-start sm:self-auto bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-glow transition flex items-center gap-1.5"
            >
              <Plus size={16} />
              <span>{showAddThought ? 'Cancel' : 'Add Thought / Notice'}</span>
            </button>
          </div>

          {/* Add Thought Form */}
          {showAddThought && (
            <form onSubmit={handleAddThoughtSubmit} className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 mb-6 space-y-4 text-xs animate-slide-up">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Title / Headline *</label>
                  <input
                    type="text"
                    value={newThought.title}
                    onChange={(e) => setNewThought({ ...newThought, title: e.target.value })}
                    placeholder="e.g. Daily Motivation or Guide Classes Notice"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Type</label>
                  <select
                    value={newThought.type}
                    onChange={(e) => setNewThought({ ...newThought, type: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                  >
                    <option value="Thought">Motivational Thought</option>
                    <option value="Notice">Important Notice</option>
                    <option value="Announcement">Special Announcement</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Message / Thought Text *</label>
                <textarea
                  value={newThought.message}
                  onChange={(e) => setNewThought({ ...newThought, message: e.target.value })}
                  placeholder="e.g. Believe in yourself and keep learning. Consistency is key!"
                  rows="2"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                  required
                ></textarea>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddThought(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-glow"
                >
                  Publish to Home
                </button>
              </div>
            </form>
          )}

          {/* List of Active Thoughts */}
          <div className="space-y-3">
            {announcements.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-4 text-xs"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-blue-400">{item.title}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                      {item.type || 'Thought'}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.active !== false ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {item.active !== false ? 'Active on Home' : 'Disabled'}
                    </span>
                  </div>
                  <p className="text-slate-300 italic">"{item.message}"</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleThought(item.id)}
                    className={`p-2 rounded-xl transition ${
                      item.active !== false
                        ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                    title="Toggle Active on Student Home"
                  >
                    <Power size={14} />
                  </button>
                  <button
                    onClick={() => handleDeleteThought(item.id)}
                    className="p-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30"
                    title="Delete Thought"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Platform Settings Form */}
        <form onSubmit={handleSaveSettings} className="space-y-8">
          {/* Company Branding */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <h2 className="text-lg font-bold text-white font-display mb-6 pb-3 border-b border-slate-800">
              Company Branding & Identity
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Website / Platform Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={settings.companyName}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Powered By Branding</label>
                <input
                  type="text"
                  name="poweredBy"
                  value={settings.poweredBy}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Tuition / Academy Name</label>
                <input
                  type="text"
                  name="tuitionName"
                  value={settings.tuitionName}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Support Email</label>
                <input
                  type="email"
                  name="supportEmail"
                  value={settings.supportEmail}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-slate-300 font-semibold mb-1.5">
                  WhatsApp Support Number (without +, with 91 country code) *
                </label>
                <input
                  type="tel"
                  name="whatsappNumber"
                  value={settings.whatsappNumber}
                  onChange={handleChange}
                  placeholder="e.g. 919876543210"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>
            </div>
          </div>

          {/* Tax & Pricing Defaults */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <h2 className="text-lg font-bold text-white font-display mb-6 pb-3 border-b border-slate-800">
              Default GST & Marketplace Rates
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Default GST Percentage (%)</label>
                <input
                  type="number"
                  name="defaultGST"
                  value={settings.defaultGST}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Additional Tax (%)</label>
                <input
                  type="number"
                  name="defaultTax"
                  value={settings.defaultTax}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <button
              type="button"
              onClick={handleResetDemoData}
              className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1.5 py-2 px-3 rounded-xl bg-red-500/10 border border-red-500/30 transition"
            >
              <RotateCcw size={14} />
              <span>Reset All Demo Data to Defaults</span>
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl shadow-glow transition flex items-center gap-2 text-xs"
            >
              <Save size={16} />
              <span>Save System Settings</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
