import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, Lock, Shield, ArrowLeft, Loader2, CheckCircle2, Package, LayoutDashboard } from 'lucide-react';

export default function Profile() {
  const { user, updateProfile } = useAuth();

  // Profile Form State
  const [fullName, setFullName] = useState(user?.fullName || user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

  // Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileMessage({ type: '', text: '' });
    setProfileLoading(true);

    try {
      const res = await updateProfile({ fullName, email, phone });
      if (res.success) {
        setProfileMessage({ type: 'success', text: 'Profile details updated successfully!' });
      } else {
        setProfileMessage({ type: 'error', text: res.message || 'Failed to update profile' });
      }
    } catch (err) {
      setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Error updating profile' });
    } finally {
      setProfileLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage({ type: '', text: '' });

    if (newPassword !== confirmNewPassword) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMessage({ type: 'error', text: 'New password must be at least 6 characters' });
      return;
    }

    setPasswordLoading(true);

    try {
      const res = await authService.changePassword({ currentPassword, newPassword, confirmNewPassword });
      if (res.success) {
        setPasswordMessage({ type: 'success', text: 'Password changed successfully!' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
      } else {
        setPasswordMessage({ type: 'error', text: res.message || 'Password update failed' });
      }
    } catch (err) {
      setPasswordMessage({ type: 'error', text: err.response?.data?.message || 'Current password incorrect' });
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] py-12 px-6 md:px-12 font-sans text-left">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c8a27b]/20 pb-6">
          <div>
            <Link to="/" className="inline-flex items-center space-x-2 text-xs text-[#c8a27b] hover:text-[#f7f4ef] transition-colors mb-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Coffee Shop</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#f7f4ef]">
              Account Profile
            </h1>
            <p className="text-xs text-[#e5dfd5]/70">Manage your personal information and security settings.</p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/dashboard"
              className="bg-[#1c0f0d] border border-[#c8a27b]/20 text-[#c8a27b] hover:bg-[#c8a27b]/10 text-xs px-4 py-2.5 rounded-full transition-all flex items-center space-x-2"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/my-orders"
              className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold text-xs px-4 py-2.5 rounded-full transition-all flex items-center space-x-2"
            >
              <Package className="h-4 w-4" />
              <span>My Orders</span>
            </Link>
          </div>
        </div>

        {/* Profile Card Overview */}
        <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="w-20 h-20 rounded-full bg-[#c8a27b] text-[#130907] flex items-center justify-center font-serif text-3xl font-bold border-4 border-[#130907]">
            {user?.fullName ? user.fullName[0].toUpperCase() : 'U'}
          </div>
          <div className="space-y-1 text-center sm:text-left flex-1">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <h2 className="text-xl font-serif font-bold text-[#f7f4ef]">{user?.fullName || user?.name}</h2>
              {user?.role === 'admin' && (
                <span className="bg-[#c8a27b]/20 border border-[#c8a27b]/40 text-[#c8a27b] text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                  <Shield className="h-3 w-3" />
                  <span>Admin</span>
                </span>
              )}
            </div>
            <p className="text-xs text-[#e5dfd5]/60">{user?.email}</p>
            <p className="text-[11px] text-[#c8a27b]/80">Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '2026'}</p>
          </div>
        </div>

        {/* Main Grid: Details Form & Password Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Edit Profile Details */}
          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="text-lg font-serif font-bold text-[#c8a27b] border-b border-[#c8a27b]/10 pb-3 flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Personal Details</span>
            </h3>

            {profileMessage.text && (
              <div className={`p-3 rounded-xl text-xs ${
                profileMessage.type === 'success' ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-300' : 'bg-red-950/40 border border-red-500/30 text-red-300'
              }`}>
                {profileMessage.text}
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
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
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all"
                  />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">Phone Number</label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 pl-11 rounded-xl outline-none transition-all"
                  />
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c8a27b]/60" />
                </div>
              </div>

              <button
                type="submit"
                disabled={profileLoading}
                className="w-full bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {profileLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Update Profile</span>}
              </button>
            </form>
          </div>

          {/* Change Password */}
          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="text-lg font-serif font-bold text-[#c8a27b] border-b border-[#c8a27b]/10 pb-3 flex items-center space-x-2">
              <Lock className="h-5 w-5" />
              <span>Change Password</span>
            </h3>

            {passwordMessage.text && (
              <div className={`p-3 rounded-xl text-xs ${
                passwordMessage.type === 'success' ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-300' : 'bg-red-950/40 border border-red-500/30 text-red-300'
              }`}>
                {passwordMessage.text}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 rounded-xl outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 rounded-xl outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#e5dfd5]/70 font-medium block">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-4 py-3 rounded-xl outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={passwordLoading}
                className="w-full bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {passwordLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Update Password</span>}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
