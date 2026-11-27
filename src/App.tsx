import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StorySelector } from './components/StorySelector';
import { ReaderPage } from './components/pages/ReaderPage';
import { StoryMapPage } from './components/pages/StoryMapPage';
import { HistoryPage } from './components/pages/HistoryPage';
import { CodexPage } from './components/pages/CodexPage';
import { ThemeStudioPage } from './components/pages/ThemeStudioPage';
import { SoundStudioPage } from './components/pages/SoundStudioPage';
import { SearchPage } from './components/pages/SearchPage';
import { AuthPage } from './components/pages/AuthPage';
import { AuthModal } from './components/AuthModal';
import { soundEngine } from './utils/soundEngine';
import { STORIES } from './data/stories';
import { 
  Story, 
  Scene, 
  Choice, 
  ChoiceHistoryEntry, 
  SavedStoryExploration, 
  TextSizeSetting, 
  ThemeMoodSetting, 
  FontPreference, 
  UserProfile, 
  SoundSettings,
  AppPage 
} from './types';
import { 
  getStoryProgress, 
  recordSceneVisit 
} from './utils/storage';
import { 
  getStoredTheme, 
  setStoredTheme, 
  getStoredFont, 
  setStoredFont, 
  getThemeById 
} from './utils/theme';
import { 
  getCurrentUser, 
  logOut as performLogout 
} from './utils/auth';
import { CheckCircle2 } from 'lucide-react';

