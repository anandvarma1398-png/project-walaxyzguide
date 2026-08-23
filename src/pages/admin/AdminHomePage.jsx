import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavigation from '../../components/AdminNavigation';
import { 
  studentService, courseService, videoService, 
  productService, orderService, customerService 
} from '../../services/dataService';
import { 
  Users, BookOpen, Video, Package, ShoppingCart, 
  CheckCircle2, Clock, DollarSign, ArrowUpRight, 
  PlusCircle, UserPlus, TrendingUp, BarChart3, Sparkles, Activity
} from 'lucide-react';

export default function AdminHomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    totalCourses: 0,
    totalVideos: 0,
    totalProducts: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    totalCustomers: 0,
    totalRevenue: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [students, courses, videos, products, orders, customers] = await Promise.all([
          studentService.getStudents(),
          courseService.getCourses(),
          videoService.getVideos(),
          productService.getProducts(),
          orderService.getOrders(),
          customerService.getCustomers()
        ]);

        const activeStds = students.filter(s => s.status !== 'inactive').length;
        const pendingOrds = orders.filter(o => o.status === 'Pending Order' || o.status === 'Processing').length;
        const deliveredOrds = orders.filter(o => o.status === 'Delivered').length;
        const revenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

        setStats({
          totalStudents: students.length,
          activeStudents: activeStds,
          totalCourses: courses.length,
          totalVideos: videos.length,
          totalProducts: products.length,
          pendingOrders: pendingOrds,
          deliveredOrders: deliveredOrds,
          totalCustomers: customers.length || students.length,
          totalRevenue: revenue
        });

        setRecentOrders(orders.slice(0, 5));
      } catch (e) {
        console.error('Error loading admin dashboard stats:', e);
      }
    };

    loadDashboardData();
  }, []);

  const statCards = [
    { label: 'Total Students', value: stats.totalStudents, change: 'Enrolled in Guide Classes', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
    { label: 'Active Students', value: stats.activeStudents, change: `${Math.round((stats.activeStudents / (stats.totalStudents || 1)) * 100)}% Active Ratio`, icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' },
    { label: 'Total Courses', value: stats.totalCourses, change: 'Science & Specialized Batches', icon: BookOpen, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
    { label: 'Total Videos', value: stats.totalVideos, change: 'Google Video Link Lessons', icon: Video, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/30' },
    { label: 'Total Products', value: stats.totalProducts, change: 'Store Materials & Books', icon: Package, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' },
    { label: 'Pending Orders', value: stats.pendingOrders, change: 'Requires Processing', icon: Clock, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' },
    { label: 'Delivered Orders', value: stats.deliveredOrders, change: 'Successfully Handed Over', icon: CheckCircle2, color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/30' },
    { label: 'Total Customers', value: stats.totalCustomers, change: 'Platform Student Base', icon: TrendingUp, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider mb-1.5">
              <Sparkles size={14} /> Master Administrator Dashboard
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display">System Overview & Analytics</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
              PROJECT WALA • Powered by Anand Varma • Guide Classes
            </p>
          </div>

          {/* Quick Action Shortcuts */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => navigate('/admin/add-student')}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-glow transition flex items-center gap-1.5"
            >
              <UserPlus size={16} />
              <span>Add Student</span>
            </button>
            <button
              onClick={() => navigate('/admin/add-video')}
              className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-glow-purple transition flex items-center gap-1.5"
            >
              <PlusCircle size={16} />
              <span>Add Video</span>
            </button>
            <button
              onClick={() => navigate('/admin/add-product')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-glow-emerald transition flex items-center gap-1.5"
            >
              <Package size={16} />
              <span>Add Product</span>
            </button>
          </div>
        </div>

        {/* 8 Statistics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 border border-slate-800 shadow-xl hover:border-slate-700 transition"
            >
              <div className="flex justify-between items-start mb-3">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{card.label}</p>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${card.bg}`}>
                  <card.icon size={18} className={card.color} />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-white mb-1 font-display">{card.value}</p>
              <p className="text-[11px] text-slate-500 font-medium">{card.change}</p>
            </div>
          ))}
        </div>

        {/* Dynamic Charts & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Revenue & Growth Trend (2 columns) */}
          <div className="lg:col-span-2 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                  <BarChart3 className="text-blue-400" size={20} />
                  Revenue & Sales Analytics
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Total Generated: ₹{stats.totalRevenue.toFixed(2)}</p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                +18.4% This Month
              </span>
            </div>

            {/* Visual Bar Chart */}
            <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-slate-800">
              {[
                { week: 'Week 1', height: '45%', val: '₹1.8k' },
                { week: 'Week 2', height: '70%', val: '₹3.2k' },
                { week: 'Week 3', height: '55%', val: '₹2.4k' },
                { week: 'Week 4', height: '90%', val: '₹4.5k' },
                { week: 'Week 5', height: '65%', val: '₹2.9k' },
                { week: 'Week 6', height: '85%', val: '₹4.1k' },
              ].map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] text-blue-400 font-bold opacity-0 group-hover:opacity-100 transition">
                    {bar.val}
                  </span>
                  <div
                    className="w-full bg-gradient-to-t from-blue-700 via-blue-500 to-indigo-400 rounded-xl transition-all duration-500 group-hover:shadow-glow"
                    style={{ height: bar.height }}
                  />
                  <span className="text-[10px] text-slate-400 font-medium">{bar.week}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-xs text-slate-400 pt-4">
              <span>Class 10 & 11 Study Materials highest demand</span>
              <span>Guide Classes E-Commerce Engine</span>
            </div>
          </div>

          {/* Order Status Distribution (1 column) */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white font-display mb-4 flex items-center gap-2">
                <ShoppingCart className="text-purple-400" size={20} />
                Order Status Pipeline
              </h3>

              <div className="space-y-4">
                {[
                  { label: 'Delivered', count: stats.deliveredOrders, color: 'bg-emerald-500', barBg: 'bg-emerald-500/20' },
                  { label: 'Out for Delivery', count: 1, color: 'bg-purple-500', barBg: 'bg-purple-500/20' },
                  { label: 'Processing', count: stats.pendingOrders, color: 'bg-blue-500', barBg: 'bg-blue-500/20' },
                  { label: 'Pending Order', count: 1, color: 'bg-amber-500', barBg: 'bg-amber-500/20' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="text-white font-bold">{item.count} Orders</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div className={`${item.color} h-full rounded-full`} style={{ width: `${Math.min(100, item.count * 30 + 10)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate('/admin/orders')}
              className="mt-6 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <span>Manage All Customer Orders</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Recent Orders Overview */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white font-display">Recent Customer Orders</h3>
              <p className="text-xs text-slate-400 mt-0.5">Real-time marketplace transactions and status updates</p>
            </div>
            <button
              onClick={() => navigate('/admin/orders')}
              className="text-xs font-bold text-blue-400 hover:text-blue-300 transition"
            >
              View All Orders →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3.5 font-bold">Order ID</th>
                  <th className="px-6 py-3.5 font-bold">Customer Name</th>
                  <th className="px-6 py-3.5 font-bold">Phone Number</th>
                  <th className="px-6 py-3.5 font-bold">Total Amount</th>
                  <th className="px-6 py-3.5 font-bold">Payment Mode</th>
                  <th className="px-6 py-3.5 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {recentOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-900/50 transition">
                    <td className="px-6 py-4 font-bold text-blue-400">{ord.id}</td>
                    <td className="px-6 py-4 font-semibold text-white">{ord.customerName}</td>
                    <td className="px-6 py-4 text-slate-400">{ord.phone}</td>
                    <td className="px-6 py-4 font-bold text-emerald-400">₹{ord.total}</td>
                    <td className="px-6 py-4 text-slate-300">{ord.paymentMode}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        ord.status === 'Delivered'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : ord.status === 'Out for Delivery'
                          ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                          : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
