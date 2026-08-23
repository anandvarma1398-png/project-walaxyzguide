import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { productService } from '../../services/dataService';
import { Package, Plus, Edit, Trash2, CheckCircle, X, ExternalLink, Sparkles, Tag, DollarSign } from 'lucide-react';

export default function AddProductPage() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    image: '',
    googleDriveLink: '',
    gstPercentage: 18,
    taxPercentage: 0,
    mrp: '',
    sellingPrice: '',
    description: '',
    stock: 50,
    category: 'Study Materials'
  });

  const loadProducts = async () => {
    try {
      const list = await productService.getProducts();
      setProducts(list);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Price calculations
  const calculateFinalPrice = (sellingPrice, gst = 18, tax = 0) => {
    const sp = Number(sellingPrice) || 0;
    const gstAmt = (sp * (Number(gst) || 0)) / 100;
    const taxAmt = (sp * (Number(tax) || 0)) / 100;
    return (sp + gstAmt + taxAmt).toFixed(2);
  };

  const calculateDiscount = (mrp, sellingPrice) => {
    const m = Number(mrp) || 0;
    const s = Number(sellingPrice) || 0;
    if (m <= s || m <= 0) return 0;
    return Math.round(((m - s) / m) * 100);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await productService.addProduct(formData);
      setSuccessMessage(`Product "${formData.name}" added to marketplace successfully!`);
      setTimeout(() => setSuccessMessage(''), 4000);

      setFormData({
        name: '',
        image: '',
        googleDriveLink: '',
        gstPercentage: 18,
        taxPercentage: 0,
        mrp: '',
        sellingPrice: '',
        description: '',
        stock: 50,
        category: 'Study Materials'
      });

      setShowAddForm(false);
      loadProducts();
    } catch (err) {
      alert('Error adding product: ' + err.message);
    }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      await productService.updateProduct(editingProduct.id, editingProduct);
      setEditingProduct(null);
      setSuccessMessage('Product updated successfully!');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadProducts();
    } catch (err) {
      alert('Error updating product: ' + err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Delete this product from marketplace?')) {
      await productService.deleteProduct(id);
      setSuccessMessage('Product removed.');
      setTimeout(() => setSuccessMessage(''), 4000);
      loadProducts();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      <AdminNavigation />

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Package size={14} /> Store Catalog & Pricing Matrix
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display">Product Management</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
              Add study guides, books, and digital materials with dynamic GST, tax, and Google Drive delivery links
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-glow-emerald transition flex items-center gap-2"
          >
            {showAddForm ? <X size={16} /> : <Plus size={16} />}
            <span>{showAddForm ? 'Close Add Form' : 'Add New Product'}</span>
          </button>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-center gap-2 animate-slide-up">
            <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Add Product Form */}
        {showAddForm && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-emerald-500/30 mb-8 shadow-2xl animate-slide-up">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
                <Package size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">Add New Store Product</h3>
                <p className="text-xs text-slate-400">Configure retail pricing, tax percentage, and Drive resources</p>
              </div>
            </div>

            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Product Name */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Class 10 Science Formula Handbook & Notes"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="Study Materials">Study Materials</option>
                  <option value="Books">Books</option>
                  <option value="Digital">Digital / PDF</option>
                  <option value="Accessories">Accessories & Kits</option>
                </select>
              </div>

              {/* Product Image URL */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Product Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              {/* Stock Quantity */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              {/* Google Drive Link */}
              <div className="lg:col-span-3">
                <label className="block text-xs font-semibold text-blue-400 mb-1.5">
                  Google Drive Resource Link (Attached for authorized purchasers)
                </label>
                <input
                  type="url"
                  name="googleDriveLink"
                  value={formData.googleDriveLink}
                  onChange={handleInputChange}
                  placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-blue-500/50 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* MRP */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">MRP (Maximum Retail Price) ₹ *</label>
                <input
                  type="number"
                  name="mrp"
                  value={formData.mrp}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="e.g. 599"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              {/* Selling Price */}
              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1.5">Selling Price (Discounted) ₹ *</label>
                <input
                  type="number"
                  name="sellingPrice"
                  value={formData.sellingPrice}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="e.g. 349"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-emerald-500/50 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold"
                  required
                />
              </div>

              {/* GST % */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">GST Percentage (%) *</label>
                <input
                  type="number"
                  name="gstPercentage"
                  value={formData.gstPercentage}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              {/* Description */}
              <div className="lg:col-span-3">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Product Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Comprehensive contents list, chapters covered, practice problem count..."
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                ></textarea>
              </div>

              {/* Price Breakdown Calculation Preview */}
              <div className="lg:col-span-3 bg-slate-900/90 rounded-2xl p-4 border border-slate-800">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Pricing Matrix & Breakdown:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">MRP:</span>
                    <span className="font-bold text-white">₹{formData.mrp || 0}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Discount:</span>
                    <span className="font-bold text-red-400">{calculateDiscount(formData.mrp, formData.sellingPrice)}% OFF</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Selling Price:</span>
                    <span className="font-bold text-emerald-400">₹{formData.sellingPrice || 0}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">GST ({formData.gstPercentage}%):</span>
                    <span className="font-bold text-slate-300">
                      ₹{(((Number(formData.sellingPrice) || 0) * (Number(formData.gstPercentage) || 0)) / 100).toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Final Amount:</span>
                    <span className="font-extrabold text-blue-400 text-sm">
                      ₹{calculateFinalPrice(formData.sellingPrice, formData.gstPercentage, formData.taxPercentage)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="lg:col-span-3 flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-glow-emerald"
                >
                  Publish Product to Store
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products List Table */}
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white font-display">Store Products Directory ({products.length})</h3>
              <p className="text-xs text-slate-400 mt-0.5">Inventory levels, prices, and attached Google Drive resources</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Product</th>
                  <th className="px-5 py-3.5 font-bold">Category</th>
                  <th className="px-5 py-3.5 font-bold">MRP / Price</th>
                  <th className="px-5 py-3.5 font-bold">GST %</th>
                  <th className="px-5 py-3.5 font-bold">Final Amount</th>
                  <th className="px-5 py-3.5 font-bold">Stock</th>
                  <th className="px-5 py-3.5 text-center font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-900/50 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-xl object-cover" />
                        <div>
                          <p className="font-bold text-white">{product.name}</p>
                          {product.googleDriveLink && (
                            <span className="text-[10px] text-blue-400 flex items-center gap-1 mt-0.5">
                              <ExternalLink size={10} /> Drive Resource Attached
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-300">{product.category}</td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-emerald-400">₹{product.sellingPrice}</span>
                      <span className="text-slate-500 line-through ml-1 text-[11px]">₹{product.mrp}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">{product.gstPercentage || 18}%</td>
                    <td className="px-5 py-4 font-extrabold text-blue-400">
                      ₹{calculateFinalPrice(product.sellingPrice, product.gstPercentage, product.taxPercentage)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        product.stock > 0
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-red-500/15 text-red-400 border border-red-500/30'
                      }`}>
                        {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setEditingProduct(product)}
                          className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/40"
                          title="Edit Product"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/40"
                          title="Delete Product"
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

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-3xl border border-slate-800 shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white font-display">Edit Store Product</h3>
              <button onClick={() => setEditingProduct(null)} className="text-slate-400">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="md:col-span-2">
                <label className="block text-slate-300 font-semibold mb-1">Product Name</label>
                <input
                  type="text"
                  value={editingProduct.name || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">MRP ₹</label>
                <input
                  type="number"
                  value={editingProduct.mrp || 0}
                  onChange={(e) => setEditingProduct({ ...editingProduct, mrp: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Selling Price ₹</label>
                <input
                  type="number"
                  value={editingProduct.sellingPrice || 0}
                  onChange={(e) => setEditingProduct({ ...editingProduct, sellingPrice: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">GST %</label>
                <input
                  type="number"
                  value={editingProduct.gstPercentage || 18}
                  onChange={(e) => setEditingProduct({ ...editingProduct, gstPercentage: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Stock Quantity</label>
                <input
                  type="number"
                  value={editingProduct.stock || 0}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-slate-300 font-semibold mb-1">Google Drive Link</label>
                <input
                  type="url"
                  value={editingProduct.googleDriveLink || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, googleDriveLink: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
