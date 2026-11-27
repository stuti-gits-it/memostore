import React, { useState, useEffect } from 'react';
import { 
  X, 
  Palette, 
  Check, 
  Sun, 
  Moon, 
  Type, 
  Sparkles,
  Sliders,
  CheckCircle2
} from 'lucide-react';
import { ThemeMoodSetting, TextSizeSetting, FontPreference } from '../types';
import { THEMES, getThemeById } from '../utils/theme';

interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: ThemeMoodSetting;
  onChangeTheme: (theme: ThemeMoodSetting) => void;
  currentTextSize: TextSizeSetting;
  onChangeTextSize: (size: TextSizeSetting) => void;
  currentFont: FontPreference;
  onChangeFont: (font: FontPreference) => void;
}

export const ThemeModal: React.FC<ThemeModalProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onChangeTheme,
  currentTextSize,
  onChangeTextSize,
  currentFont,
  onChangeFont,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'light' | 'dark'>('all');

  // Close on Escape key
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

  const filteredThemes = THEMES.filter((t) => {
    if (activeCategory === 'all') return true;
    return t.category === activeCategory;
  });

  const activeThemeObj = getThemeById(currentTheme);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="theme-customizer-modal"
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-purple-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-purple-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 shadow-xs">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display-title text-xl font-bold text-purple-950">
                  Theme & Reading Customizer
                </h2>
                <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-purple-800">
                  {activeThemeObj.name}
                </span>
              </div>
              <p className="text-xs text-purple-700/80">
                Personalize colors, atmosphere, and typography according to your reading comfort
              </p>
            </div>
          </div>
          <button
            id="btn-close-theme-modal"
            onClick={onClose}
            className="rounded-xl p-2 text-purple-400 transition hover:bg-purple-50 hover:text-purple-800"
            title="Close Customizer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto py-5 space-y-6 pr-1">
          {/* Category Filter Tabs */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-900">
                Atmosphere Palette
              </span>
              <span className="text-[11px] text-purple-600">
                Click any theme to apply immediately
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-purple-50/80 p-1 border border-purple-100">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
                  activeCategory === 'all'
                    ? 'bg-white text-purple-950 shadow-xs'
                    : 'text-purple-700 hover:text-purple-950'
                }`}
              >
                All Palettes ({THEMES.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory('light')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
                  activeCategory === 'light'
                    ? 'bg-white text-purple-950 shadow-xs'
                    : 'text-purple-700 hover:text-purple-950'
                }`}
              >
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                <span>Light ({THEMES.filter(t => t.category === 'light').length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory('dark')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
                  activeCategory === 'dark'
                    ? 'bg-white text-purple-950 shadow-xs'
                    : 'text-purple-700 hover:text-purple-950'
                }`}
              >
                <Moon className="h-3.5 w-3.5 text-purple-600" />
                <span>Dark & Dusk ({THEMES.filter(t => t.category === 'dark').length})</span>
              </button>
            </div>
          </div>

          {/* Theme Grid */}
          <div className="grid gap-3.5 sm:grid-cols-2">
            {filteredThemes.map((theme) => {
              const isSelected = currentTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  id={`theme-option-${theme.id}`}
                  type="button"
                  onClick={() => onChangeTheme(theme.id)}
                  className={`group relative flex flex-col rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50/70 ring-2 ring-purple-500/30 shadow-sm'
                      : 'border-purple-200 bg-white hover:border-purple-300 hover:bg-purple-50/30 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display-title text-sm font-bold text-purple-950">
                          {theme.name}
                        </span>
                        <span className="rounded-md border border-purple-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 uppercase">
                          {theme.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-purple-800/80 line-clamp-1">
                        {theme.tagline}
                      </p>
                    </div>

                    {/* Checkmark or Selection circle */}
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${
                        isSelected
                          ? 'bg-purple-600 text-white shadow-xs'
                          : 'border border-purple-200 bg-purple-50 text-transparent group-hover:border-purple-300'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Swatch Previews */}
                  <div className="mt-3 flex items-center justify-between border-t border-purple-100/80 pt-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold text-purple-600 mr-1">Palette:</span>
                      <div 
                        className="h-4 w-4 rounded-full border border-black/10 shadow-2xs" 
                        style={{ backgroundColor: theme.previewColors.bg }}
                        title="Canvas Background"
                      />
                      <div 
                        className="h-4 w-4 rounded-full border border-black/10 shadow-2xs" 
                        style={{ backgroundColor: theme.previewColors.card }}
                        title="Card Background"
                      />
                      <div 
                        className="h-4 w-4 rounded-full border border-black/10 shadow-2xs" 
                        style={{ backgroundColor: theme.previewColors.accent }}
                        title="Primary Accent"
                      />
                      <div 
                        className="h-4 w-4 rounded-full border border-black/10 shadow-2xs" 
                        style={{ backgroundColor: theme.previewColors.text }}
                        title="Typography Tone"
                      />
                    </div>

                    <span className="text-[11px] font-bold text-purple-700">
                      {isSelected ? 'Active' : 'Apply'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Typography Settings Section */}
          <div className="rounded-2xl border border-purple-200 bg-purple-50/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <Type className="h-4 w-4 text-purple-700" />
              <h3 className="font-display-title text-xs font-bold uppercase tracking-wider text-purple-950">
                Typography & Story Layout
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Font Style */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-purple-900">
                  Reading Typeface
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeFont('serif')}
                    className={`rounded-xl border p-2.5 text-center text-xs font-serif-story transition ${
                      currentFont === 'serif'
                        ? 'border-purple-600 bg-white font-bold text-purple-950 shadow-xs ring-1 ring-purple-400'
                        : 'border-purple-200 bg-white/70 text-purple-800 hover:bg-white'
                    }`}
                  >
                    Storyteller Serif
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeFont('sans')}
                    className={`rounded-xl border p-2.5 text-center text-xs font-sans transition ${
                      currentFont === 'sans'
                        ? 'border-purple-600 bg-white font-bold text-purple-950 shadow-xs ring-1 ring-purple-400'
                        : 'border-purple-200 bg-white/70 text-purple-800 hover:bg-white'
                    }`}
                  >
                    Modern Sans
                  </button>
                </div>
              </div>

              {/* Text Size */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-purple-900">
                  Font Scale ({currentTextSize.toUpperCase()})
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['sm', 'base', 'lg', 'xl'] as TextSizeSetting[]).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onChangeTextSize(size)}
                      className={`rounded-xl border py-2 text-center text-xs font-mono font-bold transition ${
                        currentTextSize === size
                          ? 'border-purple-600 bg-purple-600 text-white shadow-xs'
                          : 'border-purple-200 bg-white text-purple-900 hover:bg-purple-100'
                      }`}
                    >
                      {size.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-purple-100 pt-4">
          <div className="flex items-center gap-1.5 text-xs text-purple-700">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Preferences saved automatically</span>
          </div>

          <button
            id="btn-done-theme"
            type="button"
            onClick={onClose}
            className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/20 transition hover:bg-purple-700 active:scale-95"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
