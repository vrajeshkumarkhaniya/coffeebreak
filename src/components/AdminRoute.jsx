import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, ShieldAlert, ArrowLeft } from 'lucide-react';

export default function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#130907] flex flex-col items-center justify-center space-y-4 text-[#c8a27b]">
        <Loader2 className="h-10 w-10 animate-spin" />
        <p className="text-sm font-serif tracking-widest uppercase">Verifying permissions...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#130907] text-[#f7f4ef] flex items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md bg-[#1c0f0d] border border-red-500/30 rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-red-950/60 border border-red-500/40 text-red-400 rounded-2xl flex items-center justify-center mx-auto">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-serif font-bold text-[#f7f4ef]">403 - Access Denied</h2>
            <p className="text-xs text-[#e5dfd5]/70 leading-relaxed">
              You do not have administrative privileges to access this area. If you believe this is an error, please log in with an administrator account.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/dashboard"
              className="flex-1 bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold text-xs py-3 px-4 rounded-xl transition-all flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
