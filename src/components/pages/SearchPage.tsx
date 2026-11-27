import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  X, 
  BookOpen, 
  GitFork, 
  Trophy, 
  Clock, 
  Sparkles, 
  SlidersHorizontal, 
  Compass, 
  Layers, 
  ChevronRight, 
  Tag, 
  Flame, 
  History, 
  CheckCircle2, 
  ArrowRight,
  Filter
} from 'lucide-react';
import { Story, SavedStoryExploration, StoryGenre, DifficultyLevel, Scene } from '../../types';

interface SearchPageProps {
  stories: Story[];
  progressMap: Record<string, SavedStoryExploration>;
  onSelectStory: (story: Story) => void;
  onNavigateToReader: () => void;
  onNavigateToMap: (story: Story) => void;
  initialQuery?: string;
}

const TRENDING_TAGS = [
  'Sunstone',
  'Temporal Paradox',
  'Cyberpunk',
  'Victorian Manor',
  'Space Station',
  'Pirate Galleon',
  'Blackwood',
  'Alchemist',
  'Multi-ending',
  'Beginner',
];

export const SearchPage: React.FC<SearchPageProps> = ({
  stories,
  progressMap = {},
  onSelectStory,
  onNavigateToReader,
  onNavigateToMap,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState<string>(initialQuery);
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedReadTime, setSelectedReadTime] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'endings' | 'readTime' | 'title'>('relevance');
  const [activeTab, setActiveTab] = useState<'stories' | 'scenes'>('stories');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('memostore_recent_searches');
      return saved ? JSON.parse(saved) : ['Sunstone', 'Cyberpunk', 'Space'];
    } catch {
      return ['Sunstone', 'Cyberpunk', 'Space'];
    }
  });

  // Save search to recents
  const recordSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed || trimmed.length < 2) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 8);
      try {
        localStorage.setItem('memostore_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleClearSearch = () => {
    setQuery('');
  };

  const handleApplyTag = (tag: string) => {
    setQuery(tag);
    recordSearch(tag);
  };

  // Helper to highlight matching text
  const highlightMatch = (text: string, term: string) => {
    if (!term.trim()) return text;
    const parts = text.split(new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === term.toLowerCase() ? (
            <mark key={i} className="rounded-sm bg-amber-200/90 px-1 py-0.5 text-amber-950 font-semibold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  // Match stories
  const searchResults = useMemo(() => {
    const q = query.toLowerCase().trim();

    const matched = stories.filter((story) => {
      // Genre filter
      if (selectedGenre !== 'All' && story.genre !== selectedGenre) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== 'All' && story.difficulty !== selectedDifficulty) {
        return false;
      }
      // Reading time filter
      if (selectedReadTime === 'short') {
        const timeNum = parseInt(story.readingTime, 10);
        if (timeNum > 8) return false;
      } else if (selectedReadTime === 'long') {
        const timeNum = parseInt(story.readingTime, 10);
        if (timeNum <= 8) return false;
      }

      // If no search query, return based on filters
      if (!q) return true;

      // Query checks
      const inTitle = story.title.toLowerCase().includes(q);
      const inTagline = story.tagline.toLowerCase().includes(q);
      const inProtagonist = story.introduction.protagonist.toLowerCase().includes(q);
      const inMission = story.introduction.mission.toLowerCase().includes(q);
      const inStakes = story.introduction.stakes.toLowerCase().includes(q);
      const inGenre = story.genre.toLowerCase().includes(q);

      // Check in scenes content
      const storyScenes: Scene[] = Object.values(story.scenes);
      const inScenes = storyScenes.some(
        (scene: Scene) =>
          scene.title.toLowerCase().includes(q) ||
          scene.content.some((p) => p.toLowerCase().includes(q)) ||
          scene.choices.some((c) => c.text.toLowerCase().includes(q))
      );

      return inTitle || inTagline || inProtagonist || inMission || inStakes || inGenre || inScenes;
    });

    // Sorting
    return matched.sort((a, b) => {
      if (sortBy === 'endings') {
        return b.totalEndings - a.totalEndings;
      }
      if (sortBy === 'readTime') {
        return parseInt(a.readingTime, 10) - parseInt(b.readingTime, 10);
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0; // relevance / default
    });
  }, [stories, query, selectedGenre, selectedDifficulty, selectedReadTime, sortBy]);

  // Deep scene search matches
  const sceneMatches = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const matches: { story: Story; scene: Scene; matchSnippet: string; matchType: 'title' | 'content' | 'choice' }[] = [];

    stories.forEach((story) => {
      if (selectedGenre !== 'All' && story.genre !== selectedGenre) return;

      const storyScenes: Scene[] = Object.values(story.scenes);
      storyScenes.forEach((scene: Scene) => {
        if (scene.title.toLowerCase().includes(q)) {
          matches.push({
            story,
            scene,
            matchSnippet: scene.title,
            matchType: 'title',
          });
        } else {
          const matchedParagraph = scene.content.find((p) => p.toLowerCase().includes(q));
          if (matchedParagraph) {
            matches.push({
              story,
              scene,
              matchSnippet: matchedParagraph,
              matchType: 'content',
            });
          } else {
            const matchedChoice = scene.choices.find((c) => c.text.toLowerCase().includes(q));
            if (matchedChoice) {
              matches.push({
                story,
                scene,
                matchSnippet: `Choice: "${matchedChoice.text}"`,
                matchType: 'choice',
              });
            }
          }
        }
      });
    });

    return matches;
  }, [stories, query, selectedGenre]);

  const genres = useMemo(() => {
    const list = Array.from(new Set(stories.map((s) => s.genre)));
    return ['All', ...list];
  }, [stories]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Header & Title */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-xs mb-3">
          <Search className="h-3.5 w-3.5 text-purple-600" />
          <span>Interactive Story Search & Discovery</span>
        </div>
        <h1 className="font-display-title text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl">
          Search Stories & Branching Scenes
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-purple-900/70">
          Find narratives by plot keywords, character names, atmosphere tones, or specific scene events across all story dimensions.
        </p>
      </div>

      {/* Main Search Bar Console */}
      <div className="mb-6 rounded-3xl border border-purple-200/90 bg-white p-4 shadow-sm sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-400" />
          <input
            id="input-global-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                recordSearch(query);
              }
            }}
            placeholder="Search by title, protagonist, plot point (e.g. 'Sunstone', 'Cyberpunk', 'Space Station')..."
            className="w-full rounded-2xl border border-purple-200/90 bg-purple-50/40 py-3.5 pl-12 pr-12 text-sm text-purple-950 placeholder-purple-400 transition focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-500/15"
          />
          {query && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-purple-400 hover:bg-purple-100 hover:text-purple-700"
              title="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Trending & Quick-Filter Tags */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1 text-xs font-semibold text-purple-900/60 mr-1">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            Trending:
          </span>
          {TRENDING_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleApplyTag(tag)}
              className={`rounded-xl border px-2.5 py-1 text-xs font-medium transition ${
                query.toLowerCase() === tag.toLowerCase()
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-purple-200 bg-purple-50/60 text-purple-800 hover:border-purple-300 hover:bg-purple-100/70'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-purple-100 pt-3">
            <span className="flex items-center gap-1 text-[11px] font-medium text-purple-800/60 mr-1">
              <History className="h-3 w-3 text-purple-400" />
              Recent:
            </span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleApplyTag(term)}
                className="rounded-lg border border-purple-100 bg-white px-2 py-0.5 text-[11px] text-purple-700 hover:border-purple-300 hover:bg-purple-50"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setRecentSearches([]);
                localStorage.removeItem('memostore_recent_searches');
              }}
              className="text-[10px] text-purple-400 hover:text-purple-600 ml-auto"
            >
              Clear history
            </button>
          </div>
        )}
      </div>

      {/* Filter Toolbar */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-purple-200/70 bg-white/90 p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        {/* Genre Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-purple-950 mr-1">Genre:</span>
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              className={`rounded-xl px-2.5 py-1 text-xs font-semibold transition ${
                selectedGenre === genre
                  ? 'bg-purple-700 text-white shadow-xs'
                  : 'bg-purple-100/70 text-purple-800 hover:bg-purple-200'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Secondary Filters: Difficulty & Sorting */}
        <div className="flex items-center gap-2">
          {/* Difficulty */}
          <select
            id="select-filter-difficulty"
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="rounded-xl border border-purple-200 bg-white px-2.5 py-1.5 text-xs font-medium text-purple-900 shadow-xs focus:border-purple-400 focus:outline-none"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          {/* Sort By */}
          <select
            id="select-sort-stories"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded-xl border border-purple-200 bg-white px-2.5 py-1.5 text-xs font-medium text-purple-900 shadow-xs focus:border-purple-400 focus:outline-none"
          >
            <option value="relevance">Relevance</option>
            <option value="endings">Most Endings</option>
            <option value="readTime">Shortest Read</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Tabs: Story Results vs Deep Scene Explorer */}
      <div className="mb-6 flex items-center justify-between border-b border-purple-200">
        <div className="flex items-center gap-4">
          <button
            id="tab-search-stories"
            type="button"
            onClick={() => setActiveTab('stories')}
            className={`flex items-center gap-2 border-b-2 pb-2.5 text-sm font-bold transition ${
              activeTab === 'stories'
                ? 'border-purple-600 text-purple-950'
                : 'border-transparent text-purple-700/60 hover:text-purple-900'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Story Adventures</span>
            <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-bold text-purple-800">
              {searchResults.length}
            </span>
          </button>

          {query.trim().length > 1 && (
            <button
              id="tab-search-scenes"
              type="button"
              onClick={() => setActiveTab('scenes')}
              className={`flex items-center gap-2 border-b-2 pb-2.5 text-sm font-bold transition ${
                activeTab === 'scenes'
                  ? 'border-purple-600 text-purple-950'
                  : 'border-transparent text-purple-700/60 hover:text-purple-900'
              }`}
            >
              <GitFork className="h-4 w-4" />
              <span>Scene Excerpts</span>
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-800">
                {sceneMatches.length}
              </span>
            </button>
          )}
        </div>

        <div className="text-xs text-purple-700">
          Showing {activeTab === 'stories' ? searchResults.length : sceneMatches.length} results
        </div>
      </div>

      {/* Content for Tab 1: Stories Grid */}
      {activeTab === 'stories' && (
        <>
          {searchResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-purple-200 bg-white/80 p-12 text-center shadow-xs">
              <Compass className="mb-3 h-12 w-12 text-purple-300" />
              <h3 className="font-display-title text-lg font-bold text-purple-950">
                No Story Matches Found
              </h3>
              <p className="mt-1 max-w-md text-xs text-purple-700">
                No interactive adventures matched "{query}" with the current filters. Try searching for broader terms like "Subterranean", "Space", "Alchemist", or reset the filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedGenre('All');
                  setSelectedDifficulty('All');
                }}
                className="mt-4 rounded-xl border border-purple-300 bg-purple-100 px-4 py-2 text-xs font-semibold text-purple-900 hover:bg-purple-200 transition"
              >
                Reset Search & Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((story) => {
                const progress = progressMap[story.id] || {
                  discoveredEndings: [],
                  visitedScenes: [],
                  playCount: 0,
                };
                const discoveredCount = progress.discoveredEndings.length;
                const percentage = Math.round((discoveredCount / story.totalEndings) * 100);

                return (
                  <div
                    key={story.id}
                    className="group flex flex-col justify-between rounded-3xl border border-purple-200/90 bg-white p-6 shadow-xs transition hover:border-purple-400 hover:shadow-md"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-lg border border-purple-200 bg-purple-100/70 px-2.5 py-1 text-[11px] font-bold text-purple-800">
                          {story.genre}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-purple-600 font-medium">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{story.readingTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-display-title text-xl font-bold tracking-tight text-purple-950 group-hover:text-purple-700 transition">
                        {highlightMatch(story.title, query)}
                      </h3>

                      {/* Tagline */}
                      <p className="mt-2 text-xs leading-relaxed text-purple-900/70 line-clamp-2">
                        {highlightMatch(story.tagline, query)}
                      </p>

                      {/* Protagonist & Stakes highlight */}
                      <div className="mt-4 rounded-xl border border-purple-100 bg-purple-50/50 p-3 text-xs">
                        <div className="text-purple-950 font-medium">
                          <span className="text-purple-500 font-semibold">Hero: </span>
                          {highlightMatch(story.introduction.protagonist, query)}
                        </div>
                        <div className="mt-1 text-purple-800/80 line-clamp-1">
                          <span className="text-purple-500 font-semibold">Stakes: </span>
                          {highlightMatch(story.introduction.stakes, query)}
                        </div>
                      </div>

                      {/* Endings progress bar */}
                      <div className="mt-4 border-t border-purple-100 pt-3">
                        <div className="flex items-center justify-between text-[11px] text-purple-700 mb-1">
                          <span>Endings Codex:</span>
                          <span className="font-bold">
                            {discoveredCount} of {story.totalEndings} unlocked
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-purple-100">
                          <div
                            className="h-full bg-purple-600 transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-6 flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectStory(story);
                          onNavigateToReader();
                        }}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-purple-400 bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-purple-700"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Read Adventure</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectStory(story);
                          onNavigateToMap(story);
                        }}
                        className="flex items-center justify-center rounded-xl border border-purple-200 bg-white p-2 text-purple-800 hover:border-purple-300 hover:bg-purple-50"
                        title="View Branch Map"
                      >
                        <GitFork className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Content for Tab 2: Scene Excerpts */}
      {activeTab === 'scenes' && (
        <div className="space-y-4">
          {sceneMatches.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-purple-200 bg-white/70 p-8 text-center text-xs text-purple-700">
              No individual scenes directly matched "{query}".
            </div>
          ) : (
            sceneMatches.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-purple-200 bg-white p-5 shadow-2xs hover:border-purple-300 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
                      {item.story.title}
                    </span>
                    <span className="text-xs font-bold text-purple-950">
                      {highlightMatch(item.scene.title, query)}
                    </span>
                  </div>
                  {item.scene.isEnding && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                      Ending Node
                    </span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-purple-900/80 bg-purple-50/50 p-3 rounded-xl border border-purple-100">
                  {highlightMatch(item.matchSnippet, query)}
                </p>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-purple-500 font-medium">
                    Depth: Step {item.scene.estimatedDepth} · {item.scene.locationTag || 'Subterranean Area'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStory(item.story);
                      onNavigateToReader();
                    }}
                    className="flex items-center gap-1 font-semibold text-purple-700 hover:text-purple-900"
                  >
                    <span>Jump to Story</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
