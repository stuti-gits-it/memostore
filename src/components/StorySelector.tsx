import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Clock, 
  Trophy, 
  Compass, 
  Orbit, 
  Key, 
  ChevronRight, 
  GitFork, 
  Layers,
  Cpu,
  Ship,
  Search,
  BookOpen,
  Filter,
  X
} from 'lucide-react';
import { Story, SavedStoryExploration, StoryGenre } from '../types';

interface StorySelectorProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  progressMap: Record<string, SavedStoryExploration>;
  onNavigateToSearch?: () => void;
  onNavigateToAuth?: () => void;
}

const HOME_SEARCH_TAGS = [
  { label: 'All', query: '' },
  { label: '⚔️ Fantasy', query: 'Fantasy' },
  { label: '🚀 Sci-Fi', query: 'Sci-Fi' },
  { label: '🕵️ Noir', query: 'Mystery Noir' },
  { label: '🤖 Cyberpunk', query: 'Cyberpunk' },
  { label: '⏳ Time Paradox', query: 'Temporal' },
  { label: '💎 Sunstone', query: 'Sunstone' },
  { label: '⚡ Quick (<8m)', query: 'quick' },
];

export const StorySelector: React.FC<StorySelectorProps> = ({
  stories,
  onSelectStory,
  progressMap = {},
  onNavigateToSearch,
  onNavigateToAuth,
}) => {
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'endings' | 'time' | 'title'>('featured');

  const getStoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="h-6 w-6 text-purple-600" />;
      case 'Orbit':
        return <Orbit className="h-6 w-6 text-indigo-600" />;
      case 'Key':
        return <Key className="h-6 w-6 text-fuchsia-600" />;
      case 'Cpu':
        return <Cpu className="h-6 w-6 text-cyan-600" />;
      case 'Ship':
        return <Ship className="h-6 w-6 text-amber-600" />;
      case 'Clock':
        return <Clock className="h-6 w-6 text-emerald-600" />;
      default:
        return <Sparkles className="h-6 w-6 text-purple-600" />;
    }
  };

  // Helper to highlight matching text
  const highlightMatch = (text: string, term: string) => {
    if (!term.trim() || term.toLowerCase() === 'quick') return text;
    const parts = text.split(new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === term.toLowerCase() ? (
            <mark key={i} className="rounded-xs bg-amber-200/90 px-0.5 text-amber-950 font-semibold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  // Compute available genres dynamically
  const availableGenres = useMemo(() => {
    const set = new Set<string>();
    stories.forEach((s) => set.add(s.genre));
    return ['All', ...Array.from(set)];
  }, [stories]);

  // Filter stories based on selected genre, difficulty & search query
  const filteredStories = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    const matched = stories.filter((story) => {
      const matchesGenre = selectedGenre === 'All' || story.genre === selectedGenre;
      const matchesDifficulty = selectedDifficulty === 'All' || story.difficulty === selectedDifficulty;

      if (!matchesGenre || !matchesDifficulty) return false;

      if (!q) return true;

      if (q === 'quick') {
        return parseInt(story.readingTime, 10) <= 8;
      }

      const matchesSearch =
        story.title.toLowerCase().includes(q) ||
        story.tagline.toLowerCase().includes(q) ||
        story.genre.toLowerCase().includes(q) ||
        story.introduction.protagonist.toLowerCase().includes(q) ||
        story.introduction.mission.toLowerCase().includes(q) ||
        story.introduction.stakes.toLowerCase().includes(q);

      return matchesSearch;
    });

    return matched.sort((a, b) => {
      if (sortBy === 'endings') {
        return b.totalEndings - a.totalEndings;
      }
      if (sortBy === 'time') {
        return parseInt(a.readingTime, 10) - parseInt(b.readingTime, 10);
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0; // featured
    });
  }, [stories, selectedGenre, selectedDifficulty, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Intro Header */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-purple-600" />
          <span>memostore · Interactive Story Platform</span>
        </div>
        <h1 className="mt-4 font-display-title text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl md:text-5xl">
          Where Every Choice Shapes Destiny
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-purple-900/70 sm:text-base">
          Experience interactive narratives scene by scene. Make decisive choices, branch across multiple storylines, unlock different endings, and track your path.
        </p>
      </div>

      {/* Feature Highlights Banner */}
      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-2xl border border-purple-200/80 bg-white/90 p-4 text-center shadow-xs">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
            <GitFork className="h-4 w-4" />
          </div>
          <div className="text-xs font-bold text-purple-950">Branching Paths</div>
          <div className="mt-0.5 text-[11px] text-purple-600/80">Every choice alters the path</div>
        </div>
        <div className="rounded-2xl border border-purple-200/80 bg-white/90 p-4 text-center shadow-xs">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Trophy className="h-4 w-4" />
          </div>
          <div className="text-xs font-bold text-purple-950">Multiple Endings</div>
          <div className="mt-0.5 text-[11px] text-purple-600/80">Victory, mystery, or fate</div>
        </div>
        <div className="rounded-2xl border border-purple-200/80 bg-white/90 p-4 text-center shadow-xs">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-700">
            <Layers className="h-4 w-4" />
          </div>
          <div className="text-xs font-bold text-purple-950">Choice History</div>
          <div className="mt-0.5 text-[11px] text-purple-600/80">Track & rewind decisions</div>
        </div>
        <div className="rounded-2xl border border-purple-200/80 bg-white/90 p-4 text-center shadow-xs">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <Clock className="h-4 w-4" />
          </div>
          <div className="text-xs font-bold text-purple-950">Quick Restarts</div>
          <div className="mt-0.5 text-[11px] text-purple-600/80">Replay to explore all fates</div>
        </div>
      </div>

      {/* Story Library Controls: Search & Genre Filters */}
      <div className="mb-8 space-y-4 rounded-3xl border border-purple-200/90 bg-white/95 p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display-title text-xl font-bold tracking-wide text-purple-950 sm:text-2xl">
                Explore Story Vault
              </h2>
              {onNavigateToSearch && (
                <button
                  type="button"
                  onClick={onNavigateToSearch}
                  className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 hover:bg-purple-100 hover:border-purple-300 transition"
                >
                  Advanced Search →
                </button>
              )}
            </div>
            <p className="text-xs text-purple-700/80">
              Showing {filteredStories.length} of {stories.length} interactive adventures
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400" />
            <input
              id="input-search-stories"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search adventures, characters, or plot points..."
              className="w-full rounded-2xl border border-purple-200/90 bg-purple-50/40 py-2.5 pl-10 pr-9 text-xs text-purple-950 placeholder-purple-400 transition focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-purple-500/15 shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Trending Home Search Tag Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-purple-100">
          <span className="text-[11px] font-semibold text-purple-900/60 mr-1">Quick Search:</span>
          {HOME_SEARCH_TAGS.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => setSearchQuery(tag.query)}
              className={`rounded-xl border px-2.5 py-1 text-[11px] font-medium transition ${
                searchQuery.toLowerCase() === tag.query.toLowerCase()
                  ? 'border-purple-600 bg-purple-600 text-white shadow-2xs'
                  : 'border-purple-200/80 bg-purple-50/60 text-purple-800 hover:border-purple-300 hover:bg-purple-100/70'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Filter Row: Genre Pills, Difficulty Selector, and Sort Order */}
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between border-t border-purple-100">
          {/* Genre Pill Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-xs font-bold text-purple-950 mr-1">Genre:</span>
            {availableGenres.map((genre) => {
              const isSelected = selectedGenre === genre;
              const count = genre === 'All' 
                ? stories.length 
                : stories.filter((s) => s.genre === genre).length;

              return (
                <button
                  key={genre}
                  id={`btn-filter-genre-${genre.toLowerCase().replace(/\s+/g, '-')}`}
                  type="button"
                  onClick={() => setSelectedGenre(genre)}
                  className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-purple-600 bg-purple-600 text-white shadow-xs'
                      : 'border-purple-200 bg-white text-purple-800 hover:border-purple-300 hover:bg-purple-50 shadow-2xs'
                  }`}
                >
                  <span>{genre}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isSelected
                        ? 'bg-purple-700 text-white'
                        : 'bg-purple-100 text-purple-700'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary Controls: Difficulty & Sort */}
          <div className="flex items-center gap-2">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="rounded-xl border border-purple-200 bg-white px-2.5 py-1 text-xs text-purple-900 shadow-2xs focus:border-purple-400 focus:outline-none"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-xl border border-purple-200 bg-white px-2.5 py-1 text-xs text-purple-900 shadow-2xs focus:border-purple-400 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="endings">Most Endings</option>
              <option value="time">Shortest Read</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stories Selection Grid */}
      {filteredStories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-purple-200 bg-white/70 p-12 text-center shadow-xs">
          <BookOpen className="mb-3 h-10 w-10 text-purple-300" />
          <h3 className="font-display-title text-base font-bold text-purple-950">
            No Stories Found
          </h3>
          <p className="mt-1 text-xs text-purple-600">
            No adventures matched "{searchQuery}" with the current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedGenre('All');
              setSelectedDifficulty('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-xl border border-purple-300 bg-purple-100 px-3.5 py-1.5 text-xs font-semibold text-purple-800 transition hover:bg-purple-200"
          >
            Clear Search & Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredStories.map((story) => {
            const progress = progressMap[story.id] || { discoveredEndings: [], visitedScenes: [], playCount: 0 };
            const discoveredCount = progress.discoveredEndings.length;
            const percentage = Math.round((discoveredCount / story.totalEndings) * 100);

            return (
              <div
                key={story.id}
                id={`story-card-${story.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-200/90 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/10"
              >
                {/* Subtle top glow */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${story.coverAccent.glow} opacity-60 transition-opacity group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  {/* Category & Badge Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${story.coverAccent.badge}`}
                    >
                      {story.genre}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-medium text-purple-600">
                      <Clock className="h-3 w-3" />
                      {story.readingTime}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="mt-4 flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-purple-200 bg-purple-50 shadow-xs group-hover:scale-105 transition-transform">
                      {getStoryIcon(story.coverAccent.icon)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display-title text-base font-bold text-purple-950 group-hover:text-purple-700 transition-colors sm:text-lg line-clamp-1">
                        {highlightMatch(story.title, searchQuery)}
                      </h3>
                      <span className="text-[11px] font-medium text-purple-600">
                        {story.difficulty} · {Object.keys(story.scenes).length} Scenes
                      </span>
                    </div>
                  </div>

                  {/* Protagonist subtitle */}
                  <div className="mt-2 text-[11px] font-medium text-purple-800/90 italic truncate">
                    As {highlightMatch(story.introduction.protagonist, searchQuery)}
                  </div>

                  {/* Tagline */}
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 line-clamp-3">
                    {highlightMatch(story.tagline, searchQuery)}
                  </p>

                  {/* Exploration Progress */}
                  <div className="mt-5 rounded-2xl border border-purple-100 bg-purple-50/60 p-3.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1 font-medium text-purple-800">
                        <Trophy className="h-3.5 w-3.5 text-purple-600" />
                        Endings Unlocked
                      </span>
                      <span className="font-bold text-purple-950">
                        {discoveredCount} / {story.totalEndings}
                      </span>
                    </div>
                    {/* Mini Progress Bar */}
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-purple-200/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-500"
                        style={{ width: `${Math.max(percentage, 6)}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-purple-700">
                      <span>{progress.visitedScenes.length} scenes discovered</span>
                      <span>{progress.playCount} run{progress.playCount === 1 ? '' : 's'} completed</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="relative z-10 mt-5 pt-3 border-t border-purple-100">
                  <button
                    id={`btn-start-${story.id}`}
                    onClick={() => onSelectStory(story)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-purple-700 active:scale-[0.98]"
                  >
                    <span>{progress.visitedScenes.length > 0 ? 'Resume / Replay Story' : 'Begin Story'}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
