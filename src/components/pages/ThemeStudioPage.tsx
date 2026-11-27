import React from 'react';
import { 
  Palette, 
  Type, 
  Check, 
  RotateCcw, 
  Sparkles, 
  BookOpen, 
  Sun, 
  Moon, 
  Compass, 
  Layers,
  Sliders,
  Eye
} from 'lucide-react';
import { ThemeMoodSetting, TextSizeSetting, FontPreference } from '../../types';
import { THEMES, getThemeById } from '../../utils/theme';
import { soundEngine } from '../../utils/soundEngine';

interface ThemeStudioPageProps {
  currentTheme: ThemeMoodSetting;
  onChangeTheme: (themeId: ThemeMoodSetting) => void;
  currentTextSize: TextSizeSetting;
  onChangeTextSize: (size: TextSizeSetting) => void;
  currentFont: FontPreference;
  onChangeFont: (font: FontPreference) => void;
  onNavigateToReader: () => void;
  hasActiveStory: boolean;
}

export const ThemeStudioPage: React.FC<ThemeStudioPageProps> = ({
  currentTheme,
  onChangeTheme,
  currentTextSize,
  onChangeTextSize,
  currentFont,
  onChangeFont,
  onNavigateToReader,
  hasActiveStory,
}) => {
  const activeThemeObj = getThemeById(currentTheme);

  const handleSelectTheme = (id: ThemeMoodSetting) => {
    soundEngine.playClickSound();
    onChangeTheme(id);
  };

  const handleSelectFont = (font: FontPreference) => {
    soundEngine.playClickSound();
    onChangeFont(font);
  };

  const handleSelectSize = (size: TextSizeSetting) => {
    soundEngine.playClickSound();
    onChangeTextSize(size);
  };

  const handleResetDefaults = () => {
    soundEngine.playRewindSound();
    onChangeTheme('lilac-breeze');
    onChangeFont('serif');
    onChangeTextSize('base');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-purple-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600">
            <Palette className="h-4 w-4" />
            <span>Reading Ergonomics & Aesthetics</span>
          </div>
          <h1 className="mt-1 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-3xl">
            Theme & Typography Studio
          </h1>
          <p className="mt-1 text-sm text-purple-800/80">
            Tailor high-contrast reading palettes, font pairings, and sizing to your comfort.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-theme-reset"
            onClick={handleResetDefaults}
            className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-purple-800 shadow-2xs transition hover:bg-purple-50"
            title="Reset to default Lilac Breeze theme"
          >
            <RotateCcw className="h-3.5 w-3.5 text-purple-600" />
            <span>Reset Defaults</span>
          </button>

          {hasActiveStory && (
            <button
              id="btn-theme-return-reader"
              onClick={onNavigateToReader}
              className="flex items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Back to Reader</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Theme & Font Controls (7 cols) */}
        <div className="space-y-8 lg:col-span-7">
          {/* 1. Color Mood Palettes */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-display-title text-base font-bold text-purple-950">
                  Color Mood Palettes
                </h2>
                <p className="text-xs text-purple-700">
                  Carefully engineered for low eye strain across daytime and night reading.
                </p>
              </div>
              <span className="rounded-lg bg-purple-100 px-2.5 py-1 text-[11px] font-bold text-purple-800">
                Active: {activeThemeObj.name}
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {THEMES.map((theme) => {
                const isSelected = theme.id === currentTheme;

                return (
                  <button
                    key={theme.id}
                    id={`btn-select-theme-${theme.id}`}
                    onClick={() => handleSelectTheme(theme.id)}
                    className={`group relative flex flex-col rounded-2xl border p-4 text-left transition-all duration-200 shadow-2xs ${
                      isSelected
                        ? 'border-purple-600 bg-purple-50/70 ring-2 ring-purple-400/50'
                        : 'border-purple-200/80 bg-white hover:border-purple-300 hover:bg-purple-50/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {theme.category === 'dark' ? (
                          <Moon className="h-4 w-4 text-purple-400" />
                        ) : (
                          <Sun className="h-4 w-4 text-amber-500" />
                        )}
                        <span className="font-display-title text-sm font-bold text-purple-950">
                          {theme.name}
                        </span>
                      </div>
                      {isSelected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-700 text-white shadow-2xs">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-[11px] text-purple-700/80 line-clamp-1">
                      {theme.tagline}
                    </p>

                    {/* Color Swatch Preview */}
                    <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-black/5 bg-black/5 p-1.5">
                      <div
                        className="h-5 flex-1 rounded-lg shadow-2xs"
                        style={{ backgroundColor: theme.previewColors.bg }}
                        title="Canvas Background"
                      />
                      <div
                        className="h-5 flex-1 rounded-lg shadow-2xs"
                        style={{ backgroundColor: theme.previewColors.card }}
                        title="Story Card"
                      />
                      <div
                        className="h-5 flex-1 rounded-lg shadow-2xs"
                        style={{ backgroundColor: theme.previewColors.accent }}
                        title="Accent Color"
                      />
                      <div
                        className="h-5 flex-1 rounded-lg shadow-2xs"
                        style={{ backgroundColor: theme.previewColors.text }}
                        title="Primary Text"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Typography & Sizing */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-7">
            <div className="mb-4">
              <h2 className="font-display-title text-base font-bold text-purple-950">
                Typeface & Optical Sizing
              </h2>
              <p className="text-xs text-purple-700">
                Choose between classic literary serif and crisp modern grotesque typography.
              </p>
            </div>

            {/* Font family buttons */}
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                id="btn-font-serif"
                onClick={() => handleSelectFont('serif')}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                  currentFont === 'serif'
                    ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-400/50'
                    : 'border-purple-200 bg-white hover:border-purple-300'
                }`}
              >
                <div>
                  <span className="font-serif text-base font-bold text-purple-950">
                    Lora Literary Serif
                  </span>
                  <p className="text-[11px] text-purple-700">Warm, editorial novel feel</p>
                </div>
                {currentFont === 'serif' && <Check className="h-4 w-4 text-purple-700" />}
              </button>

              <button
                id="btn-font-sans"
                onClick={() => handleSelectFont('sans')}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                  currentFont === 'sans'
                    ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-400/50'
                    : 'border-purple-200 bg-white hover:border-purple-300'
                }`}
              >
                <div>
                  <span className="font-sans text-base font-bold text-purple-950">
                    Plus Jakarta Sans
                  </span>
                  <p className="text-[11px] text-purple-700">Modern, geometric readability</p>
                </div>
                {currentFont === 'sans' && <Check className="h-4 w-4 text-purple-700" />}
              </button>
            </div>

            {/* Text Size Slider Buttons */}
            <div className="mt-6 pt-5 border-t border-purple-100">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-purple-950">Reading Text Size</span>
                <span className="rounded-md bg-purple-100 px-2 py-0.5 font-mono text-xs font-bold uppercase text-purple-800">
                  {currentTextSize}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {(['sm', 'base', 'lg', 'xl'] as TextSizeSetting[]).map((size) => (
                  <button
                    key={size}
                    id={`btn-size-${size}`}
                    onClick={() => handleSelectSize(size)}
                    className={`flex flex-col items-center rounded-xl border py-2.5 transition ${
                      currentTextSize === size
                        ? 'border-purple-600 bg-purple-700 text-white shadow-2xs font-bold'
                        : 'border-purple-200 bg-white text-purple-900 hover:bg-purple-50 font-medium'
                    }`}
                  >
                    <span className="font-mono text-xs uppercase">{size}</span>
                    <span className="text-[10px] opacity-80">
                      {size === 'sm' ? '14px' : size === 'base' ? '16px' : size === 'lg' ? '18px' : '20px'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Reading Preview Sandbox (5 cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-purple-200/90 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between border-b border-purple-100 pb-3">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-purple-600" />
                <h3 className="font-display-title text-sm font-bold text-purple-950">
                  Live Reading Sample
                </h3>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                Real-Time Preview
              </span>
            </div>

            {/* Simulated Story Card using the chosen Theme, Font, and Size */}
            <div
              className={`rounded-2xl border p-5 shadow-xs transition-colors duration-300 ${
                currentFont === 'serif' ? 'font-serif' : 'font-sans'
              }`}
              style={{
                backgroundColor: activeThemeObj.previewColors.card,
                borderColor: activeThemeObj.previewColors.accent,
                color: activeThemeObj.previewColors.text,
              }}
            >
              {/* Fake Chapter Header */}
              <div className="flex items-center justify-between border-b pb-2.5 opacity-80 text-xs">
                <span>The Clockwork Vault • Act II</span>
                <span className="font-mono font-bold">Scene #14</span>
              </div>

              {/* Title */}
              <h4 className="mt-3 font-display-title text-lg font-bold">
                The Whispering Clockwork Mechanism
              </h4>

              {/* Sample Prose in selected size */}
              <div
                className={`mt-3 space-y-2 leading-relaxed ${
                  currentTextSize === 'sm'
                    ? 'text-xs'
                    : currentTextSize === 'base'
                    ? 'text-sm'
                    : currentTextSize === 'lg'
                    ? 'text-base'
                    : 'text-lg'
                }`}
              >
                <p>
                  The brass gears grind with a quiet, musical resonance. Dust motes dance in the shaft of amber lamplight piercing through the vault's high arches.
                </p>
                <p>
                  Before you sit two heavy bronze pedestals: one holds the mercury sphere, the other a sealed cylindrical cylinder with ciphered rings.
                </p>
              </div>

              {/* Sample Choice Buttons */}
              <div className="mt-5 space-y-2">
                <div
                  className="rounded-xl border p-2.5 text-xs font-semibold shadow-2xs transition opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: activeThemeObj.previewColors.bg,
                    borderColor: activeThemeObj.previewColors.accent,
                  }}
                >
                  <span className="opacity-70 font-mono text-[10px] block">Option 1 • [Clever]</span>
                  <span>Align the cryptographic cipher rings to the celestial equinox</span>
                </div>

                <div
                  className="rounded-xl border p-2.5 text-xs font-semibold shadow-2xs transition opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: activeThemeObj.previewColors.bg,
                    borderColor: activeThemeObj.previewColors.accent,
                  }}
                >
                  <span className="opacity-70 font-mono text-[10px] block">Option 2 • [Bold]</span>
                  <span>Extract the glowing mercury sphere directly with your gauntlet</span>
                </div>
              </div>
            </div>

            {hasActiveStory && (
              <button
                id="btn-apply-theme-to-story"
                onClick={onNavigateToReader}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-3 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
              >
                <BookOpen className="h-4 w-4" />
                <span>Return to Active Story</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
