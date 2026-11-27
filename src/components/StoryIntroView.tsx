import React from 'react';
import { 
  ArrowLeft, 
  Play, 
  User, 
  Target, 
  AlertCircle, 
  Briefcase, 
  Scroll,
  Sparkles
} from 'lucide-react';
import { Story } from '../types';

interface StoryIntroViewProps {
  story: Story;
  onBeginStory: () => void;
  onBackToLibrary: () => void;
}

export const StoryIntroView: React.FC<StoryIntroViewProps> = ({
  story,
  onBeginStory,
  onBackToLibrary,
}) => {
  const intro = story.introduction;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Back button */}
      <button
        id="btn-intro-back"
        onClick={onBackToLibrary}
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-purple-900 shadow-xs transition hover:border-purple-300 hover:bg-purple-50"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-purple-600" />
        <span>Return to Story Selection</span>
      </button>

      {/* Intro Card */}
      <div className="relative overflow-hidden rounded-3xl border border-purple-200/90 bg-white/95 p-6 shadow-xl shadow-purple-500/5 backdrop-blur-sm sm:p-10">
        {/* Glow accent */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${story.coverAccent.glow} opacity-40`}
        />

        {/* Title Header */}
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${story.coverAccent.badge}`}
            >
              {story.genre}
            </span>
            <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-0.5 text-xs font-medium text-purple-800">
              {story.readingTime} read
            </span>
            <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-0.5 text-xs font-medium text-purple-800">
              {story.totalEndings} Distinct Endings
            </span>
          </div>

          <h1 className="mt-4 font-display-title text-2xl font-bold tracking-tight text-purple-950 sm:text-4xl">
            {story.title}
          </h1>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            {story.tagline}
          </p>
        </div>

        {/* Briefing Dossier */}
        <div className="relative z-10 mt-8 grid gap-4 rounded-2xl border border-purple-100 bg-purple-50/70 p-5 sm:grid-cols-2">
          {/* Protagonist */}
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
              <User className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-purple-900">
                Protagonist
              </div>
              <div className="mt-0.5 text-xs font-semibold text-neutral-800">
                {intro.protagonist}
              </div>
            </div>
          </div>

          {/* Mission Objective */}
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <Target className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-purple-900">
                Objective
              </div>
              <div className="mt-0.5 text-xs font-semibold text-neutral-800">
                {intro.mission}
              </div>
            </div>
          </div>

          {/* High Stakes */}
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-700">
              <AlertCircle className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-purple-900">
                The Stakes
              </div>
              <div className="mt-0.5 text-xs font-semibold text-neutral-800">
                {intro.stakes}
              </div>
            </div>
          </div>

          {/* Starting Equipment */}
          {intro.startingGear && (
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Briefcase className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-purple-900">
                  Starting Kit
                </div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {intro.startingGear.map((item, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-purple-200 bg-white px-2 py-0.5 text-[10px] font-medium text-purple-800 shadow-2xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Prologue Text */}
        <div className="relative z-10 mt-8 space-y-4 rounded-2xl border border-purple-200/80 bg-[#fdfcff] p-6 sm:p-8">
          <div className="flex items-center gap-2 border-b border-purple-100 pb-3 text-xs font-bold uppercase tracking-wider text-purple-800">
            <Scroll className="h-4 w-4 text-purple-600" />
            <span>Prologue & Briefing</span>
          </div>

          <div className="space-y-4 font-serif-story text-sm leading-relaxed text-neutral-700 sm:text-base sm:leading-loose">
            {intro.prologue.map((paragraph, index) => (
              <p key={index} className="first-letter:float-left first-letter:mr-2 first-letter:text-3xl first-letter:font-bold first-letter:text-purple-700">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="relative z-10 mt-8 flex flex-col items-center justify-between gap-4 border-t border-purple-100 pt-6 sm:flex-row">
          <div className="flex items-center gap-2 text-xs font-medium text-purple-700">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span>You will make decisions at each scene to shape the outcome.</span>
          </div>

          <button
            id="btn-intro-begin-scene"
            onClick={onBeginStory}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-purple-600 px-6 py-3 font-sans text-sm font-bold text-white shadow-md shadow-purple-500/20 transition hover:bg-purple-700 active:scale-95 sm:w-auto"
          >
            <span>Begin Scene 1</span>
            <Play className="h-4 w-4 fill-white" />
          </button>
        </div>
      </div>
    </div>
  );
};
