import { ThemeMoodSetting, ThemeDefinition, FontPreference } from '../types';

export const THEMES: ThemeDefinition[] = [
  {
    id: 'lilac-breeze',
    name: 'Lilac Breeze',
    tagline: 'Soft daylight lavender with crisp royal accents',
    category: 'light',
    canvasBg: 'bg-[#faf7fd]',
    cardBg: 'bg-white/95',
    cardBorder: 'border-purple-200/90',
    textHeading: 'text-purple-950',
    textBody: 'text-neutral-800',
    textMuted: 'text-purple-700/80',
    accentBg: 'bg-purple-600',
    accentText: 'text-white',
    accentBorder: 'border-purple-400',
    previewColors: {
      bg: '#faf7fd',
      card: '#ffffff',
      accent: '#9333ea',
      text: '#2e1065',
    },
  },
  {
    id: 'royal-purple',
    name: 'Royal Amethyst',
    tagline: 'Regal violet tones with enriched contrast',
    category: 'light',
    canvasBg: 'bg-[#f4effa]',
    cardBg: 'bg-white/95',
    cardBorder: 'border-purple-300',
    textHeading: 'text-purple-950',
    textBody: 'text-neutral-900',
    textMuted: 'text-purple-800',
    accentBg: 'bg-indigo-600',
    accentText: 'text-white',
    accentBorder: 'border-indigo-400',
    previewColors: {
      bg: '#f4effa',
      card: '#ffffff',
      accent: '#4f46e5',
      text: '#1e1b4b',
    },
  },
  {
    id: 'blush-orchid',
    name: 'Blush Orchid',
    tagline: 'Warm petal pinks and gentle orchid highlights',
    category: 'light',
    canvasBg: 'bg-[#fbf6fa]',
    cardBg: 'bg-white/95',
    cardBorder: 'border-fuchsia-200',
    textHeading: 'text-fuchsia-950',
    textBody: 'text-neutral-900',
    textMuted: 'text-fuchsia-800',
    accentBg: 'bg-fuchsia-600',
    accentText: 'text-white',
    accentBorder: 'border-fuchsia-400',
    previewColors: {
      bg: '#fbf6fa',
      card: '#ffffff',
      accent: '#c026d3',
      text: '#4a044e',
    },
  },
  {
    id: 'cozy-parchment',
    name: 'Cozy Parchment',
    tagline: 'Warm bookish vanilla with plum and vintage violet ink',
    category: 'light',
    canvasBg: 'bg-[#fcfaf5]',
    cardBg: 'bg-[#fffdf9]',
    cardBorder: 'border-amber-200/80',
    textHeading: 'text-[#2a1727]',
    textBody: 'text-[#3d2b38]',
    textMuted: 'text-purple-900/70',
    accentBg: 'bg-purple-800',
    accentText: 'text-amber-50',
    accentBorder: 'border-purple-600',
    previewColors: {
      bg: '#fcfaf5',
      card: '#fffdf9',
      accent: '#6b21a8',
      text: '#2a1727',
    },
  },
  {
    id: 'midnight-violet',
    name: 'Midnight Violet',
    tagline: 'Sleek dark violet canvas with luminous amethyst glow',
    category: 'dark',
    canvasBg: 'bg-[#0f0c1a]',
    cardBg: 'bg-[#181427]/95',
    cardBorder: 'border-purple-800/60',
    textHeading: 'text-purple-100',
    textBody: 'text-neutral-200',
    textMuted: 'text-purple-300/80',
    accentBg: 'bg-purple-500',
    accentText: 'text-white',
    accentBorder: 'border-purple-400',
    previewColors: {
      bg: '#0f0c1a',
      card: '#181427',
      accent: '#a855f7',
      text: '#f3e8ff',
    },
  },
  {
    id: 'lavender-dusk',
    name: 'Lavender Dusk',
    tagline: 'Deep twilight indigo with neon violet highlights',
    category: 'dark',
    canvasBg: 'bg-[#141224]',
    cardBg: 'bg-[#1e1b36]/95',
    cardBorder: 'border-indigo-800/60',
    textHeading: 'text-indigo-100',
    textBody: 'text-neutral-200',
    textMuted: 'text-indigo-300/80',
    accentBg: 'bg-indigo-500',
    accentText: 'text-white',
    accentBorder: 'border-indigo-400',
    previewColors: {
      bg: '#141224',
      card: '#1e1b36',
      accent: '#6366f1',
      text: '#e0e7ff',
    },
  },
];

const THEME_STORAGE_KEY = 'memostore_theme_setting';
const FONT_STORAGE_KEY = 'memostore_font_setting';

export function getStoredTheme(): ThemeMoodSetting {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMoodSetting;
    if (stored && THEMES.some((t) => t.id === stored)) {
      return stored;
    }
  } catch (e) {}
  return 'lilac-breeze';
}

export function setStoredTheme(themeId: ThemeMoodSetting): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
  } catch (e) {}
}

export function getStoredFont(): FontPreference {
  try {
    const stored = localStorage.getItem(FONT_STORAGE_KEY) as FontPreference;
    if (stored === 'serif' || stored === 'sans') return stored;
  } catch (e) {}
  return 'serif';
}

export function setStoredFont(font: FontPreference): void {
  try {
    localStorage.setItem(FONT_STORAGE_KEY, font);
  } catch (e) {}
}

export function getThemeById(id: ThemeMoodSetting): ThemeDefinition {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}
