import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { customerService } from '../../services/dataService';
import { Users, Search, ShoppingBag, DollarSign, Calendar, Sparkles } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const list = await customerService.getCustomers();
        setCustomers(list);
      } catch (e) {
        console.error(e);
      }
    };
    loadCustomers();
  }, []);

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  const totalRevenue = customers.reduce((sum, c) => {
    const val = parseFloat(c.totalSpent.replace('₹', '')) || 0;
    return sum + val;
  }, 0);

  const totalOrders = customers.reduce((sum, c) => sum + (c.orders || 0), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Users size={14} /> Student Customer Directory
          </div>
          <h1 className="text-3xl font-extrabold text-white font-display">Customer Management</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Monitor student customer purchasing history, lifetime spend, and account engagement
          </p>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Customers</p>
            <p className="text-2xl font-extrabold text-white mt-1 font-display">{customers.length}</p>
          </div>
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Orders Placed</p>
            <p className="text-2xl font-extrabold text-blue-400 mt-1 font-display">{totalOrders}</p>
          </div>
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Gross Spend</p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-1 font-display">₹{totalRevenue.toFixed(2)}</p>
          </div>
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Order Value</p>
            <p className="text-2xl font-extrabold text-purple-400 mt-1 font-display">
              ₹{(totalRevenue / (totalOrders || 1)).toFixed(2)}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="glass-panel rounded-2xl p-4 mb-6 border border-slate-800 flex justify-between items-center">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search by student customer name, email, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Customers Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Customer Name</th>
                  <th className="px-5 py-3.5 font-bold">Phone Number</th>
                  <th className="px-5 py-3.5 font-bold">Email Address</th>
                  <th className="px-5 py-3.5 font-bold">Orders Count</th>
                  <th className="px-5 py-3.5 font-bold">Total Purchases</th>
                  <th className="px-5 py-3.5 font-bold">Last Order Date</th>
                  <th className="px-5 py-3.5 font-bold">Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-900/50 transition">
                    <td className="px-5 py-4 font-bold text-white">{customer.name}</td>
                    <td className="px-5 py-4 text-slate-300">{customer.phone}</td>
                    <td className="px-5 py-4 text-slate-400">{customer.email}</td>
                    <td className="px-5 py-4 font-bold text-blue-400">{customer.orders} orders</td>
                    <td className="px-5 py-4 font-bold text-emerald-400">{customer.totalSpent}</td>
                    <td className="px-5 py-4 text-slate-400">{customer.lastOrder}</td>
                    <td className="px-5 py-4">
                      <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-full font-bold text-[10px] capitalize">
                        {customer.status || 'active'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <Users size={40} className="text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No customers found</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
