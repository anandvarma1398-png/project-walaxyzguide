import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Home, BookOpen, ShoppingBag, Mail, LogOut, User, Bell, Sparkles, GraduationCap, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { announcementService } from '../services/dataService';

export default function UserNavigation() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  
  const { logout, userData } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const list = await announcementService.getActiveAnnouncements();
        setNotifications(list);
      } catch (e) {
        // ignore
      }
    };
    fetchNotices();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navItems = [
    { icon: Home, label: 'Home', path: '/user/home' },
    { icon: BookOpen, label: 'My Courses', path: '/user/courses' },
    { icon: ShoppingBag, label: 'Buy', path: '/user/store' },
    { icon: Mail, label: 'Contact', path: '/user/contact' },
    { icon: User, label: 'Profile', path: '/user/profile' },
  ];

  const studentName = userData?.studentName || userData?.displayName || userData?.name || 'Student';
  const standard = userData?.standard || 'Science';
  const rollNo = userData?.tuitionRollNumber || 'Guide Classes';

  return (
    <>
      {/* Desktop Top Header & Navigation */}
      <header className="hidden md:block bg-slate-900/90 backdrop-blur-md text-white border-b border-slate-800 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand Logo */}
            <div className="flex items-center gap-8">
              <Link to="/user/home" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
                  <GraduationCap className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold tracking-tight font-display text-white group-hover:text-blue-400 transition">
                    PROJECT WALA
                  </div>
                  <div className="text-[10px] text-blue-400 font-medium tracking-wider uppercase -mt-0.5">
                    Powered by Anand Varma
                  </div>
                </div>
              </Link>

              {/* Main Nav Links */}
              <nav className="flex items-center gap-1.5">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      }`}
                    >
                      <item.icon size={18} className={isActive ? 'text-blue-400' : 'text-slate-400'} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Action Menu: Notifications & User Profile */}
            <div className="flex items-center gap-3">
              {/* Notifications Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowProfileMenu(false);
                  }}
                  className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 relative transition"
                  title="Announcements & Notices"
                >
                  <Bell size={20} />
                  {notifications.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full ring-2 ring-slate-900 animate-pulse"></span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 glass-dropdown rounded-2xl shadow-2xl p-4 z-50 border border-slate-800 animate-slide-up">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        <Sparkles size={16} className="text-blue-400" />
                        Announcements ({notifications.length})
                      </h4>
                    </div>
                    <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                      {notifications.map((notice) => (
                        <div key={notice.id} className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 text-xs">
                          <div className="flex items-center gap-1.5 text-blue-400 font-semibold mb-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                            {notice.title || notice.type}
                          </div>
                          <p className="text-slate-300 leading-relaxed">{notice.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User Profile Trigger & Menu */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowProfileMenu(!showProfileMenu);
                    setShowNotifications(false);
                  }}
                  className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 transition"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                    {studentName.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-white truncate max-w-[120px]">{studentName}</div>
                    <div className="text-[10px] text-blue-400 font-medium">{standard} • {rollNo}</div>
                  </div>
                  <ChevronDown size={14} className="text-slate-400" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 glass-dropdown rounded-2xl shadow-2xl p-2 z-50 border border-slate-800 animate-slide-up">
                    <div className="p-3 border-b border-slate-800 mb-1">
                      <p className="text-xs font-bold text-white">{studentName}</p>
                      <p className="text-[11px] text-slate-400 truncate">{userData?.email || 'Student Account'}</p>
                    </div>

                    <button
                      onClick={() => {
                        navigate('/user/profile');
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition"
                    >
                      <User size={16} className="text-blue-400" />
                      <span>My Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        navigate('/user/contact');
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition"
                    >
                      <Mail size={16} className="text-emerald-400" />
                      <span>Help & WhatsApp Support</span>
                    </button>

                    <div className="my-1 border-t border-slate-800"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition"
                    >
                      <LogOut size={16} />
                      <span>Logout Account</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Top Bar */}
      <div className="md:hidden bg-slate-900/95 backdrop-blur-md text-white border-b border-slate-800 px-4 py-3 sticky top-0 z-50 flex items-center justify-between">
        <Link to="/user/home" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center">
            <GraduationCap className="text-white w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-tight font-display text-white">PROJECT WALA</span>
            <span className="block text-[9px] text-blue-400 font-medium">By Anand Varma</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 text-slate-300">
            {studentName.split(' ')[0]}
          </span>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar: Home | My Courses | Buy | Contact */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl text-white border-t border-slate-800/90 z-50 shadow-2xl">
        <div className="flex justify-around items-center h-16 px-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex-1 flex flex-col items-center justify-center h-full transition-all relative ${
                  isActive ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 w-8 h-0.5 bg-blue-500 rounded-full"></span>
                )}
                <item.icon size={20} className={isActive ? 'text-blue-400 stroke-[2.5]' : 'stroke-[1.75]'} />
                <span className="text-[10px] mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
