import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { generateWhatsAppMessage, generateWhatsAppLink, getWhatsAppNumber } from '../utils/whatsapp';
import { studentService } from '../services/dataService';
import { auth } from '../services/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { User, MessageCircle, ArrowLeft, KeyRound, ShieldAlert, GraduationCap, Sparkles } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  const navigate = useNavigate();

  const handleResetRequest = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Please enter your student username or email address');
      return;
    }

    try {
      let email = username.trim();
      if (!email.includes('@')) {
        const students = await studentService.getStudents();
        const student = students.find(item =>
          item.username?.toLowerCase() === email.toLowerCase() ||
          item.tuitionRollNumber?.toLowerCase() === email.toLowerCase()
        );
        email = student?.email || '';
      }

      if (!email) {
        throw new Error('We could not find an email for that student account.');
      }

      await sendPasswordResetEmail(auth, email);
      setShowWhatsApp(true);
    } catch (err) {
      setError(err.message || 'Unable to send the password reset email.');
    }
  };

  const handleWhatsAppContact = () => {
    const message = generateWhatsAppMessage({
      type: 'password-reset',
      username: username.trim()
    });
    
    const link = generateWhatsAppLink(getWhatsAppNumber(), message);
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-glow mb-4">
            <GraduationCap className="text-white w-9 h-9" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white font-display">
            PROJECT WALA
          </h1>
          <p className="text-sm font-medium text-blue-400 mt-1 flex items-center justify-center gap-1.5">
            <Sparkles size={14} /> Password Recovery • Guide Classes
          </p>
        </div>

        {/* Card */}
        <div className="glass-panel rounded-2xl p-8 shadow-2xl border border-slate-800 backdrop-blur-xl">
          {showWhatsApp ? (
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-blue-500/20 border border-blue-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400">
                <KeyRound size={32} />
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">Recovery Ready</h2>
              <p className="text-sm text-slate-300 mb-6">
                Your password recovery request has been prepared. Click below to open WhatsApp with your pre-filled recovery ticket.
              </p>

              {/* Box info */}
              <div className="bg-slate-900/90 rounded-xl p-4 mb-6 border border-slate-800 text-left">
                <p className="text-xs text-slate-400 mb-1 font-semibold uppercase tracking-wider">
                  Target Account:
                </p>
                <p className="text-sm font-bold text-white">
                  {username}
                </p>
              </div>

              {/* WhatsApp Message Preview */}
              <div className="bg-blue-950/40 border border-blue-800/40 rounded-xl p-3.5 mb-6 text-left">
                <p className="text-[11px] font-semibold text-blue-400 uppercase tracking-wider mb-1">
                  Pre-filled WhatsApp Message:
                </p>
                <p className="text-xs text-slate-300 italic">
                  "Hi, I need to reset my password. My username is: {username}. Please help me recover my account on PROJECT WALA."
                </p>
              </div>

              {/* Action Buttons */}
              <button
                onClick={handleWhatsAppContact}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-glow-emerald transition-all duration-200 flex items-center justify-center gap-2 mb-3 text-sm"
              >
                <MessageCircle size={20} />
                <span>Send WhatsApp Recovery Request</span>
              </button>

              <button
                onClick={() => navigate('/login')}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition"
              >
                Back to Login
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white">Forgot Password?</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Enter your student username to generate a secure WhatsApp reset request
                </p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm px-4 py-3 rounded-xl mb-5 flex items-start gap-2.5">
                  <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleResetRequest} className="space-y-4">
                {/* Username Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Student Username / ID *
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <User size={18} />
                    </div>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. rahul10 or rahul@email.com"
                      className="block w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1.5">
                    Enter the username given by Guide Classes or your registered email.
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full mt-2 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 px-4 rounded-xl shadow-glow transition-all duration-200 flex items-center justify-center gap-2 text-sm"
                >
                  <KeyRound size={18} />
                  <span>Generate WhatsApp Recovery</span>
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
                <Link
                  to="/login"
                  className="text-xs text-slate-400 hover:text-slate-200 inline-flex items-center gap-1.5 transition"
                >
                  <ArrowLeft size={14} />
                  <span>Remember your password? Login</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
