import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  User, 
  BookOpen, 
  RotateCcw, 
  Volume2, 
  ShieldCheck, 
  Skull, 
  HelpCircle, 
  Compass, 
  LogIn, 
  LogOut,
  Star,
  ChevronRight
} from 'lucide-react';
import { Story, SavedStoryExploration, UserProfile, EndingType } from '../../types';
import { STORIES } from '../../data/stories';
import { soundEngine } from '../../utils/soundEngine';

interface CodexPageProps {
  progressMap: Record<string, SavedStoryExploration>;
  currentUser: UserProfile | null;
  onOpenAuthModal: (mode: 'login' | 'signup') => void;
  onLogOut: () => void;
  onSelectStoryToPlay: (story: Story) => void;
}

export const CodexPage: React.FC<CodexPageProps> = ({
  progressMap = {},
  currentUser,
  onOpenAuthModal,
  onLogOut,
  onSelectStoryToPlay,
}) => {
  const [activeStoryFilter, setActiveStoryFilter] = useState<string>('all');

  // Compute stats across all stories
  let totalEndingsPossible = 0;
  let totalEndingsDiscovered = 0;
  let totalScenesDiscovered = 0;

  STORIES.forEach((s) => {
    totalEndingsPossible += s.totalEndings;
    const p = progressMap[s.id];
    if (p) {
      totalEndingsDiscovered += p.discoveredEndings.length;
      totalScenesDiscovered += p.visitedScenes.length;
    }
  });

  const completionPct = totalEndingsPossible > 0 
    ? Math.round((totalEndingsDiscovered / totalEndingsPossible) * 100) 
    : 0;

  const getEndingBadge = (type?: EndingType) => {
    switch (type) {
      case 'victory':
        return {
          label: 'Heroic Victory',
          icon: <ShieldCheck className="h-4 w-4 text-emerald-600" />,
          color: 'border-emerald-200 bg-emerald-50 text-emerald-800',
        };
      case 'tragedy':
        return {
          label: 'Tragic Fate',
          icon: <Skull className="h-4 w-4 text-rose-600" />,
          color: 'border-rose-200 bg-rose-50 text-rose-800',
        };
      case 'survival':
        return {
          label: 'Cautious Survival',
          icon: <Compass className="h-4 w-4 text-amber-600" />,
          color: 'border-amber-200 bg-amber-50 text-amber-800',
        };
      case 'mystery':
      default:
        return {
          label: 'Mystic Destiny',
          icon: <Sparkles className="h-4 w-4 text-indigo-600" />,
          color: 'border-indigo-200 bg-indigo-50 text-indigo-800',
        };
    }
  };

  const handlePlayEndingFanfare = (type?: EndingType) => {
    soundEngine.playEndingFanfare(type);
  };

  const filteredStories = activeStoryFilter === 'all'
    ? STORIES
    : STORIES.filter((s) => s.id === activeStoryFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header Banner */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-purple-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600">
            <Trophy className="h-4 w-4" />
            <span>The Hall of Trophies & Fate</span>
          </div>
          <h1 className="mt-1 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-3xl">
            Codex of Endings & Trophies
          </h1>
          <p className="mt-1 text-sm text-purple-800/80">
            Chronicle of all discovered conclusions, fate resolutions, and reading milestones.
          </p>
        </div>

        {/* User Profile Mini Card / Sign In */}
        <div className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-purple-50/50 p-3">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white shadow-2xs"
                style={{ backgroundColor: currentUser.avatarColor || '#7c3aed' }}
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <span className="text-xs font-bold text-purple-950">{currentUser.name}</span>
                <p className="text-[11px] text-purple-600">{currentUser.email}</p>
              </div>
              <button
                id="btn-codex-logout"
                onClick={onLogOut}
                className="rounded-lg p-1.5 text-purple-400 hover:bg-purple-100 hover:text-purple-700"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-200 text-purple-700">
                <User className="h-4 w-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-purple-950">Guest Explorer</span>
                <div className="flex gap-1.5 pt-0.5">
                  <button
                    id="btn-codex-login"
                    onClick={() => onOpenAuthModal('login')}
                    className="text-[11px] font-semibold text-purple-700 hover:underline"
                  >
                    Sign In
                  </button>
                  <span className="text-[11px] text-purple-300">•</span>
                  <button
                    id="btn-codex-signup"
                    onClick={() => onOpenAuthModal('signup')}
                    className="text-[11px] font-semibold text-purple-700 hover:underline"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global Reading Stats Strip */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-purple-100 bg-white/90 p-4 shadow-2xs">
          <div className="flex items-center gap-2 text-purple-600">
            <Trophy className="h-4 w-4" />
            <span className="text-xs font-semibold">Unlocked Endings</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display-title text-2xl font-bold text-purple-950">
              {totalEndingsDiscovered}
            </span>
            <span className="text-xs text-purple-600">of {totalEndingsPossible} Total</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-purple-100">
            <div
              className="h-full rounded-full bg-purple-600 transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white/90 p-4 shadow-2xs">
          <div className="flex items-center gap-2 text-purple-600">
            <BookOpen className="h-4 w-4" />
            <span className="text-xs font-semibold">Total Scenes Read</span>
          </div>
          <p className="mt-2 font-display-title text-2xl font-bold text-purple-950">
            {totalScenesDiscovered}
          </p>
          <span className="text-[11px] text-purple-600">Across {STORIES.length} adventures</span>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white/90 p-4 shadow-2xs">
          <div className="flex items-center gap-2 text-purple-600">
            <Award className="h-4 w-4" />
            <span className="text-xs font-semibold">Reader Rank</span>
          </div>
          <p className="mt-2 font-display-title text-lg font-bold text-purple-950">
            {totalEndingsDiscovered === 0
              ? 'Novice Wayfarer'
              : totalEndingsDiscovered < 4
              ? 'Seasoned Seeker'
              : totalEndingsDiscovered < 8
              ? 'Master Chronomancer'
              : 'Omniscient Oracle'}
          </p>
          <span className="text-[11px] text-purple-600">Level {Math.max(1, totalEndingsDiscovered)} Reader</span>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white/90 p-4 shadow-2xs">
          <div className="flex items-center gap-2 text-purple-600">
            <Star className="h-4 w-4" />
            <span className="text-xs font-semibold">Discovery Pct</span>
          </div>
          <p className="mt-2 font-display-title text-2xl font-bold text-purple-950">
            {completionPct}%
          </p>
          <span className="text-[11px] text-purple-600">Codex Completion</span>
        </div>
      </div>

      {/* Story Filter Selector */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display-title text-lg font-bold text-purple-950">
          Discovered & Undiscovered Endings
        </h2>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            id="btn-filter-story-all"
            onClick={() => setActiveStoryFilter('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              activeStoryFilter === 'all'
                ? 'bg-purple-700 text-white shadow-2xs'
                : 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-50'
            }`}
          >
            All Stories
          </button>
          {STORIES.map((story) => (
            <button
              key={story.id}
              id={`btn-filter-story-${story.id}`}
              onClick={() => setActiveStoryFilter(story.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeStoryFilter === story.id
                  ? 'bg-purple-700 text-white shadow-2xs'
                  : 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-50'
              }`}
            >
              {story.title}
            </button>
          ))}
        </div>
      </div>

      {/* Story-by-story Endings Matrix */}
      <div className="space-y-8">
        {filteredStories.map((story) => {
          const progress = progressMap[story.id] || {
            discoveredEndings: [],
            visitedScenes: [],
            playCount: 0,
          };

          // Find all ending scenes in this story
          const endingScenes = Object.values(story.scenes).filter((s) => s.isEnding);

          return (
            <div
              key={story.id}
              className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xs sm:p-8"
            >
              {/* Story Header */}
              <div className="flex flex-col gap-3 border-b border-purple-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800 uppercase">
                      {story.genre}
                    </span>
                    <span className="text-xs text-purple-600">
                      {progress.discoveredEndings.length} of {story.totalEndings} Discovered
                    </span>
                  </div>
                  <h3 className="mt-1 font-display-title text-xl font-bold text-purple-950">
                    {story.title}
                  </h3>
                  <p className="text-xs text-purple-700">{story.tagline}</p>
                </div>

                <button
                  id={`btn-play-story-${story.id}`}
                  onClick={() => onSelectStoryToPlay(story)}
                  className="flex items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-800"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Play / Revisit Story</span>
                </button>
              </div>

              {/* Endings Cards Grid */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {endingScenes.map((scene) => {
                  const isUnlocked = progress.discoveredEndings.includes(scene.id);
                  const badge = getEndingBadge(scene.endingType);

                  return (
                    <div
                      key={scene.id}
                      className={`relative rounded-2xl border p-5 transition shadow-2xs ${
                        isUnlocked
                          ? 'border-purple-200 bg-purple-50/30 hover:border-purple-300 hover:bg-white'
                          : 'border-dashed border-purple-200 bg-purple-50/20 opacity-70'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            isUnlocked
                              ? badge.color
                              : 'border-purple-200 bg-purple-100 text-purple-500'
                          }`}
                        >
                          {isUnlocked ? badge.icon : <Lock className="h-3.5 w-3.5" />}
                          <span>{isUnlocked ? badge.label : 'Locked Fate'}</span>
                        </div>

                        {isUnlocked && (
                          <button
                            id={`btn-fanfare-${scene.id}`}
                            onClick={() => handlePlayEndingFanfare(scene.endingType)}
                            className="flex items-center gap-1 rounded-lg border border-purple-200 bg-white px-2 py-1 text-[11px] font-medium text-purple-700 shadow-2xs hover:bg-purple-50"
                            title="Play dramatic fanfare audio for this ending"
                          >
                            <Volume2 className="h-3 w-3 text-purple-600" />
                            <span>Fanfare</span>
                          </button>
                        )}
                      </div>

                      <h4 className="mt-3 font-display-title text-base font-bold text-purple-950">
                        {isUnlocked ? scene.endingTitle || scene.title : 'Undiscovered Conclusion'}
                      </h4>

                      <p className="mt-2 text-xs leading-relaxed text-purple-800/90">
                        {isUnlocked
                          ? scene.endingSummary || scene.content[0]
                          : 'Navigate this storyline and make the critical choices to unveil this destiny.'}
                      </p>

                      {isUnlocked && (
                        <div className="mt-4 flex items-center justify-between border-t border-purple-100 pt-3 text-[11px] text-emerald-700 font-semibold">
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Discovered & Recorded</span>
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
