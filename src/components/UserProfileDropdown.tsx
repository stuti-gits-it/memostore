import React, { useRef, useEffect } from 'react';
import { 
  User, 
  LogOut, 
  Palette, 
  Trophy, 
  GitFork, 
  Sparkles, 
  Mail, 
  Calendar,
  Check
} from 'lucide-react';
import { UserProfile } from '../types';

interface UserProfileDropdownProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onOpenThemeModal: () => void;
  onNavigateToAuth?: () => void;
  onLogOut: () => void;
  discoveredEndingsCount: number;
  totalStoriesCount: number;
}

export const UserProfileDropdown: React.FC<UserProfileDropdownProps> = ({
  user,
  isOpen,
  onClose,
  onOpenThemeModal,
  onNavigateToAuth,
  onLogOut,
  discoveredEndingsCount,
  totalStoriesCount,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const formattedDate = new Date(user.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    year: 'numeric',
  });

  return (
    <div
      ref={menuRef}
      id="user-profile-dropdown"
      className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-purple-200 bg-white p-4 shadow-xl shadow-purple-950/10 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      {/* User Identity Header */}
      <div className="flex items-center gap-3 border-b border-purple-100 pb-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${user.avatarColor} font-mono text-sm font-bold text-white shadow-xs`}
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-display-title text-sm font-bold text-purple-950">
              {user.name}
            </span>
            <span className="rounded-full bg-emerald-100 px-1.5 py-0.2 text-[9px] font-bold text-emerald-800">
              Active
            </span>
          </div>
          <p className="truncate text-xs text-purple-700/80">{user.email}</p>
          <div className="mt-0.5 flex items-center gap-1 text-[10px] text-purple-500">
            <Calendar className="h-3 w-3" />
            <span>Member since {formattedDate}</span>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="my-3 grid grid-cols-2 gap-2 rounded-xl bg-purple-50/60 p-2.5 border border-purple-100/80">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
            <Trophy className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="font-mono text-xs font-bold text-purple-950">
              {discoveredEndingsCount} Endings
            </div>
            <div className="text-[10px] text-purple-600">Discovered</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="font-mono text-xs font-bold text-purple-950">
              {user.favoriteGenre || 'Fantasy'}
            </div>
            <div className="text-[10px] text-purple-600">Fav Genre</div>
          </div>
        </div>
      </div>

      {/* Menu Actions */}
      <div className="space-y-1">
        <button
          type="button"
          id="btn-dropdown-profile-account"
          onClick={() => {
            onClose();
            if (onNavigateToAuth) onNavigateToAuth();
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-purple-900 transition hover:bg-purple-50 hover:text-purple-950"
        >
          <User className="h-4 w-4 text-purple-600" />
          <span>Explorer Profile & Security</span>
        </button>

        <button
          type="button"
          id="btn-dropdown-theme"
          onClick={() => {
            onClose();
            onOpenThemeModal();
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-purple-900 transition hover:bg-purple-50 hover:text-purple-950"
        >
          <Palette className="h-4 w-4 text-purple-600" />
          <span>Customize Theme & Font</span>
        </button>

        <div className="my-1 border-t border-purple-100" />

        <button
          type="button"
          id="btn-dropdown-logout"
          onClick={() => {
            onClose();
            onLogOut();
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-50"
        >
          <LogOut className="h-4 w-4 text-rose-500" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
};
