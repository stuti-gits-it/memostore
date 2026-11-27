import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Play, 
  Flame, 
  Shield, 
  Lightbulb, 
  ShieldAlert, 
  RotateCcw, 
  Music, 
  Sliders, 
  SlidersHorizontal,
  Trophy, 
  BookOpen, 
  Radio, 
  Activity
} from 'lucide-react';
import { SoundSettings } from '../../types';
import { soundEngine } from '../../utils/soundEngine';

interface SoundStudioPageProps {
  settings: SoundSettings;
  onUpdateSettings: (newSettings: SoundSettings) => void;
  onNavigateToReader: () => void;
  hasActiveStory: boolean;
  currentAtmosphere?: string;
}

export const SoundStudioPage: React.FC<SoundStudioPageProps> = ({
  settings,
  onUpdateSettings,
  onNavigateToReader,
  hasActiveStory,
  currentAtmosphere = 'mystic',
}) => {
  const [activeSoundCue, setActiveSoundCue] = useState<string | null>(null);

  const triggerAudition = (name: string, fn: () => void) => {
    setActiveSoundCue(name);
    fn();
    setTimeout(() => setActiveSoundCue(null), 1200);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    const updated = { ...settings, volume: vol };
    onUpdateSettings(updated);
    soundEngine.updateSettings(updated);
  };

  const handleToggleSfx = () => {
    const updated = { ...settings, sfxEnabled: !settings.sfxEnabled };
    onUpdateSettings(updated);
    soundEngine.updateSettings(updated);
    if (updated.sfxEnabled) {
      soundEngine.playClickSound();
    }
  };

  const handleToggleAmbient = () => {
    const updated = { ...settings, ambientEnabled: !settings.ambientEnabled };
    onUpdateSettings(updated);
    soundEngine.updateSettings(updated);
    if (updated.ambientEnabled) {
      soundEngine.playSceneAtmosphere(currentAtmosphere as any);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-purple-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600">
            <Volume2 className="h-4 w-4" />
            <span>Acoustic Immersion Engine</span>
          </div>
          <h1 className="mt-1 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-3xl">
            Dramatic Sound Sanctuary
          </h1>
          <p className="mt-1 text-sm text-purple-800/80">
            Web Audio synthesized atmospheric soundscapes, impact booms, and heroic fanfares.
          </p>
        </div>

        {hasActiveStory && (
          <button
            id="btn-sound-return-reader"
            onClick={onNavigateToReader}
            className="flex items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Back to Reader</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Col: Master Audio Controls (5 cols) */}
        <div className="space-y-6 lg:col-span-5">
          {/* Master Volume Card */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-purple-600" />
                <h2 className="font-display-title text-base font-bold text-purple-950">
                  Master Volume
                </h2>
              </div>
              <span className="font-mono text-sm font-bold text-purple-900">
                {Math.round(settings.volume * 100)}%
              </span>
            </div>

            <div className="mt-5">
              <input
                id="sound-studio-volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.volume}
                onChange={handleVolumeChange}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-purple-100 accent-purple-700"
              />
              <div className="mt-2 flex justify-between text-[11px] font-medium text-purple-500">
                <span>Muted</span>
                <span>50%</span>
                <span>100% Full</span>
              </div>
            </div>
          </div>

          {/* Core Toggles */}
          <div className="space-y-3 rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-7">
            <h3 className="font-display-title text-sm font-bold text-purple-950">
              Audio Channels
            </h3>

            {/* SFX Toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-purple-100 bg-purple-50/50 p-4">
              <div>
                <span className="text-xs font-bold text-purple-950">
                  Dramatic Sound Effects (SFX)
                </span>
                <p className="text-[11px] text-purple-700">
                  Decision sub-bass hits, impact transients, and fanfare stingers.
                </p>
              </div>
              <button
                id="btn-sound-studio-toggle-sfx"
                onClick={handleToggleSfx}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.sfxEnabled ? 'bg-purple-700' : 'bg-purple-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    settings.sfxEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Ambient Synth Drone Toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-purple-100 bg-purple-50/50 p-4">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-purple-950">
                    Generative Ambient OST
                  </span>
                  {settings.ambientEnabled && (
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  )}
                </div>
                <p className="text-[11px] text-purple-700">
                  Procedural synth drone adapting to each scene's emotional tone.
                </p>
              </div>
              <button
                id="btn-sound-studio-toggle-ambient"
                onClick={handleToggleAmbient}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.ambientEnabled ? 'bg-purple-700' : 'bg-purple-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    settings.ambientEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Active Audio Visualizer Simulation */}
          <div className="rounded-3xl border border-purple-200/80 bg-purple-950 p-6 text-white shadow-xs">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-mono font-bold text-purple-300">
                <Activity className="h-4 w-4 text-purple-400" />
                Synthesizer Visualizer
              </span>
              <span className="rounded-md bg-purple-800/80 px-2 py-0.5 text-[10px] font-mono text-purple-200">
                {settings.ambientEnabled ? 'Active Drone' : 'Standby'}
              </span>
            </div>

            {/* Animated Waveform Bars */}
            <div className="mt-6 flex h-14 items-end justify-center gap-1.5 px-4">
              {[40, 65, 85, 55, 95, 70, 35, 80, 60, 90, 45, 75, 50, 85, 60].map((h, i) => (
                <div
                  key={i}
                  className={`w-2 rounded-t-full transition-all duration-300 ${
                    settings.ambientEnabled || activeSoundCue
                      ? 'bg-purple-400 animate-pulse'
                      : 'bg-purple-800'
                  }`}
                  style={{
                    height: settings.ambientEnabled || activeSoundCue ? `${h}%` : '15%',
                    animationDelay: `${(i % 5) * 150}ms`,
                  }}
                />
              ))}
            </div>

            <p className="mt-4 text-center text-[11px] text-purple-300/80">
              Web Audio API pure oscillator synthesis — no external MP3 dependencies
            </p>
          </div>
        </div>

        {/* Right Col: Interactive Soundboard & Audition Suite (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          {/* Section 1: Decision Impacts */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-7">
            <div className="mb-4">
              <h2 className="font-display-title text-base font-bold text-purple-950">
                Decision & Choice Audio Cues
              </h2>
              <p className="text-xs text-purple-700">
                Test the acoustic signatures triggered during critical crossroads.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                id="btn-audition-choice-boom"
                onClick={() =>
                  triggerAudition('boom', () => soundEngine.playChoiceBoom())
                }
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition shadow-2xs ${
                  activeSoundCue === 'boom'
                    ? 'border-purple-600 bg-purple-100 ring-2 ring-purple-400/50'
                    : 'border-purple-200 bg-white hover:bg-purple-50/50'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Play className="h-4 w-4 fill-purple-700" />
                </div>
                <div>
                  <span className="text-xs font-bold text-purple-950">Sub-Bass Decision Boom</span>
                  <p className="text-[10px] text-purple-600">Standard deep impact drop</p>
                </div>
              </button>

              <button
                id="btn-audition-bold"
                onClick={() =>
                  triggerAudition('bold', () => soundEngine.playChoiceBoom('Bold'))
                }
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition shadow-2xs ${
                  activeSoundCue === 'bold'
                    ? 'border-rose-600 bg-rose-100 ring-2 ring-rose-400/50'
                    : 'border-rose-200 bg-rose-50/30 hover:bg-rose-50'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                  <Flame className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-rose-950">Bold War Drum</span>
                  <p className="text-[10px] text-rose-700">Resonant dynamic attack</p>
                </div>
              </button>

              <button
                id="btn-audition-clever"
                onClick={() =>
                  triggerAudition('clever', () => soundEngine.playChoiceBoom('Clever'))
                }
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition shadow-2xs ${
                  activeSoundCue === 'clever'
                    ? 'border-sky-600 bg-sky-100 ring-2 ring-sky-400/50'
                    : 'border-sky-200 bg-sky-50/30 hover:bg-sky-50'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  <Lightbulb className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-sky-950">Clever Crystal Bell</span>
                  <p className="text-[10px] text-sky-700">Ascending celestial chimes</p>
                </div>
              </button>

              <button
                id="btn-audition-cautious"
                onClick={() =>
                  triggerAudition('cautious', () => soundEngine.playChoiceBoom('Cautious'))
                }
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition shadow-2xs ${
                  activeSoundCue === 'cautious'
                    ? 'border-emerald-600 bg-emerald-100 ring-2 ring-emerald-400/50'
                    : 'border-emerald-200 bg-emerald-50/30 hover:bg-emerald-50'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-950">Cautious Heartbeat</span>
                  <p className="text-[10px] text-emerald-700">Double stealth pulse</p>
                </div>
              </button>

              <button
                id="btn-audition-reckless"
                onClick={() =>
                  triggerAudition('reckless', () => soundEngine.playChoiceBoom('Reckless'))
                }
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition shadow-2xs ${
                  activeSoundCue === 'reckless'
                    ? 'border-amber-600 bg-amber-100 ring-2 ring-amber-400/50'
                    : 'border-amber-200 bg-amber-50/30 hover:bg-amber-50'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-950">Reckless Tritone Sting</span>
                  <p className="text-[10px] text-amber-700">Razor sharp tension alert</p>
                </div>
              </button>

              <button
                id="btn-audition-rewind"
                onClick={() =>
                  triggerAudition('rewind', () => soundEngine.playRewindSound())
                }
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition shadow-2xs ${
                  activeSoundCue === 'rewind'
                    ? 'border-purple-600 bg-purple-100 ring-2 ring-purple-400/50'
                    : 'border-purple-200 bg-white hover:bg-purple-50/50'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <RotateCcw className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-purple-950">Temporal Rewind</span>
                  <p className="text-[10px] text-purple-600">Reverse frequency sweep</p>
                </div>
              </button>
            </div>
          </div>

          {/* Section 2: Ending Fanfares & Trophies */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-7">
            <div className="mb-4">
              <h2 className="font-display-title text-base font-bold text-purple-950">
                Ending Fanfares & Stingers
              </h2>
              <p className="text-xs text-purple-700">
                Celebratory resolution music played when you reach narrative finales.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                id="btn-fanfare-victory"
                onClick={() =>
                  triggerAudition('victory', () => soundEngine.playEndingFanfare('victory'))
                }
                className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-left hover:bg-emerald-50"
              >
                <div className="flex items-center gap-2.5">
                  <Trophy className="h-4 w-4 text-emerald-600" />
                  <div>
                    <span className="text-xs font-bold text-emerald-950">Heroic Victory Fanfare</span>
                    <p className="text-[10px] text-emerald-700">Ascending triumphal choir & brass</p>
                  </div>
                </div>
                <Play className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
              </button>

              <button
                id="btn-fanfare-tragedy"
                onClick={() =>
                  triggerAudition('tragedy', () => soundEngine.playEndingFanfare('tragedy'))
                }
                className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/40 p-3.5 text-left hover:bg-rose-50"
              >
                <div className="flex items-center gap-2.5">
                  <RotateCcw className="h-4 w-4 text-rose-600" />
                  <div>
                    <span className="text-xs font-bold text-rose-950">Tragic Fate Requiem</span>
                    <p className="text-[10px] text-rose-700">Mournful deep bronze bell gong</p>
                  </div>
                </div>
                <Play className="h-3.5 w-3.5 fill-rose-600 text-rose-600" />
              </button>

              <button
                id="btn-fanfare-mystery"
                onClick={() =>
                  triggerAudition('mystery', () => soundEngine.playEndingFanfare('mystery'))
                }
                className="flex items-center justify-between rounded-2xl border border-indigo-200 bg-indigo-50/40 p-3.5 text-left hover:bg-indigo-50"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <div>
                    <span className="text-xs font-bold text-indigo-950">Mystic Destiny Pad</span>
                    <p className="text-[10px] text-indigo-700">Ethereal shimmer & space delay</p>
                  </div>
                </div>
                <Play className="h-3.5 w-3.5 fill-indigo-600 text-indigo-600" />
              </button>

              <button
                id="btn-fanfare-survival"
                onClick={() =>
                  triggerAudition('survival', () => soundEngine.playEndingFanfare('survival'))
                }
                className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/40 p-3.5 text-left hover:bg-amber-50"
              >
                <div className="flex items-center gap-2.5">
                  <Shield className="h-4 w-4 text-amber-600" />
                  <div>
                    <span className="text-xs font-bold text-amber-950">Cautious Survival Dawn</span>
                    <p className="text-[10px] text-amber-700">Warm relief chord resolution</p>
                  </div>
                </div>
                <Play className="h-3.5 w-3.5 fill-amber-600 text-amber-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
