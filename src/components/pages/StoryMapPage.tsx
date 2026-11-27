import React, { useState } from 'react';
import { 
  GitFork, 
  Compass, 
  Trophy, 
  CircleDot, 
  CheckCircle2, 
  Lock, 
  ArrowRight, 
  BookOpen, 
  Eye, 
  MapPin, 
  Sparkles,
  ChevronRight,
  Filter
} from 'lucide-react';
import { Story, Scene, SavedStoryExploration } from '../../types';
import { STORIES } from '../../data/stories';
import { soundEngine } from '../../utils/soundEngine';

interface StoryMapPageProps {
  activeStory?: Story | null;
  story?: Story | null; // Backwards compatible alias
  currentSceneId?: string;
  visitedScenes?: string[];
  onSelectScene: (sceneId: string) => void;
  onNavigateToReader: () => void;
  onSelectStoryToExplore: (story: Story) => void;
  progressMap?: Record<string, SavedStoryExploration>;
  hasActiveStory?: boolean;
  allStories?: Story[];
}

export const StoryMapPage: React.FC<StoryMapPageProps> = ({
  activeStory: propActiveStory,
  story,
  currentSceneId = '',
  visitedScenes = [],
  onSelectScene,
  onNavigateToReader,
  onSelectStoryToExplore,
  progressMap = {},
}) => {
  const activeStory = propActiveStory || story || null;

  // If no active story is chosen, default to the first story
  const [selectedStoryId, setSelectedStoryId] = useState<string>(
    activeStory ? activeStory.id : STORIES[0].id
  );
  const [filterMode, setFilterMode] = useState<'all' | 'visited' | 'endings'>('all');
  const [inspectSceneId, setInspectSceneId] = useState<string | null>(
    currentSceneId || null
  );

  const displayedStory = STORIES.find((s) => s.id === selectedStoryId) || STORIES[0];
  const storyProgress = (progressMap && progressMap[displayedStory.id]) || {
    visitedScenes: [],
    discoveredEndings: [],
    playCount: 0,
  };

  const isCurrentStoryActive = activeStory && activeStory.id === displayedStory.id;
  const currentVisited = isCurrentStoryActive
    ? visitedScenes
    : storyProgress.visitedScenes;

  const scenesArray: Scene[] = Object.values(displayedStory.scenes);
  const totalScenes = scenesArray.length;
  const visitedCount = currentVisited.length;
  const discoveryPct = Math.round((visitedCount / totalScenes) * 100);

  // Group scenes by narrative tier / depth
  const depthGroups: Record<number, Scene[]> = {};
  scenesArray.forEach((s: Scene) => {
    const d = s.estimatedDepth || 1;
    if (!depthGroups[d]) depthGroups[d] = [];
    depthGroups[d].push(s);
  });

  const depths = Object.keys(depthGroups)
    .map(Number)
    .sort((a, b) => a - b);

  const inspectedScene = inspectSceneId
    ? displayedStory.scenes[inspectSceneId]
    : null;

  const handleInspect = (scene: Scene) => {
    soundEngine.playClickSound();
    setInspectSceneId(scene.id);
  };

  const handleJumpToScene = (sceneId: string) => {
    soundEngine.playStoryBeginSound();
    if (!isCurrentStoryActive) {
      onSelectStoryToExplore(displayedStory);
    }
    onSelectScene(sceneId);
    onNavigateToReader();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-purple-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600">
            <GitFork className="h-4 w-4" />
            <span>Narrative Tree Explorer</span>
          </div>
          <h1 className="mt-1 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-3xl">
            Story Branching Map
          </h1>
          <p className="mt-1 text-sm text-purple-800/80">
            Explore decision hierarchies, alternative timelines, and undiscovered narrative branches.
          </p>
        </div>

        {/* Story Selector & Return to Reader */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            id="map-story-select"
            value={selectedStoryId}
            onChange={(e) => {
              setSelectedStoryId(e.target.value);
              setInspectSceneId(null);
            }}
            className="rounded-xl border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-purple-900 shadow-2xs focus:border-purple-400 focus:outline-none"
          >
            {STORIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} ({progressMap?.[s.id]?.visitedScenes?.length || 0} discovered)
              </option>
            ))}
          </select>

          {activeStory && (
            <button
              id="btn-map-return-reader"
              onClick={onNavigateToReader}
              className="flex items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Back to Reader</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress & Stats Strip */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-purple-600">Exploration Rate</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display-title text-2xl font-bold text-purple-950">
              {discoveryPct}%
            </span>
            <span className="text-xs text-purple-600">
              {visitedCount}/{totalScenes} nodes
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-purple-100">
            <div
              className="h-full rounded-full bg-purple-600 transition-all duration-500"
              style={{ width: `${discoveryPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-purple-600">Discovered Endings</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display-title text-2xl font-bold text-purple-950">
              {storyProgress.discoveredEndings?.length || 0}
            </span>
            <span className="text-xs text-purple-600">of {displayedStory.totalEndings}</span>
          </div>
          <div className="mt-2 text-[11px] text-purple-700 font-medium">
            {displayedStory.totalEndings - (storyProgress.discoveredEndings?.length || 0)} endings still hidden
          </div>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-purple-600">Genre & Tone</span>
          <div className="mt-1 font-display-title text-lg font-bold text-purple-950">
            {displayedStory.genre}
          </div>
          <div className="mt-1 text-[11px] text-purple-700">
            {displayedStory.difficulty} complexity
          </div>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-purple-600">Filter Nodes</span>
          <div className="mt-2 flex gap-1">
            <button
              id="filter-nodes-all"
              onClick={() => setFilterMode('all')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                filterMode === 'all'
                  ? 'bg-purple-700 text-white'
                  : 'bg-purple-50 text-purple-800 hover:bg-purple-100'
              }`}
            >
              All
            </button>
            <button
              id="filter-nodes-visited"
              onClick={() => setFilterMode('visited')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                filterMode === 'visited'
                  ? 'bg-purple-700 text-white'
                  : 'bg-purple-50 text-purple-800 hover:bg-purple-100'
              }`}
            >
              Visited
            </button>
            <button
              id="filter-nodes-endings"
              onClick={() => setFilterMode('endings')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                filterMode === 'endings'
                  ? 'bg-purple-700 text-white'
                  : 'bg-purple-50 text-purple-800 hover:bg-purple-100'
              }`}
            >
              Endings
            </button>
          </div>
        </div>
      </div>

      {/* Main Map Visualizer & Inspector */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Cols: Tiered Visual Tree */}
        <div className="space-y-8 lg:col-span-2">
          {depths.map((depth) => {
            const tierScenes = depthGroups[depth].filter((s) => {
              if (filterMode === 'visited') return currentVisited.includes(s.id);
              if (filterMode === 'endings') return s.isEnding;
              return true;
            });

            if (tierScenes.length === 0) return null;

            return (
              <div key={depth} className="relative">
                {/* Tier Title */}
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex items-center gap-1.5 rounded-lg bg-purple-100 px-3 py-1 font-mono text-xs font-bold text-purple-900">
                    {depth === 1
                      ? 'Tier 1: Opening Gambit'
                      : depth === 5
                      ? 'Tier 5: Final Denouements'
                      : `Tier ${depth}: Branch Consequences`}
                  </span>
                  <div className="h-px flex-1 bg-purple-200" />
                </div>

                {/* Grid of Nodes in this tier */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {tierScenes.map((scene) => {
                    const isVisited = currentVisited.includes(scene.id);
                    const isCurrent =
                      isCurrentStoryActive && scene.id === currentSceneId;
                    const isInspected = inspectSceneId === scene.id;

                    return (
                      <div
                        key={scene.id}
                        id={`map-node-${scene.id}`}
                        onClick={() => handleInspect(scene)}
                        className={`group relative cursor-pointer rounded-2xl border p-4 transition-all duration-200 shadow-2xs hover:shadow-md ${
                          isInspected
                            ? 'border-purple-600 bg-purple-50/80 ring-2 ring-purple-500/40'
                            : isCurrent
                            ? 'border-purple-500 bg-white ring-2 ring-purple-400/50'
                            : isVisited
                            ? 'border-purple-200 bg-white hover:border-purple-300'
                            : 'border-purple-100 bg-purple-50/40 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {scene.isEnding ? (
                              <span className="flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                <Trophy className="h-3 w-3 text-amber-600" />
                                Ending Node
                              </span>
                            ) : (
                              <span className="rounded-md bg-purple-100 px-2 py-0.5 font-mono text-[10px] font-medium text-purple-700">
                                Scene #{scene.id}
                              </span>
                            )}
                          </div>

                          {isCurrent && (
                            <span className="flex items-center gap-1 rounded-full bg-purple-600 px-2 py-0.5 text-[9px] font-bold text-white shadow-2xs">
                              <CircleDot className="h-2.5 w-2.5 animate-pulse" />
                              Reading Here
                            </span>
                          )}

                          {!isCurrent && isVisited && (
                            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                              Discovered
                            </span>
                          )}

                          {!isVisited && (
                            <span className="flex items-center gap-1 text-[10px] font-medium text-purple-400">
                              <Lock className="h-3 w-3" />
                              Undiscovered
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 font-display-title text-sm font-bold text-purple-950 group-hover:text-purple-800">
                          {isVisited ? scene.title : 'Undiscovered Narrative Node'}
                        </h3>

                        {isVisited && scene.locationTag && (
                          <div className="mt-1 flex items-center gap-1 text-[11px] text-purple-600">
                            <MapPin className="h-3 w-3" />
                            <span>{scene.locationTag}</span>
                          </div>
                        )}

                        <div className="mt-3 flex items-center justify-between border-t border-purple-100 pt-2 text-[11px] text-purple-600">
                          <span>
                            {scene.isEnding
                              ? 'Resolves Narrative'
                              : `${scene.choices.length} choices branch out`}
                          </span>
                          <span className="flex items-center gap-0.5 font-semibold text-purple-700 group-hover:translate-x-0.5 transition-transform">
                            Inspect
                            <ChevronRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Col: Scene Inspector Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-3xl border border-purple-200/90 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-purple-100 pb-3">
              <Eye className="h-4 w-4 text-purple-600" />
              <h2 className="font-display-title text-base font-bold text-purple-950">
                Node Inspector
              </h2>
            </div>

            {inspectedScene ? (
              <div className="mt-4 space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-purple-600 font-semibold">
                    {inspectedScene.isEnding ? 'Ending Scene' : 'Branch Scene'} • Tier{' '}
                    {inspectedScene.estimatedDepth}
                  </span>
                  <h3 className="mt-1 font-display-title text-lg font-bold text-purple-950">
                    {currentVisited.includes(inspectedScene.id)
                      ? inspectedScene.title
                      : 'Mysterious Path (Locked)'}
                  </h3>
                  {inspectedScene.locationTag && (
                    <div className="mt-1 flex items-center gap-1 text-xs font-medium text-purple-700">
                      <MapPin className="h-3.5 w-3.5 text-purple-500" />
                      <span>{inspectedScene.locationTag}</span>
                    </div>
                  )}
                </div>

                {/* Excerpt / Summary */}
                <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-3.5 text-xs leading-relaxed text-purple-900">
                  {currentVisited.includes(inspectedScene.id) ? (
                    inspectedScene.content[0] || inspectedScene.endingSummary || 'No summary available.'
                  ) : (
                    <div className="flex items-center gap-2 text-purple-600">
                      <Lock className="h-4 w-4 shrink-0" />
                      <span>
                        This node has not been reached yet. Make choices in earlier chapters to unlock this narrative branch.
                      </span>
                    </div>
                  )}
                </div>

                {/* Outgoing Choices */}
                {!inspectedScene.isEnding && inspectedScene.choices.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-purple-950">
                      Outgoing Paths ({inspectedScene.choices.length})
                    </h4>
                    <div className="mt-2 space-y-1.5">
                      {inspectedScene.choices.map((c, i) => (
                        <div
                          key={c.id || i}
                          className="rounded-xl border border-purple-100 bg-white p-2.5 text-[11px] text-purple-900 shadow-2xs"
                        >
                          <div className="flex items-center justify-between gap-1 font-semibold text-purple-800">
                            <span>Option {i + 1}</span>
                            {c.impactTag && (
                              <span className="rounded-md bg-purple-100 px-1.5 py-0.5 text-[9px] font-bold text-purple-700">
                                {c.impactTag}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-purple-700 line-clamp-2">{c.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action button */}
                <div className="pt-2">
                  {currentVisited.includes(inspectedScene.id) ? (
                    <button
                      id="btn-jump-to-node"
                      onClick={() => handleJumpToScene(inspectedScene.id)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>
                        {inspectedScene.id === currentSceneId && isCurrentStoryActive
                          ? 'Resume Reading Here'
                          : 'Travel & Read This Branch'}
                      </span>
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full rounded-xl border border-purple-200 bg-purple-50 py-2.5 text-center text-xs font-medium text-purple-400 cursor-not-allowed"
                    >
                      Branch Locked (Explore in Story)
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-purple-600">
                <Compass className="mx-auto h-8 w-8 text-purple-400" />
                <p className="mt-2 font-medium">Select any node on the left to inspect its branch path and details.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
