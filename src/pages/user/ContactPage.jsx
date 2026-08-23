import React, { useState } from 'react';
import UserNavigation from '../../components/UserNavigation';
import { generateWhatsAppLink, generateWhatsAppMessage, getWhatsAppNumber } from '../../utils/whatsapp';
import { Phone, Mail, MessageCircle, MapPin, Send, Sparkles, GraduationCap, CheckCircle2, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappNumber = getWhatsAppNumber();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  const handleWhatsAppContact = () => {
    const msg = generateWhatsAppMessage({
      type: 'contact',
      name: formData.name || 'Student',
      message: formData.message ? `[${formData.subject || 'Inquiry'}] ${formData.message}` : 'Hi Anand Sir, I want to inquire about Guide Classes Science batches and study materials.'
    });
    const link = generateWhatsAppLink(whatsappNumber, msg);
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 md:pb-12 selection:bg-blue-600 selection:text-white">
      <UserNavigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={14} /> Student & Parent Help Desk
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white font-display">Contact & Support</h1>
          <p className="text-slate-400 text-sm mt-1">
            Connect directly with Anand Varma & Guide Classes mentorship team
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Contact Cards & Branding */}
          <div className="space-y-6">
            {/* Guide Classes Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-glow flex-shrink-0">
                  <GraduationCap className="text-white w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white font-display">PROJECT WALA</h2>
                  <p className="text-xs text-blue-400 font-semibold">Powered by Anand Varma • Guide Classes</p>
                </div>
              </div>

              <div className="space-y-5">
                {/* WhatsApp Contact */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={22} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-white mb-0.5">WhatsApp Direct Support</h3>
                    <p className="text-xs text-slate-300 mb-2">Instant messaging for course batches, queries, and study materials</p>
                    <button
                      onClick={handleWhatsAppContact}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
                    >
                      <span>Chat on +{whatsappNumber}</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                {/* Email Contact */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-0.5">Email Support</h3>
                    <p className="text-xs text-slate-400 mb-1">Official platform communications and inquiries</p>
                    <a
                      href="mailto:support@projectwala.com"
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition"
                    >
                      support@projectwala.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-0.5">Tuition Center & Headquarters</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      PROJECT WALA • Guide Classes Center<br />
                      Science Excellence Division, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Hours Card */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800">
              <div className="flex items-center gap-2.5 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Clock size={16} /> Mentorship & Class Timings
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Regular Doubt Clearance & Live Sessions: Monday to Saturday (4:00 PM – 8:30 PM). Online learning materials and video lectures are accessible 24/7.
              </p>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-white font-display mb-1">Send a Message / Inquiry</h2>
              <p className="text-xs text-slate-400 mb-6">
                Fill the form below to dispatch an automated message or connect via WhatsApp
              </p>

              {submitted && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-2xl mb-6 flex items-start gap-2 animate-slide-up">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Thank you! Your message has been received. Our team will get back to you shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Rahul Verma"
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Email & Phone grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. student@gmail.com"
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Subject / Question Type *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Class 10 Science Batch Admission / Study Material inquiry"
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Type your question or requirement here..."
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  ></textarea>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-xl shadow-glow transition flex items-center justify-center gap-2 text-xs"
                  >
                    <Send size={16} />
                    <span>Submit Inquiry Form</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppContact}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl shadow-glow-emerald transition flex items-center justify-center gap-2 text-xs"
                  >
                    <MessageCircle size={16} />
                    <span>Chat on WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
