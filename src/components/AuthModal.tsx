import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Lock, 
  Sparkles, 
  LogIn, 
  UserPlus, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle2, 
  Compass, 
  Zap,
  BookOpen
} from 'lucide-react';
import { UserProfile, StoryGenre } from '../types';
import { logIn, signUp, quickDemoLogin } from '../utils/auth';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup';
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Signup fields
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupGenre, setSignupGenre] = useState<StoryGenre>('Fantasy');
  const [signupAvatarColor, setSignupAvatarColor] = useState('bg-purple-600');

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Sync initialMode when modal opens
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMessage(null);
      setSuccessMessage(null);
    }
  }, [isOpen, initialMode]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      const res = logIn(loginEmail, loginPassword);
      setIsLoading(false);

      if (res.success && res.user) {
        setSuccessMessage(`Welcome back, ${res.user.name}!`);
        setTimeout(() => {
          onSuccess(res.user!);
          onClose();
        }, 600);
      } else {
        setErrorMessage(res.error || 'Authentication failed. Please verify your credentials.');
      }
    }, 300);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (signupPassword !== signupConfirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter your password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = signUp({
        name: signupName,
        email: signupEmail,
        password: signupPassword,
        favoriteGenre: signupGenre,
        avatarColor: signupAvatarColor,
      });
      setIsLoading(false);

      if (res.success && res.user) {
        setSuccessMessage(`Account created successfully! Welcome, ${res.user.name}!`);
        setTimeout(() => {
          onSuccess(res.user!);
          onClose();
        }, 700);
      } else {
        setErrorMessage(res.error || 'Registration failed. Please try again.');
      }
    }, 300);
  };

  const handleQuickDemo = (role: 'alex' | 'maya') => {
    setIsLoading(true);
    setErrorMessage(null);
    setTimeout(() => {
      const user = quickDemoLogin(role);
      setIsLoading(false);
      setSuccessMessage(`Logged in as demo explorer ${user.name}!`);
      setTimeout(() => {
        onSuccess(user);
        onClose();
      }, 500);
    }, 250);
  };

  const avatarColors = [
    { label: 'Royal Purple', class: 'bg-purple-600' },
    { label: 'Deep Indigo', class: 'bg-indigo-600' },
    { label: 'Fuchsia', class: 'bg-fuchsia-600' },
    { label: 'Teal', class: 'bg-teal-600' },
    { label: 'Rose', class: 'bg-rose-600' },
    { label: 'Amber', class: 'bg-amber-600' },
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="auth-modal-panel"
        className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-purple-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-purple-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 shadow-xs">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display-title text-lg font-bold text-purple-950">
                {mode === 'login' ? 'Welcome Back' : 'Join memostore'}
              </h2>
              <p className="text-xs text-purple-700/80">
                {mode === 'login' 
                  ? 'Sign in to access your story journey' 
                  : 'Create an account to save endings & stats'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-auth-modal"
            onClick={onClose}
            className="rounded-xl p-2 text-purple-400 transition hover:bg-purple-50 hover:text-purple-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="mt-4 flex rounded-xl bg-purple-50/80 p-1 border border-purple-100">
          <button
            type="button"
            id="tab-auth-login"
            onClick={() => {
              setMode('login');
              setErrorMessage(null);
            }}
            className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition ${
              mode === 'login'
                ? 'bg-white text-purple-950 shadow-xs'
                : 'text-purple-700 hover:text-purple-950'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Log In</span>
          </button>

          <button
            type="button"
            id="tab-auth-signup"
            onClick={() => {
              setMode('signup');
              setErrorMessage(null);
            }}
            className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition ${
              mode === 'signup'
                ? 'bg-white text-purple-950 shadow-xs'
                : 'text-purple-700 hover:text-purple-950'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Create Account</span>
          </button>
        </div>

        {/* Alerts */}
        {errorMessage && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto pt-4 pr-1">
          {mode === 'login' ? (
            /* Log In Form */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-purple-950">
                  Email Address
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-purple-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="input-login-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. alex@memostore.app"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 pl-9 pr-3 py-2 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400/30"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-purple-950">
                  Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-purple-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    id="input-login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 pl-9 pr-10 py-2 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-purple-400 hover:text-purple-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                id="btn-submit-login"
                type="submit"
                disabled={isLoading}
                className="mt-2 w-full rounded-xl bg-purple-600 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/20 transition hover:bg-purple-700 active:scale-95 disabled:opacity-60"
              >
                {isLoading ? 'Signing In...' : 'Log In to memostore'}
              </button>

              {/* 1-Click Quick Demo Login */}
              <div className="pt-3 border-t border-purple-100">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-purple-700">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  <span>Instant 1-Click Demo Accounts</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    id="btn-demo-alex"
                    onClick={() => handleQuickDemo('alex')}
                    className="flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50/50 p-2 text-left transition hover:border-purple-300 hover:bg-purple-100/60"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-600 font-bold text-[10px] text-white">
                      AV
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-purple-950">Alex Vance</div>
                      <div className="text-[10px] text-purple-600">Sci-Fi Explorer</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="btn-demo-maya"
                    onClick={() => handleQuickDemo('maya')}
                    className="flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50/50 p-2 text-left transition hover:border-purple-300 hover:bg-purple-100/60"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 font-bold text-[10px] text-white">
                      ML
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-purple-950">Maya Lin</div>
                      <div className="text-[10px] text-purple-600">Mystery Sleuth</div>
                    </div>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* Sign Up Form */
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-purple-950">
                  Full Name
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-purple-400">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    id="input-signup-name"
                    type="text"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 pl-9 pr-3 py-2 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400/30"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-purple-950">
                  Email Address
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-purple-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="input-signup-email"
                    type="email"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="e.g. elena@example.com"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/30 pl-9 pr-3 py-2 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-purple-950">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="input-signup-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 px-3 py-2 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-purple-950">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id="input-signup-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full rounded-xl border border-purple-200 bg-purple-50/30 px-3 py-2 text-xs text-purple-950 placeholder-purple-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400/30"
                    />
                  </div>
                </div>
              </div>

              {/* Preferred Story Genre */}
              <div>
                <label className="mb-1 block text-xs font-bold text-purple-950">
                  Favorite Story Genre
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(['Fantasy', 'Sci-Fi', 'Mystery Noir', 'Cyberpunk', 'Adventure'] as StoryGenre[]).map((genre) => (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => setSignupGenre(genre)}
                      className={`flex-1 min-w-[90px] rounded-xl border py-1.5 px-2 text-center text-xs font-semibold transition ${
                        signupGenre === genre
                          ? 'border-purple-600 bg-purple-600 text-white shadow-2xs'
                          : 'border-purple-200 bg-white text-purple-900 hover:bg-purple-50'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Avatar Color */}
              <div>
                <label className="mb-1 block text-xs font-bold text-purple-950">
                  Avatar Color
                </label>
                <div className="flex items-center gap-2">
                  {avatarColors.map((color) => (
                    <button
                      key={color.class}
                      type="button"
                      onClick={() => setSignupAvatarColor(color.class)}
                      className={`h-6 w-6 rounded-full ${color.class} transition-transform ${
                        signupAvatarColor === color.class ? 'scale-125 ring-2 ring-purple-600 ring-offset-2' : 'opacity-80 hover:opacity-100'
                      }`}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>

              <button
                id="btn-submit-signup"
                type="submit"
                disabled={isLoading}
                className="mt-2 w-full rounded-xl bg-purple-600 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/20 transition hover:bg-purple-700 active:scale-95 disabled:opacity-60"
              >
                {isLoading ? 'Creating Account...' : 'Create Free Account'}
              </button>
            </form>
          )}
        </div>

        {/* Footer Toggle */}
        <div className="mt-4 border-t border-purple-100 pt-3 text-center">
          {mode === 'login' ? (
            <p className="text-xs text-purple-700">
              Don't have an account yet?{' '}
              <button
                type="button"
                id="btn-switch-to-signup"
                onClick={() => {
                  setMode('signup');
                  setErrorMessage(null);
                }}
                className="font-bold text-purple-950 underline hover:text-purple-700"
              >
                Sign up here
              </button>
            </p>
          ) : (
            <p className="text-xs text-purple-700">
              Already have an account?{' '}
              <button
                type="button"
                id="btn-switch-to-login"
                onClick={() => {
                  setMode('login');
                  setErrorMessage(null);
                }}
                className="font-bold text-purple-950 underline hover:text-purple-700"
              >
                Log in here
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
