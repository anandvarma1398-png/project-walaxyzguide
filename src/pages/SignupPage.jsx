import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generateWhatsAppMessage, generateWhatsAppLink, isValidPhoneNumber, isValidEmail, getWhatsAppNumber } from '../utils/whatsapp';
import { User, Phone, Mail, MessageCircle, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, GraduationCap, Sparkles } from 'lucide-react';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    // Form Validations
    if (!formData.name.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!isValidPhoneNumber(formData.phone)) {
      setError('Please enter a valid 10-digit mobile number (e.g. 9876543210)');
      return;
    }
    if (!isValidEmail(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      // Auto-generate student username & password
      const tempPassword = 'password123';
      await signup(formData.email, tempPassword, formData.name, formData.phone);
      
      setSubmittedData({
        name: formData.name,
        phone: formData.phone,
        email: formData.email
      });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenWhatsApp = () => {
    if (!submittedData) return;
    const msg = generateWhatsAppMessage({
      type: 'registration',
      name: submittedData.name,
      phone: submittedData.phone,
      email: submittedData.email
    });
    const link = generateWhatsAppLink(getWhatsAppNumber(), msg);
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 shadow-glow-emerald mb-4">
            <GraduationCap className="text-white w-9 h-9" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white font-display">
            PROJECT WALA
          </h1>
          <p className="text-sm font-medium text-emerald-400 mt-1 flex items-center justify-center gap-1.5">
            <Sparkles size={14} /> Guide Classes • Powered by Anand Varma
          </p>
        </div>

        {/* Card Content */}
        <div className="glass-panel rounded-2xl p-8 shadow-2xl border border-slate-800 backdrop-blur-xl">
          {submittedData ? (
            /* Success State with WhatsApp Integration */
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
                <CheckCircle2 size={36} />
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">Account Created!</h2>
              <p className="text-sm text-slate-300 mb-6">
                Your student profile has been registered. Connect directly with <strong>Anand Varma</strong> on WhatsApp to activate your course batches.
              </p>

              {/* Summary Box */}
              <div className="bg-slate-900/90 rounded-xl p-4 mb-6 border border-slate-800 text-left space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Student Name:</span>
                  <span className="font-semibold text-white">{submittedData.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Phone Number:</span>
                  <span className="font-semibold text-white">{submittedData.phone}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Email Address:</span>
                  <span className="font-semibold text-white">{submittedData.email}</span>
                </div>
              </div>

              {/* WhatsApp Message Preview */}
              <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-xl p-3.5 mb-6 text-left">
                <p className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                  Pre-filled WhatsApp Message:
                </p>
                <p className="text-xs text-slate-300 italic">
                  "Hi, my name is {submittedData.name}. My phone number is {submittedData.phone}. My Gmail is {submittedData.email}. I want to join Guide Classes."
                </p>
              </div>

              {/* Action Buttons */}
              <button
                onClick={handleOpenWhatsApp}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-glow-emerald transition-all duration-200 flex items-center justify-center gap-2 mb-3 text-sm"
              >
                <MessageCircle size={20} />
                <span>Open WhatsApp with Message</span>
              </button>

              <button
                onClick={() => navigate('/user/home')}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition"
              >
                Continue to Student Dashboard →
              </button>
            </div>
          ) : (
            /* Registration Form */
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white">Create Student Account</h2>
                <p className="text-xs text-slate-400 mt-0.5">Join Guide Classes for premier Science education</p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm px-4 py-3 rounded-xl mb-5 flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSignup} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <User size={18} />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahul Sharma"
                      className="block w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm transition"
                      required
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Phone Number (10 Digits) *
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Phone size={18} />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      maxLength={10}
                      className="block w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm transition"
                      required
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail size={18} />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. student@gmail.com"
                      className="block w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm transition"
                      required
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold py-3 px-4 rounded-xl shadow-glow-emerald transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group text-sm"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Register & Generate WhatsApp Link</span>
                      <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
                <Link
                  to="/login"
                  className="text-xs text-slate-400 hover:text-slate-200 inline-flex items-center gap-1.5 transition"
                >
                  <ArrowLeft size={14} />
                  <span>Already have an account? Login here</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
