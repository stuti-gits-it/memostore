import React, { useEffect } from 'react';
import { 
  Compass, 
  Sparkles, 
  MapPin, 
  ChevronRight, 
  ArrowLeft, 
  History, 
  RotateCcw,
  ShieldAlert,
  Flame,
  Lightbulb,
  Shield,
  Eye,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Scene, Choice, TextSizeSetting, SoundSettings } from '../types';

interface SceneViewProps {
  scene: Scene;
  stepNumber: number;
  totalEstimatedSteps: number;
  onMakeChoice: (choice: Choice) => void;
  onUndo: () => void;
  canUndo: boolean;
  onOpenHistory: () => void;
  onRestart: () => void;
  textSize: TextSizeSetting;
  soundSettings?: SoundSettings;
  onOpenSoundModal?: () => void;
}

export const SceneView: React.FC<SceneViewProps> = ({
  scene,
  stepNumber,
  totalEstimatedSteps,
  onMakeChoice,
  onUndo,
  canUndo,
  onOpenHistory,
  onRestart,
  textSize,
  soundSettings,
  onOpenSoundModal,
}) => {
  // Listen for keyboard numbers 1, 2, 3 for rapid immersion
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      const num = parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= scene.choices.length) {
        const selectedChoice = scene.choices[num - 1];
        if (selectedChoice) {
          onMakeChoice(selectedChoice);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scene, onMakeChoice]);

  // Text size classes
  const getTextSizeClass = (size: TextSizeSetting) => {
    switch (size) {
      case 'sm':
        return 'text-sm sm:text-base leading-relaxed';
      case 'base':
        return 'text-base sm:text-lg leading-relaxed';
      case 'lg':
        return 'text-lg sm:text-xl leading-relaxed sm:leading-loose';
      case 'xl':
        return 'text-xl sm:text-2xl leading-relaxed sm:leading-loose';
    }
  };

  const getImpactIcon = (tag?: string) => {
    switch (tag) {
      case 'Bold':
        return <Flame className="h-3 w-3 text-purple-700" />;
      case 'Clever':
        return <Lightbulb className="h-3 w-3 text-indigo-700" />;
      case 'Cautious':
        return <Shield className="h-3 w-3 text-teal-700" />;
      case 'Reckless':
        return <ShieldAlert className="h-3 w-3 text-rose-700" />;
      default:
        return <Compass className="h-3 w-3 text-purple-700" />;
    }
  };

  const getImpactBadgeClass = (tag?: string) => {
    switch (tag) {
      case 'Bold':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Clever':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Cautious':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Reckless':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-purple-50 text-purple-800 border-purple-200';
    }
  };

  const progressPct = Math.min(Math.round((stepNumber / totalEstimatedSteps) * 100), 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Top Progress & Meta Bar */}
      <div className="mb-6 rounded-2xl border border-purple-200/80 bg-white/90 p-4 shadow-xs backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-6 items-center rounded-lg bg-purple-100 px-2.5 font-mono font-bold text-purple-800">
              Decision #{stepNumber}
            </span>
            {scene.locationTag && (
              <span className="flex items-center gap-1 font-medium text-purple-700">
                <MapPin className="h-3.5 w-3.5 text-purple-500" />
                <span>{scene.locationTag}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {onOpenSoundModal && (
              <button
                id="btn-scene-sound-pill"
                onClick={onOpenSoundModal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-purple-800 shadow-2xs transition hover:border-purple-300 hover:bg-purple-50"
                title="Dramatic Sound Settings"
              >
                {soundSettings?.sfxEnabled ? (
                  <Volume2 className="h-3 w-3 text-purple-600" />
                ) : (
                  <VolumeX className="h-3 w-3 text-purple-400" />
                )}
                <span className="capitalize">{scene.atmosphereTone || 'mystic'}</span>
                {soundSettings?.ambientEnabled && (
                  <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                )}
              </button>
            )}

            <div className="flex items-center gap-2 font-medium text-purple-800">
              <span>Progress:</span>
              <span className="font-bold text-purple-950">{progressPct}%</span>
            </div>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-purple-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Narrative Card */}
      <div className="relative overflow-hidden rounded-3xl border border-purple-200/90 bg-white/95 p-6 shadow-xl shadow-purple-500/5 backdrop-blur-md sm:p-10">
        {/* Atmosphere Watermark/Glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-200/30 blur-3xl" />

        {/* Scene Heading */}
        <div className="relative z-10 border-b border-purple-100 pb-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-700">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            <span>Active Scene</span>
          </div>
          <h2 className="mt-2 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-3xl">
            {scene.title}
          </h2>
        </div>

        {/* Narrative Paragraphs */}
        <div className={`relative z-10 mt-6 space-y-4 font-serif-story text-neutral-800 ${getTextSizeClass(textSize)}`}>
          {scene.content.map((paragraph, index) => (
            <p key={index} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Choices Section */}
        <div className="relative z-10 mt-10 border-t border-purple-100 pt-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-purple-600 animate-pulse" />
              <h3 className="font-display-title text-sm font-bold tracking-wide text-purple-950 uppercase sm:text-base">
                What is your next move?
              </h3>
            </div>
            <span className="hidden text-xs font-medium text-purple-600 sm:inline">
              Press [1, 2, 3] on keyboard or click
            </span>
          </div>

          {/* Choice Action Buttons */}
          <div className="grid gap-3.5">
            {scene.choices.map((choice, index) => {
              const choiceKey = index + 1;
              return (
                <button
                  key={choice.id}
                  id={`btn-choice-${choice.id}`}
                  onClick={() => onMakeChoice(choice)}
                  className="group relative flex flex-col rounded-2xl border border-purple-200/90 bg-purple-50/40 p-4 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-100/70 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-purple-400/40 sm:p-5"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Number Badge */}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-white font-mono text-xs font-bold text-purple-900 shadow-2xs group-hover:border-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      {choiceKey}
                    </div>

                    {/* Choice Text & Badges */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {choice.impactTag && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getImpactBadgeClass(
                              choice.impactTag
                            )}`}
                          >
                            {getImpactIcon(choice.impactTag)}
                            <span>{choice.impactTag}</span>
                          </span>
                        )}
                        {choice.consequenceBadge && (
                          <span className="rounded-full border border-purple-200 bg-white px-2 py-0.5 text-[10px] font-medium text-purple-800">
                            {choice.consequenceBadge}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 text-sm font-semibold text-purple-950 group-hover:text-purple-700 transition-colors sm:text-base">
                        {choice.text}
                      </p>

                      {choice.hint && (
                        <p className="mt-1 text-xs text-purple-700/80 italic">
                          "{choice.hint}"
                        </p>
                      )}
                    </div>

                    {/* Arrow Icon */}
                    <div className="hidden shrink-0 self-center rounded-lg p-1.5 text-purple-400 transition group-hover:translate-x-1 group-hover:text-purple-700 sm:block">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Footer Controls */}
        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-purple-100 pt-5 text-xs">
          <div className="flex items-center gap-2">
            <button
              id="scene-step-back-button"
              onClick={onUndo}
              disabled={!canUndo}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-medium transition ${
                canUndo
                  ? 'border-purple-200 bg-white text-purple-900 shadow-2xs hover:bg-purple-50'
                  : 'cursor-not-allowed border-purple-100 bg-purple-50/40 text-purple-300'
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Undo Last Choice</span>
            </button>

            <button
              id="scene-view-history-button"
              onClick={onOpenHistory}
              className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-1.5 font-medium text-purple-900 shadow-2xs transition hover:border-purple-300 hover:bg-purple-50"
            >
              <History className="h-3.5 w-3.5 text-purple-600" />
              <span>Choice Log</span>
            </button>
          </div>

          <button
            id="scene-restart-btn"
            onClick={onRestart}
            className="flex items-center gap-1.5 text-neutral-500 hover:text-rose-600 transition font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart Story</span>
          </button>
        </div>
      </div>
    </div>
  );
};
