import React from 'react';
import { 
  BookOpen, 
  Compass, 
  ArrowRight, 
  GitFork, 
  History, 
  Palette, 
  Volume2, 
  RotateCcw,
  Sparkles 
} from 'lucide-react';
import { 
  Story, 
  Scene, 
  Choice, 
  ChoiceHistoryEntry, 
  TextSizeSetting, 
  SoundSettings 
} from '../../types';
import { StoryIntroView } from '../StoryIntroView';
import { SceneView } from '../SceneView';
import { EndingView } from '../EndingView';

interface ReaderPageProps {
  activeStory: Story | null;
  activeScene: Scene | undefined;
  storyPhase: 'intro' | 'scene' | 'ending';
  choiceHistory: ChoiceHistoryEntry[];
  textSize: TextSizeSetting;
  soundSettings: SoundSettings;
  totalEndingsCount: number;
  discoveredEndingsCount: number;
  canUndo: boolean;
  onBeginStory: () => void;
  onMakeChoice: (choice: Choice) => void;
  onUndo: () => void;
  onRestart: () => void;
  onExitToLibrary: () => void;
  onNavigateToMap: () => void;
  onNavigateToHistory: () => void;
  onNavigateToTheme: () => void;
  onNavigateToSound: () => void;
  onNavigateToLibrary: () => void;
}

export const ReaderPage: React.FC<ReaderPageProps> = ({
  activeStory,
  activeScene,
  storyPhase,
  choiceHistory,
  textSize,
  soundSettings,
  totalEndingsCount,
  discoveredEndingsCount,
  canUndo,
  onBeginStory,
  onMakeChoice,
  onUndo,
  onRestart,
  onExitToLibrary,
  onNavigateToMap,
  onNavigateToHistory,
  onNavigateToTheme,
  onNavigateToSound,
  onNavigateToLibrary,
}) => {
  // If no story is selected, present a welcoming portal
  if (!activeStory) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-purple-100 text-purple-700 shadow-sm">
          <BookOpen className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display-title text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl">
          The Reader is Awaiting a Story
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base text-purple-700/90 leading-relaxed">
          Select an interactive quest from our collection to begin reading, making critical choices, and uncovering multiple destinies.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            id="btn-reader-open-library"
            onClick={onNavigateToLibrary}
            className="flex items-center gap-2 rounded-2xl bg-purple-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-purple-800 hover:scale-105"
          >
            <Compass className="h-4 w-4" />
            <span>Browse Story Library</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Story Quick Bar (Jump to full pages for this story) */}
      <div className="border-b border-purple-100 bg-purple-50/60 py-2 text-xs">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex items-center gap-2 font-medium text-purple-900">
            <span className="font-bold">{activeStory.title}</span>
            <span className="text-purple-400">•</span>
            <span className="capitalize">{activeStory.genre}</span>
            {storyPhase === 'scene' && (
              <>
                <span className="text-purple-400">•</span>
                <span>Decision #{choiceHistory.length + 1}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              id="btn-reader-quick-map"
              onClick={onNavigateToMap}
              className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1 font-semibold text-purple-800 shadow-2xs hover:bg-purple-50 transition"
              title="Open full-page Branching Story Map"
            >
              <GitFork className="h-3 w-3 text-purple-600" />
              <span>Full Map</span>
            </button>

            <button
              id="btn-reader-quick-history"
              onClick={onNavigateToHistory}
              className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1 font-semibold text-purple-800 shadow-2xs hover:bg-purple-50 transition"
              title="Open full-page Decision Timeline"
            >
              <History className="h-3 w-3 text-purple-600" />
              <span>Journey ({choiceHistory.length})</span>
            </button>

            <button
              id="btn-reader-quick-sound"
              onClick={onNavigateToSound}
              className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1 font-semibold text-purple-800 shadow-2xs hover:bg-purple-50 transition"
              title="Open Dramatic Sound Sanctuary"
            >
              <Volume2 className="h-3 w-3 text-purple-600" />
              <span>Audio</span>
            </button>

            <button
              id="btn-reader-quick-theme"
              onClick={onNavigateToTheme}
              className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2.5 py-1 font-semibold text-purple-800 shadow-2xs hover:bg-purple-50 transition"
              title="Open Theme Studio"
            >
              <Palette className="h-3 w-3 text-purple-600" />
              <span>Theme</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Phase Render */}
      <div className="py-6">
        {/* Phase 1: Intro / Prologue */}
        {storyPhase === 'intro' && (
          <StoryIntroView
            story={activeStory}
            onBeginStory={onBeginStory}
            onBackToLibrary={onExitToLibrary}
          />
        )}

        {/* Phase 2: Active Scene */}
        {storyPhase === 'scene' && activeScene && (
          <SceneView
            scene={activeScene}
            stepNumber={choiceHistory.length + 1}
            totalEstimatedSteps={4}
            onMakeChoice={onMakeChoice}
            onUndo={onUndo}
            canUndo={canUndo}
            onOpenHistory={onNavigateToHistory}
            onRestart={onRestart}
            textSize={textSize}
            soundSettings={soundSettings}
            onOpenSoundModal={onNavigateToSound}
          />
        )}

        {/* Phase 3: Ending Screen */}
        {storyPhase === 'ending' && activeScene && (
          <EndingView
            story={activeStory}
            endingScene={activeScene}
            history={choiceHistory}
            onRestart={onRestart}
            onUndo={onUndo}
            onSelectAnotherStory={onExitToLibrary}
            totalEndingsCount={totalEndingsCount}
            discoveredEndingsCount={discoveredEndingsCount}
            textSize={textSize}
          />
        )}
      </div>
    </div>
  );
};
