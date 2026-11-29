import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { generateMystery } from '../data/mysteryData';
import { sfx } from '../utils/soundFX';

const GameContext = createContext();

const STORAGE_KEY = 'THE_LAST_INTERNET_SAVE_V4';

export function GameProvider({ children }) {
  // Mystery Engine Instance (Easy / Medium / Hard)
  const [mystery, setMystery] = useState(() => generateMystery("medium"));
  const [difficultyLevel, setDifficultyLevel] = useState("medium");

  // Navigation & browser state
  const [activeTab, setActiveTab] = useState('search.net');
  const [currentUrl, setCurrentUrl] = useState('https://search.net');
  const [history, setHistory] = useState(['https://search.net']);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Investigation & Puzzle State
  const [currentStep, setCurrentStep] = useState(1);
  const [discoveredClues, setDiscoveredClues] = useState([]);
  const [countdown, setCountdown] = useState(mystery.meta.initialCountdownSeconds);
  const [mailLoggedIn, setMailLoggedIn] = useState(false);
  const [mapNodeUnlocked, setMapNodeUnlocked] = useState(false);
  const [driveUnlocked, setDriveUnlocked] = useState(false);
  const [bufferDescrambled, setBufferDescrambled] = useState(false);
  const [openedFiles, setOpenedFiles] = useState([]);
  const [isEvidenceDrawerOpen, setIsEvidenceDrawerOpen] = useState(false);
  const [isHintModalOpen, setIsHintModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isVictoryModalOpen, setIsVictoryModalOpen] = useState(false);
  const [isCaseSolved, setIsCaseSolved] = useState(false);
  const [is3DMode, setIs3DMode] = useState(true);
  const [isCrtEnabled, setIsCrtEnabled] = useState(false);
  const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [userNotes, setUserNotes] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  // Change difficulty & re-seed
  const changeDifficulty = (newDiff) => {
    setDifficultyLevel(newDiff);
    const newMystery = generateMystery(newDiff);
    setMystery(newMystery);
    setCountdown(newMystery.meta.initialCountdownSeconds);
    // Reset state for new difficulty
    setDiscoveredClues([]);
    setMailLoggedIn(false);
    setMapNodeUnlocked(false);
    setDriveUnlocked(false);
    setBufferDescrambled(false);
    setOpenedFiles([]);
    setCurrentStep(1);
    setIsVictoryModalOpen(false);
    setIsCaseSolved(false);
    showToast(`Difficulty set to ${newMystery.difficulty.label}`);

    // Inform backend
    fetch('/api/set-difficulty', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ difficulty: newDiff })
    }).catch(() => {});
  };

  // Generate completely fresh random mystery seed
  const regenerateNewMystery = () => {
    sfx.playGlitch();
    const newMystery = generateMystery(difficultyLevel);
    setMystery(newMystery);
    setCountdown(newMystery.meta.initialCountdownSeconds);
    setDiscoveredClues([]);
    setMailLoggedIn(false);
    setMapNodeUnlocked(false);
    setDriveUnlocked(false);
    setBufferDescrambled(false);
    setOpenedFiles([]);
    setCurrentStep(1);
    setIsVictoryModalOpen(false);
    setIsCaseSolved(false);
    showToast("NEW MYSTERY SEEDED: System state randomized.");
  };

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.difficultyLevel) {
          setDifficultyLevel(parsed.difficultyLevel);
          const restored = generateMystery(parsed.difficultyLevel, parsed.seed);
          setMystery(restored);
        }
        if (parsed.currentStep) setCurrentStep(parsed.currentStep);
        if (parsed.discoveredClues) setDiscoveredClues(parsed.discoveredClues);
        if (parsed.mailLoggedIn) setMailLoggedIn(parsed.mailLoggedIn);
        if (parsed.mapNodeUnlocked) setMapNodeUnlocked(parsed.mapNodeUnlocked);
        if (parsed.driveUnlocked) setDriveUnlocked(parsed.driveUnlocked);
        if (parsed.bufferDescrambled) setBufferDescrambled(parsed.bufferDescrambled);
        if (parsed.openedFiles) setOpenedFiles(parsed.openedFiles);
        if (parsed.userNotes) setUserNotes(parsed.userNotes);
        if (parsed.isCaseSolved) setIsCaseSolved(true);
        if (parsed.isVictory) {
          setIsCaseSolved(true);
          setIsVictoryModalOpen(true);
        }
      } catch (e) {
        console.error("Failed to parse local save", e);
      }
    }
  }, []);

  const toggleMute = () => {
    const next = !isAudioMuted;
    setIsAudioMuted(next);
    sfx.muted = next;
    if (!next) sfx.playClick();
  };

  // Advance storyline steps automatically
  useEffect(() => {
    if (driveUnlocked) {
      setCurrentStep(5);
    } else if (mapNodeUnlocked) {
      setCurrentStep(4);
    } else if (mailLoggedIn) {
      setCurrentStep(3);
    } else if (discoveredClues.some(c => c.id === "clue_thorne_email" || c.id === "clue_daughter_name")) {
      setCurrentStep(2);
    } else {
      setCurrentStep(1);
    }
  }, [discoveredClues, mailLoggedIn, mapNodeUnlocked, driveUnlocked]);

  // Persist save
  useEffect(() => {
    const payload = {
      seed: mystery.seed,
      difficultyLevel,
      currentStep,
      discoveredClues,
      mailLoggedIn,
      mapNodeUnlocked,
      driveUnlocked,
      bufferDescrambled,
      openedFiles,
      userNotes,
      countdown,
      isCaseSolved
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  }, [mystery, difficultyLevel, currentStep, discoveredClues, mailLoggedIn, mapNodeUnlocked, driveUnlocked, bufferDescrambled, openedFiles, userNotes, countdown, isCaseSolved]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (msg) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 4500);
  };

  const addClue = (clue, options = {}) => {
    if (!clue || !clue.id) return;
    const { notifyDuplicate = false } = options;
    const alreadyExists = discoveredClues.some(c => c.id === clue.id);
    if (alreadyExists) {
      if (notifyDuplicate) {
        sfx.playClick();
        showToast(`ALREADY IN LOCKER: ${clue.label}`);
      }
      return;
    }
    sfx.playClueFound();
    showToast(`⚡ CLUE LOGGED: ${clue.label}`);
    setDiscoveredClues(prev => (prev.some(c => c.id === clue.id) ? prev : [...prev, clue]));
  };

  // Nav Handlers
  const navigateTo = (url) => {
    sfx.playClick();
    let target = url;
    if (!target.startsWith('http://') && !target.startsWith('https://')) {
      target = `https://${target}`;
    }

    let domain = 'search.net';
    if (target.includes('news.net')) domain = 'news.net';
    else if (target.includes('forum.net')) domain = 'forum.net';
    else if (target.includes('mail.net')) domain = 'mail.net';
    else if (target.includes('maps.net')) domain = 'maps.net';
    else if (target.includes('drive.net')) domain = 'drive.net';
    else domain = 'search.net';

    setActiveTab(domain);
    setCurrentUrl(target);

    const newHist = history.slice(0, historyIndex + 1);
    newHist.push(target);
    setHistory(newHist);
    setHistoryIndex(newHist.length - 1);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      sfx.playClick();
      const newIdx = historyIndex - 1;
      setHistoryIndex(newIdx);
      const url = history[newIdx];
      setCurrentUrl(url);
      updateTabFromUrl(url);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      sfx.playClick();
      const newIdx = historyIndex + 1;
      setHistoryIndex(newIdx);
      const url = history[newIdx];
      setCurrentUrl(url);
      updateTabFromUrl(url);
    }
  };

  const updateTabFromUrl = (url) => {
    if (url.includes('news.net')) setActiveTab('news.net');
    else if (url.includes('forum.net')) setActiveTab('forum.net');
    else if (url.includes('mail.net')) setActiveTab('mail.net');
    else if (url.includes('maps.net')) setActiveTab('maps.net');
    else if (url.includes('drive.net')) setActiveTab('drive.net');
    else setActiveTab('search.net');
  };

  // Reset entire game
  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    regenerateNewMystery();
  };

  // Fast-Forward for Judges
  const autoSolveUpTo = (step) => {
    sfx.playAccessGranted();
    if (step >= 1) {
      addClue(mystery.newsArticles[0].cluesEarned[0]);
      addClue(mystery.newsArticles[1].cluesEarned[0]);
    }
    if (step >= 2) {
      addClue(mystery.newsArticles[2].cluesEarned[0]);
      addClue(mystery.forumThreads[0].cluesEarned[0]);
    }
    if (step >= 3) {
      setMailLoggedIn(true);
      mystery.webmail.cluesEarnedOnLogin.forEach(c => addClue(c));
    }
    if (step >= 4) {
      setMapNodeUnlocked(true);
      addClue(mystery.mapData.clueEarnedOnDiscover);
    }
    if (step >= 5) {
      setDriveUnlocked(true);
    }
    showToast(`DEBUG: Fast-forwarded up to Step ${step}!`);
  };

  return (
    <GameContext.Provider
      value={{
        mystery,
        difficulty: mystery.difficulty,
        difficultyLevel,
        changeDifficulty,
        regenerateNewMystery,
        activeTab,
        setActiveTab,
        currentUrl,
        setCurrentUrl,
        navigateTo,
        goBack,
        goForward,
        canGoBack: historyIndex > 0,
        canGoForward: historyIndex < history.length - 1,
        countdown,
        currentStep,
        setCurrentStep,
        discoveredClues,
        addClue,
        mailLoggedIn,
        setMailLoggedIn,
        mapNodeUnlocked,
        setMapNodeUnlocked,
        driveUnlocked,
        setDriveUnlocked,
        bufferDescrambled,
        setBufferDescrambled,
        openedFiles,
        setOpenedFiles,
        isEvidenceDrawerOpen,
        setIsEvidenceDrawerOpen,
        isHintModalOpen,
        setIsHintModalOpen,
        isSettingsModalOpen,
        setIsSettingsModalOpen,
        isVictoryModalOpen,
        setIsVictoryModalOpen,
        isCaseSolved,
        setIsCaseSolved,
        is3DMode,
        setIs3DMode,
        isCrtEnabled,
        setIsCrtEnabled,
        isIntroModalOpen,
        setIsIntroModalOpen,
        isAudioMuted,
        toggleMute,
        userNotes,
        setUserNotes,
        toastMessage,
        showToast,
        resetGame,
        autoSolveUpTo
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
