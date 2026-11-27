import React, { useState } from 'react';
import { 
  User, 
  LogIn, 
  UserPlus, 
  KeyRound, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  Sparkles, 
  Trophy, 
  BookOpen, 
  GitFork, 
  LogOut, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  RefreshCw,
  Palette,
  HeartHandshake
} from 'lucide-react';
import { UserProfile, StoryGenre } from '../../types';
import { 
  logIn, 
  signUp, 
  logOut, 
  quickDemoLogin, 
  updateProfile, 
  resetPassword 
} from '../../utils/auth';
import { soundEngine } from '../../utils/soundEngine';

interface AuthPageProps {
  currentUser: UserProfile | null;
  onLoginSuccess: (user: UserProfile) => void;
  onLogOut: () => void;
  onNavigateToLibrary: () => void;
  onNavigateToReader: () => void;
  discoveredEndingsCount: number;
  totalStoriesCount: number;
  initialMode?: 'login' | 'signup' | 'reset';
}

const AVATAR_COLORS = [
  { id: 'bg-purple-600', label: 'Mystic Purple', border: 'border-purple-600' },
  { id: 'bg-indigo-600', label: 'Cosmic Indigo', border: 'border-indigo-600' },
  { id: 'bg-emerald-600', label: 'Verdant Forest', border: 'border-emerald-600' },
  { id: 'bg-rose-600', label: 'Crimson Rose', border: 'border-rose-600' },
  { id: 'bg-amber-600', label: 'Solar Amber', border: 'border-amber-600' },
  { id: 'bg-cyan-600', label: 'Cyber Cyan', border: 'border-cyan-600' },
];

const GENRES: StoryGenre[] = [
  'Fantasy',
  'Sci-Fi',
  'Mystery Noir',
  'Cyberpunk',
  'Adventure',
];

