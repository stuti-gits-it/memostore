export type EndingType = 'victory' | 'survival' | 'mystery' | 'tragedy';

export type StoryGenre = 'Fantasy' | 'Sci-Fi' | 'Mystery Noir' | 'Cyberpunk' | 'Adventure';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Choice {
  id: string;
  text: string;
  targetSceneId: string;
  hint?: string;
  consequenceBadge?: string;
  impactTag?: 'Cautious' | 'Bold' | 'Clever' | 'Reckless';
}

export interface Scene {
  id: string;
  title: string;
  content: string[];
  choices: Choice[];
  isEnding?: boolean;
  endingType?: EndingType;
  endingTitle?: string;
  endingSummary?: string;
  atmosphereTone?: 'tense' | 'mystic' | 'triumphant' | 'hazardous' | 'somber' | 'quiet';
  estimatedDepth: number; // approximate step depth in narrative tree (e.g. 1, 2, 3, 4)
  locationTag?: string;
}

export interface StoryIntroduction {
  prologue: string[];
  protagonist: string;
  mission: string;
  stakes: string;
  startingGear?: string[];
}

export interface Story {
  id: string;
  title: string;
  tagline: string;
  genre: StoryGenre;
  readingTime: string;
  difficulty: DifficultyLevel;
  coverAccent: {
    badge: string;
    border: string;
    glow: string;
    gradient: string;
    icon: string;
  };
  introduction: StoryIntroduction;
  initialSceneId: string;
  scenes: Record<string, Scene>;
  totalEndings: number;
}

export interface ChoiceHistoryEntry {
  stepNumber: number;
  sceneId: string;
  sceneTitle: string;
  choiceId: string;
  choiceText: string;
  targetSceneId: string;
  impactTag?: string;
  timestamp: number;
}

export interface SavedStoryExploration {
  discoveredEndings: string[]; // ending scene IDs
  visitedScenes: string[];      // scene IDs visited
  playCount: number;
}

export type TextSizeSetting = 'sm' | 'base' | 'lg' | 'xl';
export type FontPreference = 'serif' | 'sans';

export type AppPage = 
  | 'library' 
  | 'search'
  | 'reader' 
  | 'map' 
  | 'history' 
  | 'codex' 
  | 'theme' 
  | 'sound'
  | 'auth';

export type ThemeMoodSetting = 
  | 'lilac-breeze' 
  | 'royal-purple' 
  | 'blush-orchid' 
  | 'midnight-violet' 
  | 'lavender-dusk' 
  | 'cozy-parchment';

export interface ThemeDefinition {
  id: ThemeMoodSetting;
  name: string;
  tagline: string;
  category: 'light' | 'dark';
  canvasBg: string;
  cardBg: string;
  cardBorder: string;
  textHeading: string;
  textBody: string;
  textMuted: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  previewColors: {
    bg: string;
    card: string;
    accent: string;
    text: string;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  createdAt: number;
  favoriteGenre?: StoryGenre;
  bio?: string;
  savedStoriesCount?: number;
}

export interface SoundSettings {
  sfxEnabled: boolean;
  ambientEnabled: boolean;
  volume: number; // 0.0 to 1.0
}
