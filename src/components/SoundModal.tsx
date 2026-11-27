import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Volume1, 
  Sparkles, 
  Flame, 
  Lightbulb, 
  Shield, 
  ShieldAlert, 
  Trophy, 
  Skull, 
  RotateCcw, 
  X, 
  Radio, 
  Music, 
  Sliders
} from 'lucide-react';
import { SoundSettings } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface SoundModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SoundSettings;
  onUpdateSettings: (newSettings: SoundSettings) => void;
  currentAtmosphere?: string;
}

export const SoundModal: React.FC<SoundModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  currentAtmosphere = 'mystic',
}) => {
  const [activePreview, setActivePreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleToggleSfx = () => {
    const updated = !settings.sfxEnabled;
    soundEngine.setSfxEnabled(updated);
    onUpdateSettings({ ...settings, sfxEnabled: updated });
  };

  const handleToggleAmbient = () => {
    const updated = !settings.ambientEnabled;
    soundEngine.setAmbientEnabled(updated, currentAtmosphere);
    onUpdateSettings({ ...settings, ambientEnabled: updated });
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    soundEngine.setVolume(val);
    onUpdateSettings({ ...settings, volume: val });
  };

  const testSound = (name: string, fn: () => void) => {
    setActivePreview(name);
    soundEngine.ensureContext();
    fn();
    setTimeout(() => setActivePreview(null), 800);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/50 backdrop-blur-xs transition-opacity duration-200"
      onClick={onClose}
    >
      <div 
        id="sound-settings-modal"
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-purple-200/90 bg-white p-6 shadow-2xl transition-all sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Header */}
        <div className="flex items-center justify-between border-b border-purple-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-purple-200 bg-purple-100/70 text-purple-700 shadow-xs">
              <Volume2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display-title text-lg font-bold text-purple-950 sm:text-xl">
                Dramatic Sound Engine
              </h2>
              <p className="text-xs text-purple-700/80">
                Cinematic audio synthesis & atmospheric soundtrack
              </p>
            </div>
          </div>
          <button
            id="btn-close-sound-modal"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-purple-400 hover:bg-purple-100 hover:text-purple-700 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Master Controls Section */}
        <div className="mt-5 space-y-4">
          {/* Master Volume Slider */}
          <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-purple-950">
              <span className="flex items-center gap-1.5">
                {settings.volume === 0 ? (
                  <VolumeX className="h-4 w-4 text-purple-400" />
                ) : settings.volume < 0.5 ? (
                  <Volume1 className="h-4 w-4 text-purple-600" />
                ) : (
                  <Volume2 className="h-4 w-4 text-purple-600" />
                )}
                Master Volume
              </span>
              <span className="font-mono text-purple-700">
                {Math.round(settings.volume * 100)}%
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <input
                id="slider-sound-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.volume}
                onChange={handleVolumeChange}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-purple-200 accent-purple-600 focus:outline-none"
              />
            </div>
          </div>

          {/* SFX and Ambient Toggles */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Dramatic SFX Toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-purple-100 bg-purple-50/40 p-3.5">
              <div className="flex items-center gap-2.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${settings.sfxEnabled ? 'bg-purple-600 text-white' : 'bg-purple-200 text-purple-500'}`}>
                  <Sliders className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-purple-950">Dramatic SFX</div>
                  <div className="text-[10px] text-purple-700/80">Booms, stings & fanfares</div>
                </div>
              </div>
              <button
                id="toggle-sfx-button"
                type="button"
                onClick={handleToggleSfx}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.sfxEnabled ? 'bg-purple-600' : 'bg-purple-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                    settings.sfxEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Ambient Soundtrack Toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-purple-100 bg-purple-50/40 p-3.5">
              <div className="flex items-center gap-2.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${settings.ambientEnabled ? 'bg-indigo-600 text-white animate-pulse' : 'bg-purple-200 text-purple-500'}`}>
                  <Music className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-purple-950">
                    <span>Ambient Drone</span>
                    {settings.ambientEnabled && (
                      <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    )}
                  </div>
                  <div className="text-[10px] text-purple-700/80">Atmospheric synth pad</div>
                </div>
              </div>
              <button
                id="toggle-ambient-button"
                type="button"
                onClick={handleToggleAmbient}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.ambientEnabled ? 'bg-indigo-600' : 'bg-purple-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                    settings.ambientEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Dramatic Sounds Audition / Demo Grid */}
        <div className="mt-5 border-t border-purple-100 pt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-bold text-purple-950 uppercase tracking-wider">
              Audition Dramatic Sounds
            </span>
            <span className="text-[10px] font-medium text-purple-600">
              Click to hear live synth
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <button
              id="btn-test-decision-boom"
              type="button"
              onClick={() => testSound('boom', () => soundEngine.playChoiceBoom())}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'boom'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <Radio className="h-4 w-4 text-purple-600" />
              <span className="text-[11px] font-semibold text-purple-950">Decision Hit</span>
              <span className="text-[9px] text-purple-600">Sub-Bass Boom</span>
            </button>

            <button
              id="btn-test-bold-horn"
              type="button"
              onClick={() => testSound('bold', () => soundEngine.playChoiceBoom('Bold'))}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'bold'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <Flame className="h-4 w-4 text-amber-600" />
              <span className="text-[11px] font-semibold text-purple-950">Bold Strike</span>
              <span className="text-[9px] text-amber-700">War Horn Thud</span>
            </button>

            <button
              id="btn-test-clever-bell"
              type="button"
              onClick={() => testSound('clever', () => soundEngine.playChoiceBoom('Clever'))}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'clever'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <Lightbulb className="h-4 w-4 text-indigo-600" />
              <span className="text-[11px] font-semibold text-purple-950">Clever Bell</span>
              <span className="text-[9px] text-indigo-700">Crystal Chime</span>
            </button>

            <button
              id="btn-test-reckless-alert"
              type="button"
              onClick={() => testSound('reckless', () => soundEngine.playChoiceBoom('Reckless'))}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'reckless'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <ShieldAlert className="h-4 w-4 text-rose-600" />
              <span className="text-[11px] font-semibold text-purple-950">Reckless Alert</span>
              <span className="text-[9px] text-rose-700">Tritone Sting</span>
            </button>

            <button
              id="btn-test-victory-fanfare"
              type="button"
              onClick={() => testSound('victory', () => soundEngine.playEndingFanfare('victory'))}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'victory'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <Trophy className="h-4 w-4 text-purple-700" />
              <span className="text-[11px] font-semibold text-purple-950">Victory Swell</span>
              <span className="text-[9px] text-purple-700">Grand Fanfare</span>
            </button>

            <button
              id="btn-test-tragedy-gong"
              type="button"
              onClick={() => testSound('tragedy', () => soundEngine.playEndingFanfare('tragedy'))}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'tragedy'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <Skull className="h-4 w-4 text-rose-700" />
              <span className="text-[11px] font-semibold text-purple-950">Tragic Requiem</span>
              <span className="text-[9px] text-rose-700">Bronze Gong</span>
            </button>

            <button
              id="btn-test-mystic-shimmer"
              type="button"
              onClick={() => testSound('mystic', () => soundEngine.playSceneAtmosphere('mystic'))}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'mystic'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <Sparkles className="h-4 w-4 text-fuchsia-600" />
              <span className="text-[11px] font-semibold text-purple-950">Mystic Shift</span>
              <span className="text-[9px] text-fuchsia-700">Celestial Chord</span>
            </button>

            <button
              id="btn-test-rewind-warp"
              type="button"
              onClick={() => testSound('rewind', () => soundEngine.playRewindSound())}
              className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                activePreview === 'rewind'
                  ? 'border-purple-600 bg-purple-100 scale-95'
                  : 'border-purple-200 bg-purple-50/50 hover:border-purple-300 hover:bg-purple-100/60'
              }`}
            >
              <RotateCcw className="h-4 w-4 text-violet-600" />
              <span className="text-[11px] font-semibold text-purple-950">Time Rewind</span>
              <span className="text-[9px] text-violet-700">Reverse Warp</span>
            </button>
          </div>
        </div>

        {/* Bottom Done Button */}
        <div className="mt-6 flex justify-end">
          <button
            id="btn-sound-modal-done"
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-purple-600 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-purple-700 active:scale-98 sm:w-auto sm:px-6"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
