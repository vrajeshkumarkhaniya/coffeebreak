import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Coffee, Mail, Lock, User, Phone, Loader2, ArrowLeft } from 'lucide-react';

export default function Register() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone10, setPhone10] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^\d{10}$/.test(phone10)) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const formattedPhone = `+91${phone10}`;
      const res = await register({
        fullName,
        email,
        phone: formattedPhone,
        password,
        confirmPassword
      });
      if (res.success) {
        navigate('/dashboard', { replace: true });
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
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] font-sans flex flex-col justify-center py-12 px-6 sm:px-12 selection:bg-[#c8a27b] selection:text-[#130907]">
      {/* Top Bar */}
      <div className="absolute top-6 left-6 md:left-12">
        <Link to="/" className="inline-flex items-center space-x-2 text-xs text-[#c8a27b] hover:text-[#f7f4ef] transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Coffee Shop</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="p-2.5 bg-[#c8a27b]/10 rounded-2xl border border-[#c8a27b]/30">
              <Coffee className="h-8 w-8 text-[#c8a27b]" />
            </div>
            <span className="font-serif text-3xl font-bold tracking-wide text-[#f7f4ef]">
              Coffee <span className="text-[#c8a27b]">Break</span>
            </span>
          </Link>
          <h2 className="text-2xl font-serif font-bold text-[#f7f4ef]">Create your account</h2>
          <p className="text-xs text-[#e5dfd5]/70">Join Coffee Break to save favorites and track your orders.</p>
        </div>

        {/* Card Form */}
        <div className="bg-[#1c0f0d] border border-[#c8a27b]/25 rounded-3xl p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(200,162,123,0.1)] text-left">
          {error && (
            <div className="mb-5 p-3.5 bg-red-950/40 border border-red-500/30 text-red-300 text-xs rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-[#e5dfd5]/70 font-medium block">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="Jane Doe"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all"
                />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#e5dfd5]/70 font-medium block">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="jane@example.com"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#e5dfd5]/70 font-medium block">Phone Number (India)</label>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-[#130907] border border-[#c8a27b]/30 px-3 py-3 rounded-xl text-xs font-mono font-bold text-[#c8a27b] select-none shrink-0">
                  <span>🇮🇳</span>
                  <span>+91</span>
                </div>
                <div className="relative flex-1">
                  <input
                    type="tel"
                    value={phone10}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      if (val.length <= 10) setPhone10(val);
                    }}
                    required
                    maxLength={10}
                    placeholder="9876543210"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all font-mono"
                  />
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>
              <span className="text-[10px] text-[#e5dfd5]/40 block pl-1">Enter 10-digit Indian mobile number</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-3 rounded-xl outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">Confirm Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-3 rounded-xl outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3.5 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center space-x-2 mt-4"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Create Account</span>}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#c8a27b]/10 text-center text-xs text-[#e5dfd5]/60">
            Already have an account?{' '}
            <Link to="/login" className="text-[#c8a27b] font-semibold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