type StoryPhase = 'intro' | 'scene' | 'ending';

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('library');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [storyPhase, setStoryPhase] = useState<StoryPhase>('intro');
  const [currentSceneId, setCurrentSceneId] = useState<string>('');
  const [choiceHistory, setChoiceHistory] = useState<ChoiceHistoryEntry[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, SavedStoryExploration>>({});
  
  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  // Sound Engine State
  const [soundSettings, setSoundSettings] = useState<SoundSettings>(soundEngine.settings);

  // User reading preferences
  const [textSize, setTextSize] = useState<TextSizeSetting>('base');
  const [themeMood, setThemeMood] = useState<ThemeMoodSetting>('lilac-breeze');
  const [fontPreference, setFontPreference] = useState<FontPreference>('serif');

  // Authentication state
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authToast, setAuthToast] = useState<string | null>(null);

  // Load progress, preferences, and auth state on mount
  useEffect(() => {
    // 1. Load stories progress
    const loaded: Record<string, SavedStoryExploration> = {};
    STORIES.forEach((s) => {
      loaded[s.id] = getStoryProgress(s.id);
    });
    setProgressMap(loaded);

    // 2. Load stored preferences
    try {
      const savedSize = localStorage.getItem('isb_pref_text_size') as TextSizeSetting;
      if (savedSize) setTextSize(savedSize);
      
      const savedTheme = getStoredTheme();
      if (savedTheme) setThemeMood(savedTheme);

      const savedFont = getStoredFont();
      if (savedFont) setFontPreference(savedFont);
    } catch (e) {}

    // 3. Load active authenticated user
    try {
      const user = getCurrentUser();
      if (user) {
        setCurrentUser(user);
      }
    } catch (e) {}
  }, []);

  const handleTextSizeChange = (newSize: TextSizeSetting) => {
    setTextSize(newSize);
    try {
      localStorage.setItem('isb_pref_text_size', newSize);
    } catch (e) {}
  };

  const handleThemeMoodChange = (newMood: ThemeMoodSetting) => {
    setThemeMood(newMood);
    setStoredTheme(newMood);
  };

  const handleFontPreferenceChange = (newFont: FontPreference) => {
    setFontPreference(newFont);
    setStoredFont(newFont);
  };

  // Auth handlers
  const handleOpenAuthModal = (mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setAuthToast(`Signed in as ${user.name}`);
    setTimeout(() => setAuthToast(null), 3500);
  };

  const handleLogOut = () => {
    performLogout();
    setCurrentUser(null);
    setAuthToast('You have signed out successfully.');
    setTimeout(() => setAuthToast(null), 3000);
  };

  // Start selecting a story
  const handleSelectStory = (story: Story) => {
    soundEngine.playClickSound();
    setActiveStory(story);
    setStoryPhase('intro');
    setCurrentSceneId(story.initialSceneId);
    setChoiceHistory([]);
  };

  // Transition from Intro to Scene 1
  const handleBeginStory = () => {
    if (!activeStory) return;
    const initialScene = activeStory.scenes[activeStory.initialSceneId];
    if (initialScene) {
      soundEngine.playStoryBeginSound();
      soundEngine.playSceneAtmosphere(initialScene.atmosphereTone);
      setCurrentSceneId(initialScene.id);
      setStoryPhase('scene');
      
      // Record visit
      const updated = recordSceneVisit(activeStory.id, initialScene.id, initialScene.isEnding);
      setProgressMap((prev) => ({ ...prev, [activeStory.id]: updated }));
    }
  };

  // Making a decision at a scene
  const handleMakeChoice = (choice: Choice) => {
    if (!activeStory) return;
    const currentScene = activeStory.scenes[currentSceneId];
    const targetScene = activeStory.scenes[choice.targetSceneId];

    if (!targetScene) {
      console.error(`Target scene ${choice.targetSceneId} not found in story.`);
      return;
    }

    // Play dramatic decision hit
    soundEngine.playChoiceBoom(choice.impactTag);

    // Append to choice history
    const historyEntry: ChoiceHistoryEntry = {
      stepNumber: choiceHistory.length + 1,
      sceneId: currentScene ? currentScene.id : currentSceneId,
      sceneTitle: currentScene ? currentScene.title : 'Decision Point',
      choiceId: choice.id,
      choiceText: choice.text,
      targetSceneId: targetScene.id,
      impactTag: choice.impactTag,
      timestamp: Date.now(),
    };

    const newHistory = [...choiceHistory, historyEntry];
    setChoiceHistory(newHistory);
    setCurrentSceneId(targetScene.id);

    // Record scene visit and check if ending
    const updated = recordSceneVisit(activeStory.id, targetScene.id, targetScene.isEnding);
    setProgressMap((prev) => ({ ...prev, [activeStory.id]: updated }));

    // If target scene is an ending, transition to ending phase
    if (targetScene.isEnding) {
      soundEngine.playEndingFanfare(targetScene.endingType);
      setStoryPhase('ending');
    } else {
      soundEngine.playSceneAtmosphere(targetScene.atmosphereTone);
      setStoryPhase('scene');
    }

    // Scroll to top for scene transition
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step back / Undo last choice
  const handleUndo = () => {
    if (!activeStory || choiceHistory.length === 0) return;

    soundEngine.playRewindSound();
    const previousHistory = [...choiceHistory];
    const lastEntry = previousHistory.pop();
    setChoiceHistory(previousHistory);

    if (lastEntry) {
      setCurrentSceneId(lastEntry.sceneId);
      const prevScene = activeStory.scenes[lastEntry.sceneId];
      if (prevScene) {
        soundEngine.playSceneAtmosphere(prevScene.atmosphereTone);
      }
      setStoryPhase('scene');
    }
  };

  // Rewind to a specific historic step from the Drawer
  const handleRewindToStep = (stepIndex: number) => {
    if (!activeStory || stepIndex < 0 || stepIndex >= choiceHistory.length) return;

    soundEngine.playRewindSound();
    const targetEntry = choiceHistory[stepIndex];
    const slicedHistory = choiceHistory.slice(0, stepIndex);

    setChoiceHistory(slicedHistory);
    setCurrentSceneId(targetEntry.sceneId);
    const prevScene = activeStory.scenes[targetEntry.sceneId];
    if (prevScene) {
      soundEngine.playSceneAtmosphere(prevScene.atmosphereTone);
    }
    setStoryPhase('scene');
  };

  // Restart active story
  const handleRestart = () => {
    if (!activeStory) return;
    soundEngine.playRewindSound();
    setChoiceHistory([]);
    setCurrentSceneId(activeStory.initialSceneId);
    setStoryPhase('intro');
  };

  // Return to story library
  const handleExitToLibrary = () => {
    soundEngine.playClickSound();
    setActiveStory(null);
    setStoryPhase('selection');
    setChoiceHistory([]);
    setCurrentSceneId('');
  };

  // Active Scene computation
  const activeScene: Scene | undefined = activeStory
    ? activeStory.scenes[currentSceneId]
    : undefined;

  // Total discovered endings count across all stories
  const totalDiscoveredEndings = Object.values(progressMap).reduce<number>(
    (acc, val) => acc + ((val as SavedStoryExploration)?.discoveredEndings?.length || 0),
    0
  );

  const activeThemeObj = getThemeById(themeMood);

  return (
    <div 
      data-theme={themeMood}
      className={`min-h-screen transition-colors duration-300 ${activeThemeObj.canvasBg} ${
        fontPreference === 'serif' ? 'font-serif-story' : 'font-sans'
      }`}
    >
      {/* Toast Notification */}
      {authToast && (
        <div 
          id="auth-status-toast"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl border border-purple-300 bg-white/95 px-4 py-3 text-xs font-bold text-purple-950 shadow-xl shadow-purple-950/15 backdrop-blur-md animate-in fade-in slide-in-from-bottom-2"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{authToast}</span>
        </div>
      )}

      {/* Universal Navigation Bar */}
      <Navbar
        activePage={activePage}
        onNavigate={(page: AppPage) => {
          soundEngine.playClickSound();
          setActivePage(page);
        }}
        activeStory={activeStory}
        historyCount={choiceHistory.length}
        onRestart={handleRestart}
        onUndo={handleUndo}
        canUndo={choiceHistory.length > 0}
        textSize={textSize}
        onChangeTextSize={handleTextSizeChange}
        themeMood={themeMood}
        soundSettings={soundSettings}
        currentStep={choiceHistory.length + 1}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
        onLogOut={handleLogOut}
        discoveredEndingsCount={totalDiscoveredEndings}
        totalStoriesCount={STORIES.length}
      />

      {/* Primary Dedicated Page Content View */}
      <main className="relative pb-16">
        {/* Page 1: Story Library */}
        {activePage === 'library' && (
          <StorySelector
            stories={STORIES}
            onSelectStory={(story) => {
              handleSelectStory(story);
              setActivePage('reader');
            }}
            progressMap={progressMap}
            onNavigateToSearch={() => setActivePage('search')}
            onNavigateToAuth={() => setActivePage('auth')}
          />
        )}

        {/* Page 2: Reader Page (Intro, Active Decisions, Endings) */}
        {activePage === 'reader' && (
          <ReaderPage
            activeStory={activeStory}
            activeScene={activeScene}
            storyPhase={storyPhase}
            choiceHistory={choiceHistory}
            textSize={textSize}
            soundSettings={soundSettings}
            totalEndingsCount={activeStory ? activeStory.totalEndings : 0}
            discoveredEndingsCount={
              activeStory
                ? progressMap[activeStory.id]?.discoveredEndings.length || 1
                : 0
            }
            canUndo={choiceHistory.length > 0}
            onBeginStory={handleBeginStory}
            onMakeChoice={handleMakeChoice}
            onUndo={handleUndo}
            onRestart={handleRestart}
            onExitToLibrary={handleExitToLibrary}
            onNavigateToMap={() => setActivePage('map')}
            onNavigateToHistory={() => setActivePage('history')}
            onNavigateToTheme={() => setActivePage('theme')}
            onNavigateToSound={() => setActivePage('sound')}
            onNavigateToLibrary={() => setActivePage('library')}
          />
        )}

        {/* Page 3: Full Branching Story Map Page */}
        {activePage === 'map' && (
          <StoryMapPage
            activeStory={activeStory}
            progressMap={progressMap}
            visitedScenes={
              activeStory
                ? progressMap[activeStory.id]?.visitedScenes || []
                : progressMap[STORIES[0].id]?.visitedScenes || []
            }
            currentSceneId={
              currentSceneId ||
              (activeStory ? activeStory.initialSceneId : STORIES[0].initialSceneId)
            }
            allStories={STORIES}
            onSelectStoryToExplore={(story) => {
              setActiveStory(story);
              setCurrentSceneId(story.initialSceneId);
            }}
            onSelectScene={(sceneId) => {
              setCurrentSceneId(sceneId);
              setStoryPhase('scene');
              setActivePage('reader');
            }}
            onNavigateToReader={() => setActivePage('reader')}
            hasActiveStory={Boolean(activeStory)}
          />
        )}

        {/* Page 4: Decision Chronicle & History Page */}
        {activePage === 'history' && (
          <HistoryPage
            history={choiceHistory}
            activeStory={activeStory}
            currentSceneTitle={activeScene ? activeScene.title : 'Active Scene'}
            onRewindToStep={(stepIndex) => {
              handleRewindToStep(stepIndex);
              setActivePage('reader');
            }}
            onUndoLastStep={handleUndo}
            onNavigateToReader={() => setActivePage('reader')}
            onNavigateToLibrary={() => setActivePage('library')}
          />
        )}

        {/* Page 5: Endings Codex & Progression Page */}
        {activePage === 'codex' && (
          <CodexPage
            stories={STORIES}
            progressMap={progressMap}
            currentUser={currentUser}
            onOpenAuthModal={handleOpenAuthModal}
            onLogOut={handleLogOut}
            onSelectStoryToPlay={(story) => {
              handleSelectStory(story);
              setActivePage('reader');
            }}
          />
        )}

        {/* Page 6: Theme & Typography Studio Page */}
        {activePage === 'theme' && (
          <ThemeStudioPage
            currentTheme={themeMood}
            onChangeTheme={handleThemeMoodChange}
            currentTextSize={textSize}
            onChangeTextSize={handleTextSizeChange}
            currentFont={fontPreference}
            onChangeFont={handleFontPreferenceChange}
            onNavigateToReader={() => setActivePage('reader')}
            hasActiveStory={Boolean(activeStory)}
          />
        )}

        {/* Page 7: Dramatic Sound Sanctuary Page */}
        {activePage === 'sound' && (
          <SoundStudioPage
            settings={soundSettings}
            onUpdateSettings={setSoundSettings}
            onNavigateToReader={() => setActivePage('reader')}
            hasActiveStory={Boolean(activeStory)}
            currentAtmosphere={activeScene?.atmosphereTone || 'mystic'}
          />
        )}

        {/* Page 8: Dedicated Story & Scene Search Page */}
        {activePage === 'search' && (
          <SearchPage
            stories={STORIES}
            progressMap={progressMap}
            onSelectStory={(story) => {
              handleSelectStory(story);
              setActivePage('reader');
            }}
            onNavigateToReader={() => setActivePage('reader')}
            onNavigateToMap={(story) => {
              setActiveStory(story);
              setCurrentSceneId(story.initialSceneId);
              setActivePage('map');
            }}
          />
        )}

        {/* Page 9: Dedicated Authentication & Explorer Profile Page */}
        {activePage === 'auth' && (
          <AuthPage
            currentUser={currentUser}
            onLoginSuccess={(user) => {
              handleAuthSuccess(user);
            }}
            onLogOut={handleLogOut}
            onNavigateToLibrary={() => setActivePage('library')}
            onNavigateToReader={() => setActivePage('reader')}
            discoveredEndingsCount={totalDiscoveredEndings}
            totalStoriesCount={STORIES.length}
          />
        )}
      </main>

      {/* Sign In & Sign Up Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
