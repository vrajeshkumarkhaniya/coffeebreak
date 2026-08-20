import React, { useState } from 'react';
import { X, Lock, Mail, User, Phone, Loader2, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose, initialTab = 'login' }) {
  if (!isOpen) return null;

  const { login, register } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register state
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone10, setRegPhone10] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login({ email: loginEmail, password: loginPassword });
      if (res.success) {
        onClose();
      } else {
        setError(res.message || 'Invalid email or password');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^\d{10}$/.test(regPhone10)) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const formattedPhone = `+91${regPhone10}`;
      const res = await register({
        fullName: regFullName,
        email: regEmail,
        phone: formattedPhone,
        password: regPassword,
        confirmPassword: regConfirmPassword
      });
      if (res.success) {
        onClose();
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0] || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#130907]/85 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Card */}
      <div className="relative bg-[#1c0f0d] border border-[#c8a27b]/25 w-full max-w-md rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(200,162,123,0.15)] z-10 text-left">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#130907]/60 hover:bg-[#c8a27b] text-[#f7f4ef] hover:text-[#130907] transition-all cursor-pointer z-20"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top Header */}
        <div className="p-8 pb-4 text-center space-y-2 border-b border-[#c8a27b]/10 bg-[#130907]/60">
          <span className="text-xs uppercase tracking-[0.25em] text-[#c8a27b] font-semibold">
            Coffee Break Account
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#f7f4ef]">
            {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
          </h3>
          
          {/* Tab Switcher */}
          <div className="flex bg-[#130907] p-1 rounded-full border border-[#c8a27b]/20 mt-4">
            <button
              onClick={() => { setActiveTab('login'); setError(''); }}
              className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-[#c8a27b] text-[#130907] shadow-md'
                  : 'text-[#e5dfd5]/70 hover:text-[#c8a27b]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setActiveTab('register'); setError(''); }}
              className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                activeTab === 'register'
                  ? 'bg-[#c8a27b] text-[#130907] shadow-md'
                  : 'text-[#e5dfd5]/70 hover:text-[#c8a27b]'
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mx-8 mt-4 p-3 bg-red-950/40 border border-red-500/30 text-red-300 text-xs rounded-xl">
            {error}
          </div>
        )}

        {/* Form Body */}
        <div className="p-8 pt-4">
          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[#e5dfd5]/70 font-medium">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    placeholder="barista@coffeebreak.com"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all"
                  />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-[#e5dfd5]/70 font-medium">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all"
                  />
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3.5 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center space-x-2"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Sign In</span>}
              </button>

              <div className="pt-2 text-center text-xs text-[#e5dfd5]/50">
                Default Admin Login: <span className="text-[#c8a27b] font-mono">admin@coffeebreak.com</span> / <span className="text-[#c8a27b] font-mono">AdminPass123!</span>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    required
                    placeholder="Jane Doe"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 pl-10 rounded-xl outline-none transition-all"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    required
                    placeholder="jane@example.com"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 pl-10 rounded-xl outline-none transition-all"
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium">Phone Number (India)</label>
                <div className="flex items-center space-x-1.5">
                  <div className="flex items-center space-x-1 bg-[#130907] border border-[#c8a27b]/30 px-2.5 py-2 rounded-xl text-xs font-mono font-bold text-[#c8a27b] select-none shrink-0">
                    <span>🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="tel"
                      value={regPhone10}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        if (val.length <= 10) setRegPhone10(val);
                      }}
                      required
                      maxLength={10}
                      placeholder="9876543210"
                      className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2 pl-9 rounded-xl outline-none transition-all font-mono"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#c8a27b]/60" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs text-[#e5dfd5]/70 font-medium">Password</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3 py-2.5 rounded-xl outline-none transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#e5dfd5]/70 font-medium">Confirm</label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3 py-2.5 rounded-xl outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center space-x-2"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Create Account</span>}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
