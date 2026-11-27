import React, { useState } from 'react';
import { 
  BookOpen, 
  RotateCcw, 
  Undo2, 
  History, 
  GitFork, 
  Library, 
  Type, 
  Palette,
  Sparkles,
  LogIn,
  UserPlus,
  User,
  ChevronDown,
  Volume2,
  VolumeX,
  Trophy,
  Sliders,
  SlidersHorizontal,
  Compass,
  Search
} from 'lucide-react';
import { 
  Story, 
  TextSizeSetting, 
  ThemeMoodSetting, 
  UserProfile, 
  SoundSettings,
  AppPage 
} from '../types';
import { getThemeById } from '../utils/theme';
import { UserProfileDropdown } from './UserProfileDropdown';

interface NavbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  activeStory: Story | null;
  historyCount: number;
  onRestart: () => void;
  onUndo: () => void;
  canUndo: boolean;
  textSize: TextSizeSetting;
  onChangeTextSize: (size: TextSizeSetting) => void;
  themeMood: ThemeMoodSetting;
  soundSettings: SoundSettings;
  currentStep: number;
  currentUser: UserProfile | null;
  onOpenAuthModal: (mode: 'login' | 'signup') => void;
  onLogOut: () => void;
  discoveredEndingsCount: number;
  totalStoriesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  activeStory,
  historyCount,
  onRestart,
  onUndo,
  canUndo,
  textSize,
  onChangeTextSize,
  themeMood,
  soundSettings,
  currentStep,
  currentUser,
  onOpenAuthModal,
  onLogOut,
  discoveredEndingsCount,
  totalStoriesCount,
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const nextTextSize = (): TextSizeSetting => {
    if (textSize === 'sm') return 'base';
    if (textSize === 'base') return 'lg';
    if (textSize === 'lg') return 'xl';
    return 'sm';
  };

  const activeThemeObj = getThemeById(themeMood);

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const navItems = [
    {
      id: 'library' as AppPage,
      label: 'Library',
      icon: <Library className="h-4 w-4" />,
      badge: null,
    },
    {
      id: 'search' as AppPage,
      label: 'Search',
      icon: <Search className="h-4 w-4" />,
      badge: null,
    },
    {
      id: 'reader' as AppPage,
      label: 'Reader',
      icon: <BookOpen className="h-4 w-4" />,
      badge: activeStory ? `Step ${currentStep}` : null,
      badgeColor: 'bg-purple-600 text-white',
    },
    {
      id: 'map' as AppPage,
      label: 'Story Map',
      icon: <GitFork className="h-4 w-4" />,
      badge: null,
    },
    {
      id: 'history' as AppPage,
      label: 'Decision Log',
      icon: <History className="h-4 w-4" />,
      badge: historyCount > 0 ? historyCount.toString() : null,
      badgeColor: 'bg-purple-100 text-purple-800 font-bold',
    },
    {
      id: 'codex' as AppPage,
      label: 'Endings Codex',
      icon: <Trophy className="h-4 w-4" />,
      badge: discoveredEndingsCount > 0 ? `${discoveredEndingsCount}` : null,
      badgeColor: 'bg-amber-100 text-amber-900 font-bold',
    },
    {
      id: 'theme' as AppPage,
      label: 'Theme Studio',
      icon: <Palette className="h-4 w-4" />,
      badge: null,
    },
    {
      id: 'sound' as AppPage,
      label: 'Sound Studio',
      icon: soundSettings.sfxEnabled ? (
        <Volume2 className="h-4 w-4" />
      ) : (
        <VolumeX className="h-4 w-4" />
      ),
      badge: soundSettings.ambientEnabled ? 'OST' : null,
      badgeColor: 'bg-emerald-500 text-white animate-pulse',
    },
    {
      id: 'auth' as AppPage,
      label: currentUser ? 'Account' : 'Sign In',
      icon: <User className="h-4 w-4" />,
      badge: currentUser ? 'Pro' : null,
      badgeColor: 'bg-purple-200 text-purple-900 font-bold',
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-purple-200/70 bg-white/95 backdrop-blur-md shadow-xs transition-colors">
      {/* Top Utility Bar: Brand + Quick Actions */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Brand */}
        <button
          id="nav-brand-button"
          onClick={() => onNavigate('library')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          title="Return to Story Library"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-300 bg-purple-100/80 text-purple-700 shadow-xs transition group-hover:scale-105 group-hover:border-purple-400 group-hover:bg-purple-200/70">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-display-title text-base font-bold tracking-tight text-purple-950 sm:text-lg">
              <span>memostore</span>
              <span className="hidden rounded-full border border-purple-200 bg-purple-100/70 px-2 py-0.5 text-[10px] font-sans font-semibold text-purple-700 md:inline-block">
                branching pages
              </span>
            </div>
            <p className="text-[11px] text-purple-600/80 hidden sm:block">
              Interactive Storytelling Experience
            </p>
          </div>
        </button>

        {/* Story In-Progress Pill & Controls */}
        <div className="flex items-center gap-2">
          {activeStory && activePage === 'reader' && (
            <div className="flex items-center gap-1.5">
              {/* Undo Last Choice */}
              <button
                id="nav-undo-choice-button"
                onClick={onUndo}
                disabled={!canUndo}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                  canUndo
                    ? 'border-purple-200 bg-white text-purple-900 hover:border-purple-300 hover:bg-purple-50 shadow-xs'
                    : 'cursor-not-allowed border-purple-100 bg-purple-50/50 text-purple-300'
                }`}
                title="Undo last choice (Step back)"
              >
                <Undo2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Undo</span>
              </button>

              {/* Restart Button */}
              <button
                id="nav-restart-story-button"
                onClick={onRestart}
                className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1.5 text-xs font-medium text-purple-800 shadow-xs transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                title="Restart this story"
              >
                <RotateCcw className="h-3.5 w-3.5 text-rose-500" />
                <span className="hidden sm:inline">Restart</span>
              </button>
            </div>
          )}

          {/* Quick Search Button */}
          <button
            id="nav-search-quick-button"
            onClick={() => onNavigate('search')}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold shadow-xs transition ${
              activePage === 'search'
                ? 'border-purple-600 bg-purple-600 text-white'
                : 'border-purple-200 bg-white text-purple-900 hover:border-purple-300 hover:bg-purple-50'
            }`}
            title="Search stories, scenes, and choices"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
          </button>

          {/* Quick Reading font size toggle */}
          <button
            id="nav-text-size-button"
            onClick={() => onChangeTextSize(nextTextSize())}
            className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1.5 text-xs font-medium text-purple-900 shadow-xs transition hover:border-purple-300 hover:bg-purple-50"
            title={`Adjust text size (Current: ${textSize.toUpperCase()})`}
          >
            <Type className="h-3.5 w-3.5 text-purple-500" />
            <span className="text-[11px] uppercase font-mono font-semibold">{textSize}</span>
          </button>

          {/* AUTHENTICATION CONTROLS */}
          <div className="relative pl-1">
            {currentUser ? (
              <div>
                <button
                  id="nav-user-profile-button"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50/70 py-1 pl-1.5 pr-2.5 text-xs font-semibold text-purple-950 shadow-xs transition hover:border-purple-300 hover:bg-purple-100/70"
                  title={`Signed in as ${currentUser.name}`}
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${currentUser.avatarColor} font-mono text-[10px] font-bold text-white`}
                  >
                    {getUserInitials(currentUser.name)}
                  </div>
                  <span className="hidden md:inline max-w-[100px] truncate text-xs">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="h-3 w-3 text-purple-500" />
                </button>

                <UserProfileDropdown
                  user={currentUser}
                  isOpen={isProfileOpen}
                  onClose={() => setIsProfileOpen(false)}
                  onOpenThemeModal={() => onNavigate('theme')}
                  onNavigateToAuth={() => onNavigate('auth')}
                  onLogOut={onLogOut}
                  discoveredEndingsCount={discoveredEndingsCount}
                  totalStoriesCount={totalStoriesCount}
                />
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  id="nav-login-button"
                  onClick={() => onNavigate('auth')}
                  className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-purple-900 shadow-xs transition hover:border-purple-300 hover:bg-purple-50"
                  title="Sign in to your explorer account"
                >
                  <LogIn className="h-3.5 w-3.5 text-purple-600" />
                  <span>Sign In</span>
                </button>

                <button
                  id="nav-signup-button"
                  onClick={() => onNavigate('auth')}
                  className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-purple-400 bg-purple-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-700"
                  title="Create or manage explorer account"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Join</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dedicated Page Tabs Navigation */}
      <div className="border-t border-purple-100/80 bg-purple-50/40">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-1.5 scrollbar-none sm:px-6">
          {navItems.map((item) => {
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-purple-700 text-white shadow-2xs'
                    : 'text-purple-800 hover:bg-purple-100/70 hover:text-purple-950'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] ${
                      item.badgeColor || (isActive ? 'bg-white/20 text-white' : 'bg-purple-200 text-purple-900')
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
