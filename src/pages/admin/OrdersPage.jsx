import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { orderService } from '../../services/dataService';
import { ShoppingCart, Search, Filter, CheckCircle2, Clock, Truck, Package, X, Eye, Phone, MapPin } from 'lucide-react';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const statuses = ['All', 'Pending Order', 'Confirmed', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const loadOrders = async () => {
    try {
      const list = await orderService.getOrders();
      setOrders(list);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setSuccessMessage(`Order ${orderId} updated to "${newStatus}"!`);
      setTimeout(() => setSuccessMessage(''), 4000);
      loadOrders();
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const filteredOrders = orders.filter(o => {
    const cust = o.customerName || '';
    const phone = o.phone || '';
    const id = o.id || '';
    const matchesSearch = 
      cust.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phone.includes(searchTerm) ||
      id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
      case 'Out for Delivery':
        return 'bg-purple-500/15 text-purple-400 border border-purple-500/30';
      case 'Confirmed':
      case 'Processing':
        return 'bg-blue-500/15 text-blue-400 border border-blue-500/30';
      case 'Cancelled':
        return 'bg-red-500/15 text-red-400 border border-red-500/30';
      default:
        return 'bg-amber-500/15 text-amber-400 border border-amber-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">
            <ShoppingCart size={14} /> E-Commerce Order Fulfillment
          </div>
          <h1 className="text-3xl font-extrabold text-white font-display">Orders Management</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Process student study material orders, track statuses, and manage deliveries
          </p>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-center gap-2 animate-slide-up">
            <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Filters & Search */}
        <div className="glass-panel rounded-3xl p-5 mb-8 border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search size={16} />
              </div>
              <input
                type="text"
                placeholder="Search by order ID, customer name, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-xs text-slate-400 mr-2 flex items-center gap-1">
              <Filter size={14} /> Status:
            </span>
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  statusFilter === st
                    ? 'bg-blue-600 text-white shadow-glow'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Order ID</th>
                  <th className="px-5 py-3.5 font-bold">Customer Details</th>
                  <th className="px-5 py-3.5 font-bold">Order Date</th>
                  <th className="px-5 py-3.5 font-bold">Items Ordered</th>
                  <th className="px-5 py-3.5 font-bold">Total Amount</th>
                  <th className="px-5 py-3.5 font-bold">Update Status</th>
                  <th className="px-5 py-3.5 text-center font-bold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-900/50 transition">
                    <td className="px-5 py-4 font-bold text-blue-400">{order.id}</td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-white">{order.customerName}</p>
                      <p className="text-[11px] text-slate-400">{order.phone}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      {order.createdAt ? order.createdAt.split('T')[0] : 'Today'}
                    </td>
                    <td className="px-5 py-4 text-slate-300 max-w-xs truncate">
                      {Array.isArray(order.items)
                        ? order.items.map(i => `${i.name} (x${i.quantity || 1})`).join(', ')
                        : '1 item'}
                    </td>
                    <td className="px-5 py-4 font-extrabold text-emerald-400">₹{order.total}</td>
                    <td className="px-5 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold cursor-pointer bg-slate-900 border focus:outline-none ${getStatusBadge(order.status)}`}
                      >
                        <option value="Pending Order">Pending Order</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                        title="View Full Order Summary"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <ShoppingCart size={40} className="text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No orders found</p>
            </div>
          )}
        </div>
      </main>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl border border-slate-800 shadow-2xl p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Order Invoice Details</span>
                <h3 className="text-xl font-bold text-white font-display mt-0.5">Order {selectedOrder.id}</h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400">
                <X size={18} />
              </button>
            </div>

            <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-3 mb-5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Customer Name:</span>
                <span className="font-bold text-white">{selectedOrder.customerName}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Phone Number:</span>
                <span className="font-semibold text-white">{selectedOrder.phone}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Delivery Address:</span>
                <span className="font-semibold text-slate-200 text-right max-w-[220px]">{selectedOrder.deliveryAddress}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Payment Mode:</span>
                <span className="font-semibold text-blue-400">{selectedOrder.paymentMode || 'Cash on Delivery'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Current Status:</span>
                <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${getStatusBadge(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </div>
            </div>

            {/* Items Breakdown */}
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Items Purchased</h4>
            <div className="space-y-2 mb-6">
              {Array.isArray(selectedOrder.items) && selectedOrder.items.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="text-[11px] text-slate-400">Qty: {item.quantity || 1} • ₹{item.sellingPrice || item.price} each</p>
                  </div>
                  <span className="font-bold text-emerald-400">
                    ₹{(Number(item.sellingPrice || item.price) * (item.quantity || 1)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Grand Total */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between items-center text-sm font-bold mb-6">
              <span className="text-white">Grand Total:</span>
              <span className="text-emerald-400 text-base">₹{selectedOrder.total}</span>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full py-2.5 bg-slate-800 text-slate-200 text-xs font-bold rounded-xl"
            >
              Close Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
