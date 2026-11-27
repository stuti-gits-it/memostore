import React, { useState } from 'react';
import { 
  History, 
  RotateCcw, 
  Compass, 
  BookOpen, 
  ArrowRight, 
  Undo2, 
  Share2, 
  Check, 
  Sparkles, 
  Flame, 
  Lightbulb, 
  Shield, 
  ShieldAlert,
  Clock
} from 'lucide-react';
import { Story, ChoiceHistoryEntry, Scene } from '../../types';
import { soundEngine } from '../../utils/soundEngine';

interface HistoryPageProps {
  activeStory: Story | null;
  history: ChoiceHistoryEntry[];
  currentScene: Scene | undefined;
  onRewindToStep: (stepIndex: number) => void;
  onNavigateToReader: () => void;
  onNavigateToLibrary: () => void;
  onUndoLastStep: () => void;
  canUndo: boolean;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  activeStory,
  history,
  currentScene,
  onRewindToStep,
  onNavigateToReader,
  onNavigateToLibrary,
  onUndoLastStep,
  canUndo,
}) => {
  const [copied, setCopied] = useState(false);

  // Analyze choice tendencies
  const countTag = (tag: string) =>
    history.filter((h) => h.impactTag === tag).length;

  const boldCount = countTag('Bold');
  const cleverCount = countTag('Clever');
  const cautiousCount = countTag('Cautious');
  const recklessCount = countTag('Reckless');

  const handleShareJourney = () => {
    if (!activeStory || history.length === 0) return;
    const summary = `My Journey in "${activeStory.title}":\n` +
      history
        .map(
          (h, i) =>
            `${i + 1}. At "${h.sceneTitle}" -> Selected: "${h.choiceText}" [${h.impactTag || 'Decision'}]`
        )
        .join('\n') +
      `\nExplored on MemoStore Interactive Stories!`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleRewind = (index: number) => {
    soundEngine.playRewindSound();
    onRewindToStep(index);
    onNavigateToReader();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header Banner */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-purple-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600">
            <History className="h-4 w-4" />
            <span>Chronological Decision Log</span>
          </div>
          <h1 className="mt-1 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-3xl">
            Decision Journey & Chronicle
          </h1>
          <p className="mt-1 text-sm text-purple-800/80">
            {activeStory
              ? `Tracking ${history.length} decision points in "${activeStory.title}"`
              : 'Record of your narrative choices and branching decisions'}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {history.length > 0 && (
            <button
              id="btn-copy-history"
              onClick={handleShareJourney}
              className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-purple-900 shadow-2xs transition hover:bg-purple-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-purple-600" />
                  <span>Copy Journey</span>
                </>
              )}
            </button>
          )}

          {activeStory && (
            <button
              id="btn-history-return-reader"
              onClick={onNavigateToReader}
              className="flex items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Back to Reader</span>
            </button>
          )}
        </div>
      </div>

      {!activeStory ? (
        <div className="rounded-3xl border border-purple-200 bg-white p-12 text-center shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
            <Compass className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display-title text-xl font-bold text-purple-950">
            No Story Currently Active
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-purple-700/80">
            Select an interactive adventure from the library to begin crafting your unique decision chronicle.
          </p>
          <button
            id="btn-history-explore-library"
            onClick={onNavigateToLibrary}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-purple-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-800"
          >
            <span>Open Story Library</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : history.length === 0 ? (
        <div className="rounded-3xl border border-purple-200 bg-white p-12 text-center shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
            <Clock className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display-title text-xl font-bold text-purple-950">
            At the Beginning of the Trail
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-purple-700/80">
            You are currently reading the prologue of <strong className="font-semibold text-purple-900">{activeStory.title}</strong>. Make your first choice to start building this timeline.
          </p>
          <button
            id="btn-history-begin-reading"
            onClick={onNavigateToReader}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-purple-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-800"
          >
            <BookOpen className="h-4 w-4" />
            <span>Make Your First Decision</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Decision Archetype Tendencies */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="flex items-center gap-3 rounded-2xl border border-rose-100 bg-rose-50/50 p-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-medium text-rose-800">Bold Choices</span>
                <p className="font-display-title text-xl font-bold text-rose-950">{boldCount}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/50 p-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-medium text-sky-800">Clever Choices</span>
                <p className="font-display-title text-xl font-bold text-sky-950">{cleverCount}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-medium text-emerald-800">Cautious Choices</span>
                <p className="font-display-title text-xl font-bold text-emerald-950">{cautiousCount}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/50 p-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <ShieldAlert className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-medium text-amber-800">Reckless Choices</span>
                <p className="font-display-title text-xl font-bold text-amber-950">{recklessCount}</p>
              </div>
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="relative rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-purple-100 pb-4">
              <h2 className="font-display-title text-lg font-bold text-purple-950">
                Journey Path ({history.length} Steps)
              </h2>
              {canUndo && (
                <button
                  id="btn-history-undo-last"
                  onClick={onUndoLastStep}
                  className="flex items-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50/50 px-3 py-1.5 text-xs font-semibold text-purple-900 transition hover:bg-purple-100"
                  title="Undo last step and step back"
                >
                  <Undo2 className="h-3.5 w-3.5 text-purple-700" />
                  <span>Undo Last Step</span>
                </button>
              )}
            </div>

            {/* Step by step entries */}
            <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-0.5 before:bg-purple-200">
              {history.map((entry, index) => {
                const isLatest = index === history.length - 1;

                return (
                  <div
                    key={index}
                    className="group relative flex items-start gap-4 sm:gap-6"
                  >
                    {/* Step Number Dot */}
                    <div
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-mono text-xs font-bold shadow-xs transition ${
                        isLatest
                          ? 'border-2 border-purple-600 bg-purple-600 text-white'
                          : 'border border-purple-200 bg-purple-100 text-purple-900 group-hover:border-purple-300'
                      }`}
                    >
                      {index + 1}
                    </div>

                    {/* Step Card */}
                    <div className="flex-1 rounded-2xl border border-purple-200/80 bg-purple-50/30 p-4 transition shadow-2xs hover:border-purple-300 hover:bg-white hover:shadow-xs sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display-title text-sm font-bold text-purple-950">
                            {entry.sceneTitle}
                          </span>
                          {entry.impactTag && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                entry.impactTag === 'Bold'
                                  ? 'bg-rose-100 text-rose-800'
                                  : entry.impactTag === 'Clever'
                                  ? 'bg-sky-100 text-sky-800'
                                  : entry.impactTag === 'Cautious'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {entry.impactTag}
                            </span>
                          )}
                        </div>

                        <span className="font-mono text-[10px] text-purple-500">
                          Step #{index + 1}
                        </span>
                      </div>

                      {/* Choice Made */}
                      <div className="mt-3 rounded-xl border border-purple-100 bg-white p-3 shadow-2xs">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-600">
                          Selected Decision:
                        </span>
                        <p className="mt-0.5 text-xs font-medium leading-relaxed text-purple-900">
                          "{entry.choiceText}"
                        </p>
                      </div>

                      {/* Rewind Option */}
                      <div className="mt-4 flex items-center justify-between border-t border-purple-100/70 pt-3">
                        <span className="text-[11px] text-purple-600">
                          Branch point #{index + 1}
                        </span>
                        <button
                          id={`btn-rewind-step-${index}`}
                          onClick={() => handleRewind(index)}
                          className="flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-2.5 py-1 text-xs font-semibold text-purple-800 shadow-2xs transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-950"
                          title="Rewind the story back to this exact decision"
                        >
                          <RotateCcw className="h-3 w-3 text-purple-600" />
                          <span>Rewind Here</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Current Scene Node */}
              {currentScene && (
                <div className="relative flex items-start gap-4 sm:gap-6 pt-2">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white font-mono text-xs font-bold shadow-xs animate-pulse">
                    ★
                  </div>
                  <div className="flex-1 rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase text-emerald-800">
                        {currentScene.isEnding ? 'Ending Reached' : 'Active Horizon'}
                      </span>
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
                        Current Position
                      </span>
                    </div>
                    <h3 className="mt-1 font-display-title text-base font-bold text-emerald-950">
                      {currentScene.title}
                    </h3>
                    <p className="mt-1 text-xs text-emerald-800/80 line-clamp-2">
                      {currentScene.content[0]}
                    </p>
                    <div className="mt-3">
                      <button
                        id="btn-history-jump-current"
                        onClick={onNavigateToReader}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white shadow-2xs hover:bg-emerald-800"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Continue From Here</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
