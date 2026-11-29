import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, ArrowRight, RotateCw, Shield, Wifi, Clock, 
  Search, Newspaper, MessageSquare, Mail, Map, HardDrive, 
  HelpCircle, RefreshCw, Briefcase, Volume2, VolumeX, 
  Box, Target, Settings, Sliders, Terminal, Copy, Check, CornerDownLeft, BookOpen
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';

export default function BrowserChrome() {
  const { 
    mystery,
    difficulty,
    activeTab, 
    currentUrl, 
    navigateTo, 
    goBack, 
    goForward, 
    canGoBack, 
    canGoForward, 
    countdown,
    currentStep,
    isEvidenceDrawerOpen,
    setIsEvidenceDrawerOpen,
    setIsHintModalOpen,
    setIsSettingsModalOpen,
    setIsIntroModalOpen,
    is3DMode,
    setIs3DMode,
    isAudioMuted,
    toggleMute,
    resetGame,
    discoveredClues,
    isCaseSolved,
    mailLoggedIn,
    mapNodeUnlocked,
    driveUnlocked,
    showToast
  } = useGame();

  const [urlInput, setUrlInput] = useState(currentUrl);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setUrlInput(currentUrl);
  }, [currentUrl]);

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    navigateTo(trimmed);
  };

  const handleCopyUrl = async () => {
    sfx.playClick();
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      showToast(`Copied link: ${currentUrl}`);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      showToast('Select the URL text and press Ctrl+C to copy.');
    }
  };

  // Map current mission step to suggested service for subtle onboarding guidance
  const suggestedTabForStep = {
    1: 'news.net',
    2: 'forum.net',
    3: 'mail.net',
    4: 'maps.net',
    5: 'drive.net',
  }[currentStep];

  const tabs = [
    { id: 'search.net', name: 'Search', domain: 'search.net', icon: Search, url: 'https://search.net', status: isCaseSolved ? 'Online' : 'Cached', dotColor: isCaseSolved ? 'bg-emerald-400' : 'bg-cyan-400' },
    { id: 'news.net', name: 'News', domain: 'news.net', icon: Newspaper, url: 'https://news.net/blackout-report', status: isCaseSolved ? 'Online' : 'Archive', dotColor: isCaseSolved ? 'bg-emerald-400' : 'bg-amber-400' },
    { id: 'forum.net', name: 'Forum', domain: 'forum.net', icon: MessageSquare, url: 'https://forum.net/thread/404', status: isCaseSolved ? 'Online' : '1 Live', dotColor: 'bg-emerald-400' },
    { id: 'mail.net', name: 'Mail', domain: 'mail.net', icon: Mail, url: 'https://mail.net', status: isCaseSolved || mailLoggedIn ? 'Unlocked' : 'Locked', dotColor: isCaseSolved || mailLoggedIn ? 'bg-emerald-400' : 'bg-cyan-400' },
    { id: 'maps.net', name: 'Maps', domain: 'maps.net', icon: Map, url: 'https://maps.net', status: isCaseSolved || mapNodeUnlocked ? 'Active' : 'Partial', dotColor: isCaseSolved || mapNodeUnlocked ? 'bg-emerald-400' : 'bg-amber-400' },
    { id: 'drive.net', name: 'Drive', domain: 'drive.net', icon: HardDrive, url: 'https://drive.net', status: isCaseSolved || driveUnlocked ? 'Unlocked' : 'Locked', dotColor: isCaseSolved || driveUnlocked ? 'bg-emerald-400' : 'bg-red-400' },
  ];

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentObjective = mystery.storylineSteps[currentStep - 1];

  return (
    <header className="bg-[#070c18]/95 border-b border-slate-800/90 select-text shrink-0 z-20">
      {/* Top Gaming HUD Bar */}
      <div className="flex items-center justify-between px-2.5 sm:px-4 py-1.5 sm:py-2 bg-[#04070f] border-b border-slate-800/80 gap-1.5 sm:gap-2">
        {/* Left: Brand + Mission Progress Pill */}
        <div className="flex items-center space-x-1.5 sm:space-x-2.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => navigateTo('https://search.net')}
            className="flex items-center space-x-2 px-2 sm:px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400/60 transition shrink-0"
            title="Return to Search Home"
          >
            <Terminal className="w-4 h-4 text-cyber-cyan" />
            <span className="text-xs font-bold tracking-wider text-white hidden sm:inline">
              THE LAST <span className="text-cyber-cyan">INTERNET</span>
            </span>
          </button>

          {/* Interactive Mission Progress Pill */}
          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsEvidenceDrawerOpen(true); }}
            className="flex items-center space-x-1.5 sm:space-x-2.5 px-2 sm:px-3 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 hover:border-cyber-cyan/60 transition min-w-0 group"
            title="View Mission Objectives & Clues"
          >
            <Target className="w-3.5 h-3.5 text-cyber-cyan shrink-0 group-hover:scale-110 transition-transform" />
            <div className="hidden md:flex items-center space-x-1 shrink-0">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 w-3.5 rounded-full transition-all ${
                    n < currentStep || isCaseSolved
                      ? 'bg-emerald-400'
                      : n === currentStep
                      ? 'bg-cyber-cyan shadow-[0_0_8px_#06b6d4]'
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-cyber-cyan shrink-0">
              <span className="sm:hidden">P{currentStep}/5</span>
              <span className="hidden sm:inline">Phase {currentStep}/5</span>
            </span>
            <span className="hidden sm:inline text-xs text-slate-200 truncate max-w-[140px] md:max-w-[220px] font-medium">
              {currentObjective?.name}
            </span>
          </button>
        </div>

        {/* Right: Difficulty, Quick Controls & Countdown Timer */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsSettingsModalOpen(true); }}
            className={`px-2 sm:px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center space-x-1 transition ${
              difficulty?.id === 'hard'
                ? 'bg-red-500/15 border-red-500/50 text-red-300 hover:bg-red-500/25'
                : difficulty?.id === 'easy'
                ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/25'
                : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25'
            }`}
            title="Change Difficulty"
          >
            <Sliders className="w-3 h-3 hidden sm:inline" />
            <span className="capitalize">{difficulty?.id}</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsIntroModalOpen(true); }}
            className="hidden sm:flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white text-[11px] font-medium transition"
            title="How to Play / Mission Briefing"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="hidden lg:inline">Guide</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIs3DMode(!is3DMode); }}
            className={`hidden sm:flex p-1.5 rounded-lg border text-xs transition ${
              is3DMode 
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyber-cyan' 
                : 'bg-slate-900 border-slate-700/80 text-slate-400 hover:text-white'
            }`}
            title="Toggle 3D Background"
          >
            <Box className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className={`p-1.5 rounded-lg border transition ${
              isAudioMuted
                ? 'bg-red-500/15 border-red-500/40 text-red-400'
                : 'bg-slate-900 border-slate-700/80 text-slate-300 hover:text-white'
            }`}
            title={isAudioMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
          >
            {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsSettingsModalOpen(true); }}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition"
            title="Settings"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>

          {/* Shutdown Countdown */}
          <div className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1 rounded-lg border font-mono text-[11px] sm:text-xs font-bold ${
            isCaseSolved
              ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
              : 'bg-red-500/15 border-red-500/50 text-red-200'
          }`}>
            <Clock className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isCaseSolved ? 'text-emerald-400' : 'text-red-400 animate-pulse'}`} />
            <span>{isCaseSolved ? 'SAFE' : formatTimer(countdown)}</span>
          </div>
        </div>
      </div>

      {/* Service Tabs & Quick Actions */}
      <div className="flex items-center justify-between px-2 sm:px-3 pt-1.5 sm:pt-2 bg-[#060b16] gap-2 min-w-0">
        <div className="flex-1 min-w-0 flex items-center space-x-1 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isSuggested = !isCaseSolved && suggestedTabForStep === tab.id && !isActive;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => navigateTo(tab.url)}
                className={`group relative flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-t-lg text-xs font-medium transition-all shrink-0 border-t border-l border-r ${
                  isActive
                    ? 'bg-[#0c1527] text-white border-t-cyber-cyan border-l-slate-700/80 border-r-slate-700/80 shadow-[0_-4px_12px_rgba(6,182,212,0.12)]'
                    : isSuggested
                    ? 'bg-cyan-950/30 text-cyan-200 border-t-cyan-500/40 border-l-slate-800/60 border-r-slate-800/60 hover:bg-[#0b1324]'
                    : 'bg-transparent text-slate-400 border-transparent hover:bg-slate-900/70 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyber-cyan' : isSuggested ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span>{tab.name}</span>
                <span className={`w-1.5 h-1.5 rounded-full ${tab.dotColor} ${isSuggested ? 'animate-ping' : ''}`} title={tab.status} />
              </button>
            );
          })}
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 pb-1.5 shrink-0">
          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsEvidenceDrawerOpen(!isEvidenceDrawerOpen); }}
            className="flex items-center space-x-1.5 sm:space-x-2 px-2 sm:px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-200 text-xs font-semibold transition"
          >
            <Briefcase className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="hidden md:inline">Evidence</span>
            <span className="px-1.5 py-0.5 rounded-md bg-cyber-cyan text-slate-950 text-[10px] font-bold font-mono">
              {discoveredClues.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsHintModalOpen(true); }}
            className="flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-medium transition"
            title="Hints & Walkthrough"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Hints</span>
          </button>

          <button
            type="button"
            onClick={resetGame}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-red-950/60 border border-slate-700/80 hover:border-red-500/50 text-slate-400 hover:text-red-300 transition"
            title="New Mystery Seed"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Modern Browser Address Bar */}
      <div className="flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-[#0c1527] border-t border-slate-800/80 min-w-0">
        <div className="flex items-center space-x-1 shrink-0">
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            className={`p-1 sm:p-1.5 rounded-lg border transition ${canGoBack ? 'border-slate-700 hover:border-cyber-cyan text-slate-200 bg-slate-900/80' : 'border-slate-800/60 text-slate-600 cursor-not-allowed'}`}
            title="Back"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={!canGoForward}
            className={`p-1 sm:p-1.5 rounded-lg border transition ${canGoForward ? 'border-slate-700 hover:border-cyber-cyan text-slate-200 bg-slate-900/80' : 'border-slate-800/60 text-slate-600 cursor-not-allowed'}`}
            title="Forward"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => { sfx.playGlitch(); navigateTo(currentUrl); }}
            className="p-1 sm:p-1.5 rounded-lg border border-slate-700 hover:border-cyber-cyan text-slate-200 bg-slate-900/80 transition"
            title="Reload Page"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <form
          onSubmit={handleUrlSubmit}
          className="flex-1 min-w-0 flex items-center bg-[#060b16] border border-slate-700/80 focus-within:border-cyber-cyan rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs transition"
        >
          <Shield className="w-3.5 h-3.5 text-emerald-400 mr-1.5 sm:mr-2 shrink-0" />
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            aria-label="Browser address bar"
            className="flex-1 min-w-0 bg-transparent text-slate-100 font-mono text-xs focus:outline-none"
          />
          <button
            type="submit"
            className="ml-1.5 sm:ml-2 px-2 sm:px-2.5 py-0.5 rounded-md bg-cyber-cyan/15 hover:bg-cyber-cyan text-cyber-cyan hover:text-slate-950 font-semibold text-[11px] transition flex items-center space-x-1 shrink-0"
            title="Navigate"
          >
            <span className="hidden sm:inline">Go</span>
            <CornerDownLeft className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={handleCopyUrl}
            className="ml-1 sm:ml-1.5 px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] transition flex items-center space-x-1 shrink-0"
            title="Copy URL"
          >
            {copiedUrl ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span className="hidden sm:inline">{copiedUrl ? 'Copied' : 'Copy'}</span>
          </button>
        </form>

        <div className={`hidden lg:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border text-[11px] font-medium shrink-0 ${
          isCaseSolved ? 'border-emerald-500/40 text-emerald-400' : 'border-amber-500/30 text-amber-300'
        }`}>
          <Wifi className="w-3.5 h-3.5" />
          <span>{isCaseSolved ? 'Mesh Online' : '6% Signal'}</span>
        </div>
      </div>
    </header>
  );
}
