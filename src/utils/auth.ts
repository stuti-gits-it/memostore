import { UserProfile, StoryGenre } from '../types';

interface StoredAccount {
  user: UserProfile;
  passwordHash: string; // Base64 simple hash for local client verification
}

const USERS_STORAGE_KEY = 'memostore_registered_users';
const CURRENT_USER_STORAGE_KEY = 'memostore_active_user';

// Simple client-side hash function for demo validation
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return 'h_' + Math.abs(hash).toString(36);
}

// Pre-seeded starter accounts so the user can test authentication immediately
const DEFAULT_ACCOUNTS: StoredAccount[] = [
  {
    user: {
      id: 'usr_alex_vance',
      name: 'Alex Vance',
      email: 'alex@memostore.app',
      avatarColor: 'bg-purple-600',
      createdAt: Date.now() - 86400000 * 7,
      favoriteGenre: 'Sci-Fi',
      bio: 'Temporal cartographer and narrative enthusiast.',
      savedStoriesCount: 3,
    },
    passwordHash: simpleHash('password123'),
  },
  {
    user: {
      id: 'usr_maya_lin',
      name: 'Maya Lin',
      email: 'maya@memostore.app',
      avatarColor: 'bg-indigo-600',
      createdAt: Date.now() - 86400000 * 14,
      favoriteGenre: 'Mystery Noir',
      bio: 'Lover of branching mysteries and hidden endings.',
      savedStoriesCount: 2,
    },
    passwordHash: simpleHash('password123'),
  },
];

function getStoredAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse users from storage', e);
  }
  // Initialize with default demo accounts if none exist
  saveStoredAccounts(DEFAULT_ACCOUNTS);
  return DEFAULT_ACCOUNTS;
}

function saveStoredAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(accounts));
  } catch (e) {
    console.error('Failed to save users to storage', e);
  }
}

export function getCurrentUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to parse active user', e);
  }
  return null;
}

export function saveCurrentUser(user: UserProfile | null): void {
  try {
    if (user) {
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    }
  } catch (e) {
    console.error('Failed to save active user', e);
  }
}

export interface SignUpParams {
  name: string;
  email: string;
  password: string;
  favoriteGenre?: StoryGenre;
  avatarColor?: string;
  bio?: string;
}

export function signUp(params: SignUpParams): { success: boolean; user?: UserProfile; error?: string } {
  const accounts = getStoredAccounts();
  const normalizedEmail = params.email.trim().toLowerCase();

  // Basic validation
  if (!params.name.trim()) {
    return { success: false, error: 'Please enter your full name.' };
  }
  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }
  if (!params.password || params.password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters long.' };
  }

  // Duplicate email check
  const exists = accounts.some((a) => a.user.email.toLowerCase() === normalizedEmail);
  if (exists) {
    return { success: false, error: 'An account with this email already exists. Please log in.' };
  }

  const newUser: UserProfile = {
    id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: params.name.trim(),
    email: normalizedEmail,
    avatarColor: params.avatarColor || 'bg-purple-600',
    createdAt: Date.now(),
    favoriteGenre: params.favoriteGenre || 'Fantasy',
    bio: params.bio?.trim() || 'Avid reader exploring infinite story branches.',
    savedStoriesCount: 0,
  };

  const newAccount: StoredAccount = {
    user: newUser,
    passwordHash: simpleHash(params.password),
  };

  accounts.push(newAccount);
  saveStoredAccounts(accounts);
  saveCurrentUser(newUser);

  return { success: true, user: newUser };
}

export function logIn(email: string, password: string): { success: boolean; user?: UserProfile; error?: string } {
  const accounts = getStoredAccounts();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    return { success: false, error: 'Please enter your email address.' };
  }
  if (!password) {
    return { success: false, error: 'Please enter your password.' };
  }

  const account = accounts.find((a) => a.user.email.toLowerCase() === normalizedEmail);
  if (!account) {
    return { success: false, error: 'No account found with this email. Try signing up.' };
  }

  if (account.passwordHash !== simpleHash(password)) {
    return { success: false, error: 'Incorrect password. Please try again.' };
  }

  saveCurrentUser(account.user);
  return { success: true, user: account.user };
}

export function logOut(): void {
  saveCurrentUser(null);
}

export function quickDemoLogin(accountKey: 'alex' | 'maya'): UserProfile {
  const accounts = getStoredAccounts();
  const target = accountKey === 'alex' ? 'alex@memostore.app' : 'maya@memostore.app';
  const found = accounts.find((a) => a.user.email === target);
  
  if (found) {
    saveCurrentUser(found.user);
    return found.user;
  }
  
  // Fallback if modified
  const fallback = DEFAULT_ACCOUNTS[0].user;
  saveCurrentUser(fallback);
  return fallback;
}

export function updateProfile(userId: string, updates: Partial<UserProfile>): UserProfile | null {
  const accounts = getStoredAccounts();
  const index = accounts.findIndex((a) => a.user.id === userId);
  if (index === -1) return null;

  const updatedUser: UserProfile = {
    ...accounts[index].user,
    ...updates,
  };

  accounts[index].user = updatedUser;
  saveStoredAccounts(accounts);
  saveCurrentUser(updatedUser);

  return updatedUser;
}

export function resetPassword(email: string, newPassword: string): { success: boolean; error?: string } {
  const accounts = getStoredAccounts();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    return { success: false, error: 'Please enter your email address.' };
  }
  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: 'New password must be at least 6 characters.' };
  }

  const account = accounts.find((a) => a.user.email.toLowerCase() === normalizedEmail);
  if (!account) {
    return { success: false, error: 'No account registered under this email address.' };
  }

  account.passwordHash = simpleHash(newPassword);
  saveStoredAccounts(accounts);
  return { success: true };
}

export function getRegisteredUsersList(): UserProfile[] {
  return getStoredAccounts().map((a) => a.user);
}
