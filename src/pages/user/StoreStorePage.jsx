import React, { useState, useEffect } from 'react';
import UserNavigation from '../../components/UserNavigation';
import { useAuth } from '../../context/AuthContext';
import { productService, orderService } from '../../services/dataService';
import { generateWhatsAppMessage, generateWhatsAppLink, getWhatsAppNumber } from '../../utils/whatsapp';
import { 
  ShoppingBag, Star, Search, Filter, ShoppingCart, 
  Trash2, Plus, Minus, CheckCircle, ArrowRight, X, 
  Sparkles, ExternalLink, ShieldCheck, Tag, Heart, FileText, CheckCircle2
} from 'lucide-react';

export default function StoreStorePage() {
  const { userData } = useAuth();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Cart state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('Tuition Center Pickup (Guide Classes)');
  const [paymentMode, setPaymentMode] = useState('Cash on Delivery');
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const list = await productService.getProducts();
        setProducts(list);
      } catch (e) {
        console.error('Error fetching products:', e);
      }
    };
    fetchProducts();

    // Load saved cart
    try {
      const savedCart = localStorage.getItem('projectwala_cart');
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch (e) {}
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('projectwala_cart', JSON.stringify(newCart));
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    let updated;
    if (existing) {
      updated = cart.map(item =>
        item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      );
    } else {
      updated = [...cart, { ...product, quantity: 1 }];
    }
    saveCart(updated);
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, delta) => {
    const updated = cart.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, (item.quantity || 1) + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCart(updated);
  };

  const removeFromCart = (productId) => {
    const updated = cart.filter(item => item.id !== productId);
    saveCart(updated);
  };

  // Price & Tax calculations
  const calculateFinalPrice = (sellingPrice, gst = 18, tax = 0) => {
    const sp = Number(sellingPrice) || 0;
    const gstAmt = (sp * (Number(gst) || 0)) / 100;
    const taxAmt = (sp * (Number(tax) || 0)) / 100;
    return (sp + gstAmt + taxAmt).toFixed(2);
  };

  const subtotal = cart.reduce((sum, item) => sum + (Number(item.sellingPrice) * (item.quantity || 1)), 0);
  const totalGst = cart.reduce((sum, item) => {
    const gstRate = Number(item.gstPercentage) || 18;
    return sum + (((Number(item.sellingPrice) * gstRate) / 100) * (item.quantity || 1));
  }, 0);
  const grandTotal = (subtotal + totalGst).toFixed(2);

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const studentName = userData?.studentName || userData?.name || 'Student Customer';
    const phone = userData?.phone || '9876543210';
    const email = userData?.email || 'student@projectwala.com';

    const orderData = {
      customerId: userData?.id || 'guest',
      customerName: studentName,
      phone,
      email,
      deliveryAddress,
      paymentMode,
      items: cart,
      subtotal,
      gstAmount: totalGst,
      total: Number(grandTotal),
      status: 'Pending Order',
      createdAt: new Date().toISOString()
    };

    try {
      const created = await orderService.createOrder(orderData);
      setPlacedOrder(created);
      saveCart([]); // clear cart
      setIsCheckingOut(false);
    } catch (err) {
      alert('Order failed: ' + err.message);
    }
  };

  const handleOpenOrderWhatsApp = () => {
    if (!placedOrder) return;
    const msg = generateWhatsAppMessage({
      type: 'order',
      orderId: placedOrder.id,
      name: placedOrder.customerName,
      phone: placedOrder.phone,
      address: placedOrder.deliveryAddress,
      paymentMode: placedOrder.paymentMode,
      items: placedOrder.items,
      total: placedOrder.total
    });
    const link = generateWhatsAppLink(getWhatsAppNumber(), msg);
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 md:pb-12 selection:bg-blue-600 selection:text-white">
      <UserNavigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Header & Cart Trigger */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1.5">
              <Sparkles size={14} /> Student Marketplace & Bookstore
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white font-display">Study Materials & Kits</h1>
            <p className="text-slate-400 text-sm mt-0.5">
              Official revision booklets, solved numerical banks, and educational supplies by Guide Classes
            </p>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="self-start sm:self-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-2xl shadow-glow transition flex items-center gap-2 text-sm font-semibold relative"
          >
            <ShoppingCart size={18} />
            <span>My Cart ({cart.reduce((s, i) => s + (i.quantity || 1), 0)})</span>
            {cart.length > 0 && (
              <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping absolute -top-1 -right-1" />
            )}
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="glass-panel rounded-2xl p-4 mb-8 border border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search by topic, formula book, category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {['All', 'Study Materials', 'Books', 'Digital', 'Accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-glow'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const discount = product.mrp > product.sellingPrice
              ? Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100)
              : 0;

            const finalPrice = calculateFinalPrice(product.sellingPrice, product.gstPercentage, product.taxPercentage);

            return (
              <div
                key={product.id}
                className="glass-card rounded-3xl overflow-hidden border border-slate-800/80 hover:border-blue-500/40 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                {/* Product Image */}
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-blue-400 text-xs font-bold px-3 py-1 rounded-lg border border-slate-700">
                    {product.category}
                  </span>

                  {/* Discount Badge */}
                  {discount > 0 && (
                    <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-lg">
                      {discount}% OFF
                    </span>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Rating */}
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex items-center text-amber-400">
                        <Star size={14} className="fill-amber-400" />
                        <span className="text-xs font-bold ml-1 text-slate-200">{product.rating || 4.8}</span>
                      </div>
                      <span className="text-slate-500 text-[11px]">•</span>
                      <span className="text-[11px] text-slate-400">Guide Verified</span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition font-display mb-1.5 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {product.description}
                    </p>
                  </div>

                  {/* Price Breakdown Card */}
                  <div className="space-y-3 pt-3 border-t border-slate-800/80">
                    <div className="bg-slate-900/80 rounded-2xl p-3 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-extrabold text-emerald-400">₹{product.sellingPrice}</span>
                          {product.mrp && (
                            <span className="text-xs text-slate-500 line-through">₹{product.mrp}</span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          + GST ({product.gstPercentage || 18}%) = <strong className="text-slate-200">₹{finalPrice}</strong>
                        </div>
                      </div>

                      <div className="text-right">
                        {product.stock > 0 ? (
                          <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            In Stock ({product.stock})
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                            Sold Out
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-1.5"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.stock <= 0}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 text-white font-semibold py-2.5 px-3 rounded-xl shadow-glow transition flex items-center justify-center gap-1.5 text-xs"
                      >
                        <ShoppingCart size={16} />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 glass-panel rounded-3xl border border-slate-800">
            <ShoppingBag size={48} className="text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No Products Match Your Search</h3>
            <p className="text-xs text-slate-400">Try changing your search term or category filter.</p>
          </div>
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border border-slate-800 shadow-2xl p-6 md:p-8 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{selectedProduct.category}</span>
                <h2 className="text-2xl font-bold text-white mt-1 font-display">{selectedProduct.name}</h2>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 h-60">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description & Details</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{selectedProduct.description}</p>
                  
                  {selectedProduct.googleDriveLink && (
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl mb-4 text-xs text-blue-300 flex items-center gap-2">
                      <FileText size={16} className="text-blue-400 flex-shrink-0" />
                      <span>Includes Digital PDF / Google Drive access upon purchase.</span>
                    </div>
                  )}
                </div>

                <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>MRP (Max Retail Price):</span>
                    <span className="line-through">₹{selectedProduct.mrp}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-bold text-sm">
                    <span>Discounted Selling Price:</span>
                    <span>₹{selectedProduct.sellingPrice}</span>
                  </div>
                  <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-800">
                    <span>GST ({selectedProduct.gstPercentage || 18}%):</span>
                    <span>₹{((selectedProduct.sellingPrice * (selectedProduct.gstPercentage || 18)) / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white font-extrabold text-base pt-1 border-t border-slate-800">
                    <span>Final Amount:</span>
                    <span className="text-blue-400">
                      ₹{calculateFinalPrice(selectedProduct.sellingPrice, selectedProduct.gstPercentage, selectedProduct.taxPercentage)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-glow transition flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingCart size={18} />
                <span>Add to Shopping Cart</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-in Shopping Cart & Checkout Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="glass-panel w-full max-w-md h-full border-l border-slate-800 shadow-2xl p-6 flex flex-col justify-between animate-fade-in overflow-y-auto">
            <div>
              {/* Cart Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="text-blue-400" size={20} />
                  <h3 className="text-lg font-bold text-white font-display">Shopping Cart</h3>
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-semibold">
                    {cart.reduce((s, i) => s + (i.quantity || 1), 0)} items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Cart Items List */}
              {cart.length > 0 ? (
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 text-xs"
                    >
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white truncate">{item.name}</p>
                        <p className="text-emerald-400 font-semibold mt-0.5">₹{item.sellingPrice} each</p>
                      </div>

                      {/* Quantity buttons */}
                      <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-bold text-white px-1">{item.quantity || 1}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-300 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <ShoppingCart size={40} className="text-slate-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">Your cart is empty</p>
                  <p className="text-xs text-slate-500 mt-1">Browse study materials and click Add to Cart</p>
                </div>
              )}

              {/* Checkout Form */}
              {cart.length > 0 && isCheckingOut && (
                <form onSubmit={handlePlaceOrder} className="space-y-3.5 mb-6 pt-4 border-t border-slate-800 animate-slide-up">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Delivery & Checkout Information
                  </h4>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Delivery Address / Pickup Point *
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Enter student home address or center pickup"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Payment Mode
                    </label>
                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                      <option value="Cash on Delivery">Cash on Delivery / Center Pay</option>
                      <option value="UPI / QR Scan">UPI / QR Scan</option>
                      <option value="Direct WhatsApp Order">Direct WhatsApp Confirmation</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold py-3 px-4 rounded-xl shadow-glow-emerald transition flex items-center justify-center gap-2 text-xs mt-3"
                  >
                    <CheckCircle2 size={16} />
                    <span>Confirm & Place Order (₹{grandTotal})</span>
                  </button>
                </form>
              )}
            </div>

            {/* Bottom Total & Triggers */}
            {cart.length > 0 && !isCheckingOut && (
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>GST (Estimated):</span>
                    <span>₹{totalGst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white font-extrabold text-base pt-1 border-t border-slate-800">
                    <span>Total Amount:</span>
                    <span className="text-emerald-400">₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsCheckingOut(true)}
                  className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-glow transition flex items-center justify-center gap-2 text-sm"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Order Success & WhatsApp Order Confirmation Modal */}
      {placedOrder && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 text-center animate-slide-up">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
              <CheckCircle size={36} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-1 font-display">Order Placed Successfully!</h2>
            <p className="text-xs text-slate-300 mb-4">
              Order ID: <strong className="text-blue-400">{placedOrder.id}</strong> • Total: <strong className="text-emerald-400">₹{placedOrder.total}</strong>
            </p>

            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Your order has been recorded in Guide Classes order management. Send the one-click WhatsApp confirmation ticket to Anand Varma for instant fulfillment.
            </p>

            <button
              onClick={handleOpenOrderWhatsApp}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-glow-emerald transition flex items-center justify-center gap-2 mb-3 text-sm"
            >
              <span>Send Order Confirmation on WhatsApp</span>
            </button>

            <button
              onClick={() => {
                setPlacedOrder(null);
                setIsCartOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
