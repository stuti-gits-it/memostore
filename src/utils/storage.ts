import { SavedStoryExploration } from '../types';

const STORAGE_PREFIX = 'interactive_story_builder_';

export function getStoryProgress(storyId: string): SavedStoryExploration {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}progress_${storyId}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to parse progress from storage', e);
  }
  return {
    discoveredEndings: [],
    visitedScenes: [],
    playCount: 0,
  };
}

export function saveStoryProgress(storyId: string, progress: SavedStoryExploration): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}progress_${storyId}`, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress to storage', e);
  }
}

export function recordSceneVisit(storyId: string, sceneId: string, isEnding?: boolean): SavedStoryExploration {
  const current = getStoryProgress(storyId);
  const updatedScenes = Array.from(new Set([...current.visitedScenes, sceneId]));
  let updatedEndings = current.discoveredEndings;

  if (isEnding && !updatedEndings.includes(sceneId)) {
    updatedEndings = [...updatedEndings, sceneId];
  }

  const updated: SavedStoryExploration = {
    ...current,
    visitedScenes: updatedScenes,
    discoveredEndings: updatedEndings,
    playCount: isEnding ? current.playCount + 1 : current.playCount,
  };

  saveStoryProgress(storyId, updated);
  return updated;
}
