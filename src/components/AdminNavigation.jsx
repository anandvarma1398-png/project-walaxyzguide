import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, UserPlus, Users, Video, PlusCircle, 
  BookOpen, Package, ShoppingCart, Settings, LogOut, 
  ShieldAlert, Menu, X, ChevronRight, GraduationCap, BellRing
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminNavigation() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/admin/login');
    } catch (e) {
      console.error(e);
    }
  };

  const adminNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard Home', path: '/admin/home' },
    { icon: UserPlus, label: 'Add Student', path: '/admin/add-student' },
    { icon: Users, label: 'Students List', path: '/admin/students' },
    { icon: PlusCircle, label: 'Add Course Video', path: '/admin/add-video' },
    { icon: BookOpen, label: 'Courses Manager', path: '/admin/courses' },
    { icon: Package, label: 'Add / Edit Products', path: '/admin/add-product' },
    { icon: ShoppingCart, label: 'Orders Management', path: '/admin/orders' },
    { icon: Users, label: 'Customer Directory', path: '/admin/customers' },
    { icon: Settings, label: 'Platform Settings', path: '/admin/settings' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 h-screen fixed top-0 left-0 z-40 text-slate-100 shadow-2xl">
        {/* Sidebar Header */}
        <div className="p-5 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center text-white shadow-lg flex-shrink-0">
            <GraduationCap size={22} />
          </div>
          <div>
            <div className="text-base font-extrabold tracking-tight font-display text-white">PROJECT WALA</div>
            <div className="text-[10px] text-red-400 font-bold uppercase tracking-wider">Admin Control Panel</div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {adminNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                  isActive
                    ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} className={isActive ? 'text-red-400' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight size={14} className="text-red-400" />}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Bottom: Admin info & Logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60">
          <div className="flex items-center justify-between mb-3 px-1">
            <div>
              <p className="text-xs font-bold text-white">ANAND VARMA</p>
              <p className="text-[10px] text-slate-400">Master Administrator</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/30 transition"
          >
            <LogOut size={16} />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header for Admin */}
      <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300"
          >
            {mobileDrawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div>
            <span className="text-sm font-extrabold text-white font-display">ADMIN PANEL</span>
            <span className="block text-[9px] text-red-400 font-bold uppercase">PROJECT WALA</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30"
          title="Logout"
        >
          <LogOut size={16} />
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileDrawerOpen && (
        <div className="md:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex">
          <div className="w-72 bg-slate-900 h-full p-4 flex flex-col justify-between animate-fade-in border-r border-slate-800">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <span className="text-sm font-bold text-white">Navigation</span>
                <button onClick={() => setMobileDrawerOpen(false)} className="text-slate-400">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-1">
                {adminNavItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                      location.pathname === item.path
                        ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold transition"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileDrawerOpen(false)} />
        </div>
      )}
    </>
  );
}
