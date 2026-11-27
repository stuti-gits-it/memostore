import React from 'react';
import { X, GitFork, CheckCircle2, Trophy, ArrowRight, CircleDot } from 'lucide-react';
import { Story, SavedStoryExploration, Scene } from '../types';

interface StoryMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  story: Story;
  visitedScenes: string[];
  currentSceneId: string;
  onJumpToScene?: (sceneId: string) => void;
}

export const StoryMapModal: React.FC<StoryMapModalProps> = ({
  isOpen,
  onClose,
  story,
  visitedScenes,
  currentSceneId,
}) => {
  if (!isOpen) return null;

  const scenesArray: Scene[] = Object.values(story.scenes);

  // Group scenes by approximate depth (1 to 5)
  const depthGroups: Record<number, Scene[]> = {};
  scenesArray.forEach((s: Scene) => {
    const d = s.estimatedDepth || 1;
    if (!depthGroups[d]) depthGroups[d] = [];
    depthGroups[d].push(s);
  });

  const depths = Object.keys(depthGroups)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl border border-purple-200 bg-white p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
              <GitFork className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display-title text-lg font-bold text-purple-950">
                Branching Storyline Map
              </h2>
              <p className="text-xs font-medium text-purple-700/80">
                {visitedScenes.length} of {scenesArray.length} scenes discovered in {story.title}
              </p>
            </div>
          </div>

          <button
            id="btn-close-map"
            onClick={onClose}
            className="rounded-xl p-2 text-purple-400 transition hover:bg-purple-50 hover:text-purple-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Story Tree Flow */}
        <div className="flex-1 overflow-y-auto py-6">
          <div className="space-y-8">
            {depths.map((depth) => (
              <div key={depth} className="relative">
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-lg bg-purple-100 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-purple-800">
                    {depth === 1 ? 'Start / Intro' : depth === 5 ? 'Branch Endings' : `Tier ${depth}`}
                  </span>
                  <div className="h-px flex-1 bg-purple-100" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {depthGroups[depth].map((scene) => {
                    const isVisited = visitedScenes.includes(scene.id);
                    const isCurrent = scene.id === currentSceneId;

                    return (
                      <div
                        key={scene.id}
                        className={`relative rounded-2xl border p-3.5 transition shadow-2xs ${
                          isCurrent
                            ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-400/50'
                            : isVisited
                            ? 'border-purple-200 bg-white'
                            : 'border-purple-100 bg-purple-50/30 opacity-60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-mono text-purple-600 font-medium uppercase">
                            {scene.isEnding ? 'Ending Node' : 'Scene Node'}
                          </span>
                          {isCurrent ? (
                            <span className="flex items-center gap-1 rounded-md bg-purple-200 px-1.5 py-0.5 text-[9px] font-bold text-purple-900">
                              <CircleDot className="h-2.5 w-2.5 text-purple-700" />
                              Current
                            </span>
                          ) : isVisited ? (
                            <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-600">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              Explored
                            </span>
                          ) : (
                            <span className="text-[9px] font-medium text-neutral-400">Locked</span>
                          )}
                        </div>

                        <div className="mt-1.5 font-display-title text-xs font-bold text-purple-950 line-clamp-1">
                          {isVisited ? scene.title : '??? (Undiscovered)'}
                        </div>

                        {scene.isEnding && (
                          <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-purple-700">
                            <Trophy className="h-3 w-3 text-purple-600" />
                            <span>{scene.endingTitle || 'Ending'}</span>
                          </div>
                        )}

                        {isVisited && !scene.isEnding && (
                          <div className="mt-2 text-[10px] font-medium text-purple-700/80">
                            {scene.choices.length} available branches
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-100 pt-4 text-xs text-purple-800">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-600" />
              <span className="font-medium">Current Scene</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="font-medium">Explored Path</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-200" />
              <span className="font-medium text-neutral-500">Undiscovered Branch</span>
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-purple-200 bg-white px-3.5 py-1.5 text-xs font-bold text-purple-900 shadow-2xs hover:bg-purple-50"
          >
            Close Map
          </button>
        </div>
      </div>
    </div>
  );
};
