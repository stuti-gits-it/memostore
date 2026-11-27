import React, { useState } from 'react';
import { 
  Trophy, 
  RotateCcw, 
  Undo2, 
  Library, 
  Share2, 
  Check, 
  Sparkles, 
  Compass, 
  Layers,
  ChevronDown,
  ChevronUp,
  Skull,
  ShieldCheck,
  HelpCircle,
  Award,
  Volume2
} from 'lucide-react';
import { Scene, ChoiceHistoryEntry, Story, EndingType, TextSizeSetting } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface EndingViewProps {
  story: Story;
  endingScene: Scene;
  history: ChoiceHistoryEntry[];
  onRestart: () => void;
  onUndo: () => void;
  onSelectAnotherStory: () => void;
  totalEndingsCount: number;
  discoveredEndingsCount: number;
  textSize: TextSizeSetting;
}

export const EndingView: React.FC<EndingViewProps> = ({
  story,
  endingScene,
  history,
  onRestart,
  onUndo,
  onSelectAnotherStory,
  totalEndingsCount,
  discoveredEndingsCount,
  textSize,
}) => {
  const [showPathDetails, setShowPathDetails] = useState(true);
  const [copied, setCopied] = useState(false);

  const getEndingBadge = (type?: EndingType) => {
    switch (type) {
      case 'victory':
        return {
          icon: <Award className="h-5 w-5 text-purple-700" />,
          label: 'Heroic Victory',
          badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
          glowClass: 'from-purple-200/60 via-purple-100/30 to-transparent',
        };
      case 'survival':
        return {
          icon: <ShieldCheck className="h-5 w-5 text-indigo-700" />,
          label: 'Cautious Survival',
          badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
          glowClass: 'from-indigo-200/60 via-purple-100/30 to-transparent',
        };
      case 'mystery':
        return {
          icon: <HelpCircle className="h-5 w-5 text-fuchsia-700" />,
          label: 'Mystic Destiny',
          badgeClass: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300',
          glowClass: 'from-fuchsia-200/60 via-purple-100/30 to-transparent',
        };
      case 'tragedy':
        return {
          icon: <Skull className="h-5 w-5 text-rose-700" />,
          label: 'Tragic Fate',
          badgeClass: 'bg-rose-100 text-rose-900 border-rose-300',
          glowClass: 'from-rose-200/60 via-purple-100/30 to-transparent',
        };
      default:
        return {
          icon: <Trophy className="h-5 w-5 text-purple-700" />,
          label: 'Story Conclusion',
          badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
          glowClass: 'from-purple-200/50 to-transparent',
        };
    }
  };

  const badge = getEndingBadge(endingScene.endingType);

  const handleCopySummary = () => {
    const summaryText = `[memostore]\nStory: ${story.title}\nEnding: ${endingScene.endingTitle || endingScene.title} (${badge.label})\nDecisions Made (${history.length}):\n${history
      .map((h, i) => `${i + 1}. [${h.sceneTitle}] -> "${h.choiceText}"`)
      .join('\n')}`;

    navigator.clipboard.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const getTextSizeClass = (size: TextSizeSetting) => {
    switch (size) {
      case 'sm': return 'text-sm sm:text-base leading-relaxed';
      case 'base': return 'text-base sm:text-lg leading-relaxed';
      case 'lg': return 'text-lg sm:text-xl leading-relaxed';
      case 'xl': return 'text-xl sm:text-2xl leading-relaxed';
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Celebration / Ending Header Card */}
      <div className="relative overflow-hidden rounded-3xl border border-purple-200/90 bg-white/95 p-6 shadow-xl shadow-purple-500/5 backdrop-blur-md sm:p-10">
        {/* Glow backdrop */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b ${badge.glowClass}`}
        />

        {/* Ending Status Badge */}
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${badge.badgeClass}`}
            >
              {badge.icon}
              <span>{badge.label}</span>
            </div>

            {/* Ending Counter & Audio Stinger */}
            <div className="flex items-center gap-2">
              <button
                id="btn-ending-replay-fanfare"
                type="button"
                onClick={() => soundEngine.playEndingFanfare(endingScene.endingType)}
                className="flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/90 px-3 py-1 text-xs font-semibold text-purple-800 shadow-2xs hover:bg-purple-50 hover:border-purple-300 transition active:scale-95"
                title="Replay Dramatic Ending Audio"
              >
                <Volume2 className="h-3.5 w-3.5 text-purple-600" />
                <span>Play Fanfare</span>
              </button>

              <div className="flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-800">
                <Trophy className="h-3.5 w-3.5 text-purple-600" />
                <span>
                  Ending {discoveredEndingsCount} of {totalEndingsCount} Discovered
                </span>
              </div>
            </div>
          </div>

          <h1 className="mt-4 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-4xl">
            {endingScene.endingTitle || endingScene.title}
          </h1>

          {endingScene.endingSummary && (
            <p className="mt-3 rounded-2xl border border-purple-200 bg-purple-50/70 p-4 text-xs font-medium leading-relaxed text-purple-900 sm:text-sm">
              {endingScene.endingSummary}
            </p>
          )}
        </div>

        {/* Narrative Epilogue */}
        <div className={`relative z-10 mt-6 space-y-4 font-serif-story text-neutral-800 border-t border-purple-100 pt-6 ${getTextSizeClass(textSize)}`}>
          {endingScene.content.map((paragraph, index) => (
            <p key={index} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Decisions Trail / Recap Accordion */}
        <div className="relative z-10 mt-8 rounded-2xl border border-purple-200 bg-purple-50/50 p-4 sm:p-5">
          <button
            onClick={() => setShowPathDetails(!showPathDetails)}
            className="flex w-full items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-purple-900 transition hover:text-purple-700"
          >
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-purple-600" />
              <span>Your Decision Path ({history.length} choices made)</span>
            </div>
            {showPathDetails ? <ChevronUp className="h-4 w-4 text-purple-600" /> : <ChevronDown className="h-4 w-4 text-purple-600" />}
          </button>

          {showPathDetails && (
            <div className="mt-4 divide-y divide-purple-100 border-t border-purple-100 pt-2">
              {history.length === 0 ? (
                <p className="py-2 text-xs text-purple-400 italic">No previous choices recorded.</p>
              ) : (
                history.map((entry, idx) => (
                  <div key={idx} className="flex items-start gap-3 py-2.5 text-xs">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-purple-200 font-mono text-[10px] font-bold text-purple-900">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <div className="font-semibold text-purple-700">{entry.sceneTitle}</div>
                      <div className="mt-0.5 text-purple-950 font-bold">↳ "{entry.choiceText}"</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="relative z-10 mt-8 flex flex-col items-center justify-between gap-3 border-t border-purple-100 pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {/* Try Another Path */}
            <button
              id="btn-ending-restart"
              onClick={onRestart}
              className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/20 transition hover:bg-purple-700 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Try Another Path</span>
            </button>

            {/* Undo Last Choice */}
            <button
              id="btn-ending-undo"
              onClick={onUndo}
              disabled={history.length === 0}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-xs font-semibold text-purple-900 shadow-xs transition hover:bg-purple-50"
              title="Step back to the previous decision to explore alternate outcome"
            >
              <Undo2 className="h-3.5 w-3.5 text-purple-600" />
              <span>Undo Last Choice</span>
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {/* Copy / Share Journey */}
            <button
              id="btn-ending-copy"
              onClick={handleCopySummary}
              className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-purple-900 shadow-xs transition hover:border-purple-300 hover:bg-purple-50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5 text-purple-600" />}
              <span>{copied ? 'Copied Path!' : 'Share Path'}</span>
            </button>

            {/* Other stories */}
            <button
              id="btn-ending-select-story"
              onClick={onSelectAnotherStory}
              className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-purple-900 shadow-xs transition hover:border-purple-300 hover:bg-purple-50"
            >
              <Library className="h-3.5 w-3.5 text-purple-600" />
              <span>All Stories</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