export const AuthPage: React.FC<AuthPageProps> = ({
  currentUser,
  onLoginSuccess,
  onLogOut,
  onNavigateToLibrary,
  onNavigateToReader,
  discoveredEndingsCount,
  totalStoriesCount,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>(initialMode);
  
  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Sign up states
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [signupGenre, setSignupGenre] = useState<StoryGenre>('Fantasy');
  const [signupAvatarColor, setSignupAvatarColor] = useState('bg-purple-600');
  const [signupBio, setSignupBio] = useState('');

  // Password Reset states
  const [resetEmail, setResetEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetStep, setResetStep] = useState<'request' | 'verify'>('request');

  // Edit profile states (for signed in user)
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editBio, setEditBio] = useState(currentUser?.bio || '');
  const [editGenre, setEditGenre] = useState<StoryGenre>(currentUser?.favoriteGenre || 'Fantasy');
  const [editAvatarColor, setEditAvatarColor] = useState(currentUser?.avatarColor || 'bg-purple-600');

  // Feedback messages
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const clearMessages = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    const res = logIn(loginEmail, loginPassword);
    if (!res.success || !res.user) {
      setErrorMessage(res.error || 'Failed to sign in.');
      soundEngine.playChoiceBoom('Cautious');
      return;
    }

    soundEngine.playEndingFanfare('victory');
    setSuccessMessage(`Welcome back, ${res.user.name}!`);
    onLoginSuccess(res.user);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    const res = signUp({
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      favoriteGenre: signupGenre,
      avatarColor: signupAvatarColor,
      bio: signupBio,
    });

    if (!res.success || !res.user) {
      setErrorMessage(res.error || 'Failed to create account.');
      soundEngine.playChoiceBoom('Cautious');
      return;
    }

    soundEngine.playEndingFanfare('victory');
    setSuccessMessage(`Account created! Welcome to MemoStore, ${res.user.name}!`);
    onLoginSuccess(res.user);
  };

  const handleDemoLogin = (accountKey: 'alex' | 'maya') => {
    clearMessages();
    const user = quickDemoLogin(accountKey);
    soundEngine.playClickSound();
    setSuccessMessage(`Signed in as demo account: ${user.name}`);
    onLoginSuccess(user);
  };

  const handleResetRequest = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!resetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setResetStep('verify');
    setResetCode('849201'); // Auto-populate simulated security code
    setSuccessMessage('Recovery code generated! Enter the 6-digit verification code below.');
    soundEngine.playClickSound();
  };

  const handleResetConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (resetCode.trim() !== '849201') {
      setErrorMessage('Invalid verification code. Please enter 849201.');
      return;
    }

    if (resetNewPassword.length < 6) {
      setErrorMessage('New password must be at least 6 characters.');
      return;
    }

    const res = resetPassword(resetEmail, resetNewPassword);
    if (!res.success) {
      setErrorMessage(res.error || 'Could not reset password.');
      return;
    }

    setSuccessMessage('Password reset successfully! You can now log in with your new password.');
    soundEngine.playEndingFanfare('victory');
    setMode('login');
    setLoginEmail(resetEmail);
    setLoginPassword(resetNewPassword);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    clearMessages();

    const updated = updateProfile(currentUser.id, {
      name: editName.trim(),
      bio: editBio.trim(),
      favoriteGenre: editGenre,
      avatarColor: editAvatarColor,
    });

    if (updated) {
      soundEngine.playClickSound();
      setSuccessMessage('Profile updated successfully!');
      setIsEditingProfile(false);
      onLoginSuccess(updated);
    }
  };

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const calculateRank = (endings: number) => {
    if (endings >= 8) return { title: 'Grand Chronicler of Realities', color: 'text-amber-700 bg-amber-100 border-amber-200' };
    if (endings >= 5) return { title: 'Master Wayfarer', color: 'text-purple-700 bg-purple-100 border-purple-200' };
    if (endings >= 2) return { title: 'Subterranean Scout', color: 'text-indigo-700 bg-indigo-100 border-indigo-200' };
    return { title: 'Novice Dreamer', color: 'text-slate-700 bg-slate-100 border-slate-200' };
  };

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, text: 'Empty', color: 'bg-gray-200' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 1, text: 'Weak', color: 'bg-rose-500' };
    if (score <= 3) return { score: 2, text: 'Good', color: 'bg-amber-500' };
    return { score: 3, text: 'Strong', color: 'bg-emerald-500' };
  };

  const pwdStrength = getPasswordStrength(signupPassword);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Page Header */}
      <div className="mb-8 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-xs mb-3">
          <User className="h-3.5 w-3.5 text-purple-600" />
          <span>Explorer Passport & Account Portal</span>
        </div>
        <h1 className="font-display-title text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl">
          {currentUser ? 'Your Explorer Profile & Settings' : 'Join MemoStore & Save Your Destiny'}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-purple-900/70 max-w-2xl">
          {currentUser
            ? 'Manage your adventurer identity, inspect unlocked codex achievements, and customize your persona.'
            : 'Sign in to synchronize your branching decisions, preserve your endings codex, and customize your reading style.'}
        </p>
      </div>

      {/* Alert Banners */}
      {errorMessage && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-800 shadow-xs">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-800 shadow-xs">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Main Container */}
      {currentUser ? (
        /* ALREADY LOGGED IN: Profile Dashboard */
        <div className="grid gap-8 lg:grid-cols-3">
          {/* User Profile Card */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-purple-200/90 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-b border-purple-100 pb-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${currentUser.avatarColor} font-mono text-xl font-bold text-white shadow-md`}
                  >
                    {getUserInitials(currentUser.name)}
                  </div>
                  <div>
                    <h2 className="font-display-title text-2xl font-bold text-purple-950">
                      {currentUser.name}
                    </h2>
                    <p className="text-xs text-purple-600">{currentUser.email}</p>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${calculateRank(discoveredEndingsCount).color}">
                      <Trophy className="h-3 w-3" />
                      <span>{calculateRank(discoveredEndingsCount).title}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsEditingProfile(!isEditingProfile);
                    setEditName(currentUser.name);
                    setEditBio(currentUser.bio || '');
                    setEditGenre(currentUser.favoriteGenre || 'Fantasy');
                    setEditAvatarColor(currentUser.avatarColor);
                  }}
                  className="rounded-xl border border-purple-200 bg-purple-50/60 px-4 py-2 text-xs font-semibold text-purple-800 transition hover:bg-purple-100"
                >
                  {isEditingProfile ? 'Cancel Editing' : 'Edit Profile'}
                </button>
              </div>

              {/* Profile Editor or Bio View */}
              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-950 mb-1.5">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      required
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 p-2.5 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-950 mb-1.5">
                      Explorer Bio / Motto
                    </label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={2}
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 p-2.5 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-purple-950 mb-1.5">
                        Favorite Genre
                      </label>
                      <select
                        value={editGenre}
                        onChange={(e) => setEditGenre(e.target.value as StoryGenre)}
                        className="w-full rounded-xl border border-purple-200 bg-white p-2.5 text-xs text-purple-950 focus:border-purple-500 focus:outline-none"
                      >
                        {GENRES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-purple-950 mb-1.5">
                        Badge Color
                      </label>
                      <div className="flex items-center gap-2">
                        {AVATAR_COLORS.map((color) => (
                          <button
                            key={color.id}
                            type="button"
                            onClick={() => setEditAvatarColor(color.id)}
                            className={`h-7 w-7 rounded-lg ${color.id} transition ${
                              editAvatarColor === color.id
                                ? 'ring-2 ring-purple-600 ring-offset-2 scale-110'
                                : 'opacity-80 hover:opacity-100'
                            }`}
                            title={color.label}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="submit"
                      className="rounded-xl border border-purple-400 bg-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-purple-700 transition"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-6 space-y-4">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900/60">
                      Explorer Bio
                    </h3>
                    <p className="mt-1 text-xs text-purple-900 leading-relaxed italic bg-purple-50/50 p-3 rounded-xl border border-purple-100">
                      "{currentUser.bio || 'Exploring narrative timelines one branch at a time.'}"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="rounded-2xl border border-purple-100 bg-purple-50/40 p-4">
                      <span className="text-[11px] text-purple-600">Favorite Genre</span>
                      <div className="mt-0.5 text-sm font-bold text-purple-950">
                        {currentUser.favoriteGenre || 'Fantasy'}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-purple-100 bg-purple-50/40 p-4">
                      <span className="text-[11px] text-purple-600">Member Since</span>
                      <div className="mt-0.5 text-sm font-bold text-purple-950">
                        {new Date(currentUser.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions & Navigation */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onNavigateToLibrary}
                className="flex items-center gap-1.5 rounded-xl border border-purple-400 bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-purple-700 transition"
              >
                <BookOpen className="h-4 w-4" />
                <span>Return to Story Library</span>
              </button>

              <button
                type="button"
                onClick={onNavigateToReader}
                className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-xs font-semibold text-purple-900 hover:border-purple-300 hover:bg-purple-50 transition"
              >
                <span>Active Reader</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onLogOut();
                  setSuccessMessage('Successfully signed out.');
                }}
                className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition ml-auto"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Explorer Stats Sidebar */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-purple-200/90 bg-white p-6 shadow-xs">
              <h3 className="font-display-title text-base font-bold text-purple-950 mb-4">
                Adventure Statistics
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-purple-100 bg-purple-50/50 p-3">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-amber-600" />
                    <span className="text-xs font-medium text-purple-900">Endings Unlocked</span>
                  </div>
                  <span className="text-xs font-bold text-purple-950">
                    {discoveredEndingsCount} Endings
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-purple-100 bg-purple-50/50 p-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-purple-600" />
                    <span className="text-xs font-medium text-purple-900">Stories in Vault</span>
                  </div>
                  <span className="text-xs font-bold text-purple-950">{totalStoriesCount} Stories</span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-purple-100 bg-purple-50/50 p-3">
                  <div className="flex items-center gap-2">
                    <GitFork className="h-4 w-4 text-indigo-600" />
                    <span className="text-xs font-medium text-purple-900">Sync Status</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active Local Sync
                  </span>
                </div>
              </div>
            </div>

            {/* Switch Account Quick Demo */}
            <div className="rounded-3xl border border-purple-200/70 bg-purple-50/50 p-6 shadow-2xs">
              <h4 className="text-xs font-bold text-purple-950 mb-2">Switch Demo Persona</h4>
              <p className="text-[11px] text-purple-800/70 mb-3">
                Switch instantly between pre-configured explorer personas for testing:
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('alex')}
                  className="flex items-center justify-between rounded-xl border border-purple-200 bg-white p-2.5 text-xs text-purple-900 hover:border-purple-300 hover:bg-purple-50"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-md bg-purple-600 text-white font-mono text-[9px] flex items-center justify-center font-bold">
                      AV
                    </div>
                    <span>Alex Vance (Sci-Fi)</span>
                  </div>
                  <ArrowRight className="h-3 w-3 text-purple-400" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoLogin('maya')}
                  className="flex items-center justify-between rounded-xl border border-purple-200 bg-white p-2.5 text-xs text-purple-900 hover:border-purple-300 hover:bg-purple-50"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-md bg-indigo-600 text-white font-mono text-[9px] flex items-center justify-center font-bold">
                      ML
                    </div>
                    <span>Maya Lin (Mystery Noir)</span>
                  </div>
                  <ArrowRight className="h-3 w-3 text-purple-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* NOT LOGGED IN: Sign In / Create Account / Reset Password */
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Main Auth Form Container */}
          <div className="rounded-3xl border border-purple-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
            {/* Mode Switcher Tabs */}
            <div className="mb-6 flex rounded-2xl border border-purple-200 bg-purple-50/50 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  clearMessages();
                }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  mode === 'login'
                    ? 'bg-purple-700 text-white shadow-2xs'
                    : 'text-purple-800 hover:text-purple-950'
                }`}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Log In</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  clearMessages();
                }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  mode === 'signup'
                    ? 'bg-purple-700 text-white shadow-2xs'
                    : 'text-purple-800 hover:text-purple-950'
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Create Account</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('reset');
                  clearMessages();
                }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  mode === 'reset'
                    ? 'bg-purple-700 text-white shadow-2xs'
                    : 'text-purple-800 hover:text-purple-950'
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Reset Key</span>
              </button>
            </div>

            {/* TAB 1: LOG IN */}
            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-purple-950 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      id="auth-input-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="adventurer@memostore.app"
                      required
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 pl-9 pr-3 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-purple-950">Password</label>
                    <button
                      type="button"
                      onClick={() => setMode('reset')}
                      className="text-[11px] font-medium text-purple-600 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      id="auth-input-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 pl-9 pr-10 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600"
                    >
                      {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <label className="flex items-center gap-2 text-purple-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-purple-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span>Remember me on this browser</span>
                  </label>
                </div>

                <button
                  id="btn-auth-submit-login"
                  type="submit"
                  className="w-full rounded-xl border border-purple-400 bg-purple-600 py-3 text-xs font-bold text-white shadow-xs hover:bg-purple-700 transition"
                >
                  Sign In to Explorer Account
                </button>

                {/* 1-Click Quick Demo Login Pill Section */}
                <div className="mt-6 border-t border-purple-100 pt-5">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-purple-900/60 mb-2 text-center">
                    Or instant 1-click demo login
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('alex')}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50/60 py-2 text-xs font-semibold text-purple-900 hover:border-purple-300 hover:bg-purple-100/80 transition"
                    >
                      <span>Alex Vance</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('maya')}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50/60 py-2 text-xs font-semibold text-purple-900 hover:border-purple-300 hover:bg-purple-100/80 transition"
                    >
                      <span>Maya Lin</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* TAB 2: CREATE ACCOUNT */}
            {mode === 'signup' && (
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-purple-950 mb-1">Full Name</label>
                  <input
                    id="signup-input-name"
                    type="text"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="e.g. Kaelen Vance"
                    required
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 px-3 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-950 mb-1">Email Address</label>
                  <input
                    id="signup-input-email"
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="adventurer@memostore.app"
                    required
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 px-3 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-950 mb-1">Password</label>
                  <div className="relative">
                    <input
                      id="signup-input-password"
                      type={showSignupPassword ? 'text' : 'password'}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      required
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 pl-3 pr-10 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600"
                    >
                      {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {/* Strength Bar */}
                  {signupPassword && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className={`h-full ${pwdStrength.color} transition-all duration-300`}
                          style={{ width: `${(pwdStrength.score / 3) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-purple-800">
                        {pwdStrength.text}
                      </span>
                    </div>
                  )}
                </div>

                {/* Explorer Persona Customization */}
                <div className="grid gap-3 sm:grid-cols-2 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-purple-950 mb-1">
                      Favorite Genre
                    </label>
                    <select
                      value={signupGenre}
                      onChange={(e) => setSignupGenre(e.target.value as StoryGenre)}
                      className="w-full rounded-xl border border-purple-200 bg-white p-2.5 text-xs text-purple-950 focus:border-purple-500 focus:outline-none"
                    >
                      {GENRES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-950 mb-1">
                      Avatar Color
                    </label>
                    <div className="flex items-center gap-1.5 pt-1">
                      {AVATAR_COLORS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSignupAvatarColor(c.id)}
                          className={`h-6 w-6 rounded-lg ${c.id} transition ${
                            signupAvatarColor === c.id
                              ? 'ring-2 ring-purple-600 ring-offset-2 scale-110'
                              : 'opacity-80'
                          }`}
                          title={c.label}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-950 mb-1">
                    Adventurer Motto / Bio (Optional)
                  </label>
                  <input
                    type="text"
                    value={signupBio}
                    onChange={(e) => setSignupBio(e.target.value)}
                    placeholder="e.g. Unraveling every secret timeline..."
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 p-2 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  id="btn-auth-submit-signup"
                  type="submit"
                  className="w-full rounded-xl border border-purple-400 bg-purple-600 py-3 text-xs font-bold text-white shadow-xs hover:bg-purple-700 transition"
                >
                  Create Explorer Account
                </button>
              </form>
            )}

            {/* TAB 3: PASSWORD RECOVERY */}
            {mode === 'reset' && (
              <div className="space-y-4">
                {resetStep === 'request' ? (
                  <form onSubmit={handleResetRequest} className="space-y-4">
                    <p className="text-xs text-purple-800/80 leading-relaxed">
                      Enter the email associated with your account. A 6-digit recovery code will be simulated immediately.
                    </p>
                    <div>
                      <label className="block text-xs font-bold text-purple-950 mb-1">
                        Registered Email
                      </label>
                      <input
                        type="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="alex@memostore.app"
                        required
                        className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 px-3 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-xl border border-purple-400 bg-purple-600 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-purple-700 transition"
                    >
                      Send Verification Code
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleResetConfirm} className="space-y-4">
                    <div className="rounded-xl border border-purple-200 bg-purple-50/60 p-3 text-xs text-purple-900">
                      <span className="font-bold">Demo Verification Code: </span>
                      <code className="rounded bg-purple-200 px-1.5 py-0.5 font-mono text-purple-900 font-bold">
                        849201
                      </code>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-purple-950 mb-1">
                        6-Digit Security Code
                      </label>
                      <input
                        type="text"
                        value={resetCode}
                        onChange={(e) => setResetCode(e.target.value)}
                        required
                        className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 px-3 font-mono text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-purple-950 mb-1">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={resetNewPassword}
                        onChange={(e) => setResetNewPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full rounded-xl border border-purple-200 bg-purple-50/30 py-2.5 px-3 text-xs text-purple-950 focus:border-purple-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setResetStep('request')}
                        className="rounded-xl border border-purple-200 bg-white px-3 py-2 text-xs font-medium text-purple-800"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 rounded-xl border border-purple-400 bg-purple-600 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-purple-700 transition"
                      >
                        Update Password & Log In
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Benefits Showcase Card */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-purple-200/90 bg-white p-6 shadow-xs sm:p-7">
              <h3 className="font-display-title text-base font-bold text-purple-950 mb-4">
                Why Join MemoStore?
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <GitFork className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-purple-950">Branch Continuity</h4>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-purple-800/70">
                      Save every choice and branch state so you can pick up exactly where you left off.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-purple-950">Endings Codex</h4>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-purple-800/70">
                      Collect victories, mysteries, and tragedies across multiple parallel storylines.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <Palette className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-purple-950">Personalized Atmosphere</h4>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-purple-800/70">
                      Save custom color mood palettes and sound synthesizer preferences directly to your profile.
                    </p>
                  </div>
                </div>
              </div>

              {/* Guest Reading Link */}
              <div className="mt-6 border-t border-purple-100 pt-4">
                <button
                  type="button"
                  onClick={onNavigateToLibrary}
                  className="flex w-full items-center justify-center gap-1 text-xs font-semibold text-purple-700 hover:text-purple-950 hover:underline"
                >
                  <span>Continue as Guest Adventurer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
