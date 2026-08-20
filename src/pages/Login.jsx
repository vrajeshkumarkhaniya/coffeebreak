import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Coffee, Mail, Lock, Loader2, ArrowLeft, Sparkles } from 'lucide-react';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate(from, { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login({ email, password });
      if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.message || 'Invalid credentials');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to sign in. Please check your credentials.');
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
          <h2 className="text-2xl font-serif font-bold text-[#f7f4ef]">Sign in to your account</h2>
          <p className="text-xs text-[#e5dfd5]/70">Enter your credentials to access your artisanal orders and profile.</p>
        </div>

        {/* Card Form */}
        <div className="bg-[#1c0f0d] border border-[#c8a27b]/25 rounded-3xl p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(200,162,123,0.1)] text-left">
          {error && (
            <div className="mb-5 p-3.5 bg-red-950/40 border border-red-500/30 text-red-300 text-xs rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs text-[#e5dfd5]/70 font-medium block">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="barista@coffeebreak.com"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3.5 pl-11 rounded-xl outline-none transition-all"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#e5dfd5]/70 font-medium block">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3.5 pl-11 rounded-xl outline-none transition-all"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3.5 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center space-x-2 mt-2"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Sign In</span>}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#c8a27b]/10 text-center text-xs text-[#e5dfd5]/60">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#c8a27b] font-semibold hover:underline">
              Create an Account
            </Link>
          </div>

          <div className="mt-4 text-center text-[11px] text-[#e5dfd5]/40 font-mono">
            Default Admin: admin@coffeebreak.com / AdminPass123!
          </div>
        </div>
      </div>
    </div>
  );
}
