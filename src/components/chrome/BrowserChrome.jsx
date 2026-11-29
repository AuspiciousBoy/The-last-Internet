import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, ArrowRight, RotateCw, Shield, Wifi, Clock, 
  Search, Newspaper, MessageSquare, Mail, Map, HardDrive, 
  HelpCircle, RefreshCw, Briefcase, Volume2, VolumeX, 
  Box, Target, Settings, Sliders, Terminal, Copy, Check, CornerDownLeft 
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
    is3DMode,
    setIs3DMode,
    isAudioMuted,
    toggleMute,
    resetGame,
    discoveredClues,
    isCaseSolved,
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
      showToast(`COPIED URI: ${currentUrl}`);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      showToast('Select the URI text and press Ctrl+C to copy.');
    }
  };

  const tabs = [
    { id: 'search.net', code: '01', name: 'SEARCH.NET', icon: Search, url: 'https://search.net', status: isCaseSolved ? 'REVIVED' : 'DEGRADED', badgeColor: isCaseSolved ? 'text-emerald-400' : 'text-amber-400' },
    { id: 'news.net', code: '02', name: 'NEWS.NET', icon: Newspaper, url: 'https://news.net/blackout-report', status: isCaseSolved ? 'REVIVED' : 'FRAGMENTED', badgeColor: isCaseSolved ? 'text-emerald-400' : 'text-amber-400' },
    { id: 'forum.net', code: '03', name: 'FORUM.NET', icon: MessageSquare, url: 'https://forum.net/thread/404', status: isCaseSolved ? 'REVIVED' : '1 USER', badgeColor: 'text-emerald-400' },
    { id: 'mail.net', code: '04', name: 'MAIL.NET', icon: Mail, url: 'https://mail.net', status: isCaseSolved ? 'REVIVED' : 'ENCRYPTED', badgeColor: isCaseSolved ? 'text-emerald-400' : 'text-cyan-400' },
    { id: 'maps.net', code: '05', name: 'MAPS.NET', icon: Map, url: 'https://maps.net', status: isCaseSolved ? 'REVIVED' : 'PARTIAL', badgeColor: isCaseSolved ? 'text-emerald-400' : 'text-amber-400' },
    { id: 'drive.net', code: '06', name: 'DRIVE.NET', icon: HardDrive, url: 'https://drive.net', status: isCaseSolved ? 'REVIVED' : 'LOCKED', badgeColor: isCaseSolved ? 'text-emerald-400' : 'text-red-400' },
  ];

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentObjective = mystery.storylineSteps[currentStep - 1];

  return (
    <header className="bg-[#040812] border-b-2 border-cyan-500/30 select-text shrink-0 z-20 font-mono">
      {/* Topmost Tactical HUD Bar (Zero macOS dots) */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#03050b] border-b border-cyber-border/70 text-xs">
        {/* Left: System Identifier + Live Segmented Objective */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-2 py-0.5 bg-cyan-950/50 border border-cyber-cyan/40">
            <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="text-[11px] font-bold tracking-widest text-cyber-cyan hidden sm:inline">
              LAST_NET://OS_4.19
            </span>
          </div>

          {/* Segmented Objective Progress */}
          <button
            onClick={() => { sfx.playClick(); setIsEvidenceDrawerOpen(true); }}
            className="flex items-center space-x-2 px-2.5 py-0.5 bg-[#081020] border border-cyan-500/40 hover:border-cyber-cyan text-[10px] transition"
            title="Inspect Active Mission Objective"
          >
            <Target className="w-3 h-3 text-cyber-cyan animate-pulse" />
            <div className="hidden md:flex items-center space-x-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`w-2 h-2.5 border ${
                    n < currentStep
                      ? 'bg-emerald-400 border-emerald-400'
                      : n === currentStep
                      ? 'bg-cyber-cyan border-cyber-cyan animate-pulse'
                      : 'bg-transparent border-slate-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-cyber-cyan font-bold">OBJ {currentStep}/5:</span>
            <span className="text-white max-w-[140px] sm:max-w-[220px] truncate uppercase">
              {currentObjective?.name}
            </span>
          </button>
        </div>

        {/* Right: Difficulty, Controls, Signal Status, Digital Red Countdown */}
        <div className="flex items-center space-x-1.5 md:space-x-2">
          {/* Difficulty Selector Trigger */}
          <button
            onClick={() => { sfx.playClick(); setIsSettingsModalOpen(true); }}
            className={`px-2 py-0.5 border text-[10px] font-bold flex items-center space-x-1 transition ${
              difficulty?.id === 'hard'
                ? 'bg-red-950/70 border-red-500/70 text-red-300 hover:bg-red-900/70'
                : difficulty?.id === 'easy'
                ? 'bg-emerald-950/70 border-emerald-500/70 text-emerald-300 hover:bg-emerald-900/70'
                : 'bg-cyan-950/70 border-cyber-cyan/70 text-cyan-300 hover:bg-cyan-900/70'
            }`}
            title="Change Difficulty Mode"
          >
            <Sliders className="w-3 h-3" />
            <span>{difficulty?.id?.toUpperCase()}</span>
          </button>

          <button
            onClick={() => { sfx.playClick(); setIsSettingsModalOpen(true); }}
            className="p-1 bg-[#0a1120] hover:bg-[#132038] border border-cyber-border text-slate-300 transition"
            title="Terminal Settings"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={toggleMute}
            className={`p-1 border transition ${
              isAudioMuted
                ? 'bg-red-950/50 border-red-500/50 text-red-400'
                : 'bg-[#0a1120] border-cyber-border text-cyber-cyan hover:bg-[#132038]'
            }`}
            title={isAudioMuted ? "Unmute SFX" : "Mute SFX"}
          >
            {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => { sfx.playClick(); setIs3DMode(!is3DMode); }}
            className={`px-2 py-0.5 border text-[10px] flex items-center space-x-1 transition ${
              is3DMode 
                ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan font-bold' 
                : 'bg-[#0a1120] border-cyber-border text-slate-400'
            }`}
            title="Toggle 3D WebGL Grid"
          >
            <Box className="w-3 h-3" />
            <span className="hidden sm:inline">3D_GRID</span>
          </button>

          {/* Signal Status */}
          <div className={`hidden lg:flex items-center space-x-1.5 px-2 py-0.5 bg-[#0a1120] border text-[10px] ${
            isCaseSolved ? 'border-emerald-500/50 text-emerald-400' : 'border-amber-500/40 text-amber-400'
          }`}>
            <Wifi className="w-3 h-3 animate-pulse" />
            <span className="font-bold">{isCaseSolved ? 'REVIVED' : 'FRAGMENTED'}</span>
          </div>

          {/* T-Minus Countdown Clock */}
          <div className="flex items-center space-x-1.5 px-2.5 py-0.5 bg-red-950/90 border border-red-500 text-red-200 text-[11px] font-bold glow-red">
            <Clock className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>T-{formatTimer(countdown)}</span>
          </div>
        </div>
      </div>

      {/* Tactical Channel Switcher Bar (Angular Hardware Tabs) */}
      <div className="flex items-center justify-between px-2 pt-1.5 bg-[#040812] overflow-x-auto no-scrollbar">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigateTo(tab.url)}
                className={`group flex items-center space-x-1.5 px-3 py-1.5 text-[11px] transition-all border-t-2 border-l border-r ${
                  isActive
                    ? 'bg-[#0a1324] text-cyber-cyan border-t-cyber-cyan border-l-cyan-500/40 border-r-cyan-500/40 font-bold'
                    : 'bg-[#050914] text-slate-400 border-t-transparent border-l-cyber-border/50 border-r-cyber-border/50 hover:bg-[#091122] hover:text-slate-200'
                }`}
              >
                <span className={`text-[9px] ${isActive ? 'text-cyber-cyan' : 'text-slate-600'}`}>[{tab.code}]</span>
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyber-cyan' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span className="tracking-wider">{tab.name}</span>
                <span className={`text-[8px] px-1 py-0.2 bg-black/60 border border-current/30 ${tab.badgeColor} hidden xl:inline`}>
                  {tab.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Action Switches */}
        <div className="flex items-center space-x-1.5 pb-1 pr-1 shrink-0">
          <button
            onClick={() => { sfx.playClick(); setIsEvidenceDrawerOpen(!isEvidenceDrawerOpen); }}
            className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#0b182e] hover:bg-cyber-cyan/20 border border-cyber-cyan/60 text-cyber-cyan text-[11px] font-bold transition"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span className="hidden md:inline">LOCKER</span>
            <span className="px-1.5 bg-cyber-cyan text-black text-[10px] font-extrabold">
              {discoveredClues.length}
            </span>
          </button>

          <button
            onClick={() => { sfx.playClick(); setIsHintModalOpen(true); }}
            className="p-1 bg-[#0b1324] hover:bg-amber-950 border border-amber-500/50 text-amber-400 transition"
            title="Case Walkthrough / Debug"
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={resetGame}
            className="p-1 bg-[#0b1324] hover:bg-red-950 border border-red-500/50 text-red-400 transition"
            title="Re-seed Mystery"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Command-Line URI Bar */}
      <div className="flex items-center space-x-2 px-2.5 py-1.5 bg-[#081020] border-t border-cyan-500/25">
        <div className="flex items-center space-x-1">
          <button
            onClick={goBack}
            disabled={!canGoBack}
            className={`px-1.5 py-1 border text-[10px] ${canGoBack ? 'border-cyber-border hover:border-cyber-cyan text-white bg-[#040812]' : 'border-cyber-border/30 text-slate-600 cursor-not-allowed'}`}
            title="Back"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={goForward}
            disabled={!canGoForward}
            className={`px-1.5 py-1 border text-[10px] ${canGoForward ? 'border-cyber-border hover:border-cyber-cyan text-white bg-[#040812]' : 'border-cyber-border/30 text-slate-600 cursor-not-allowed'}`}
            title="Forward"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { sfx.playGlitch(); navigateTo(currentUrl); }}
            className="px-1.5 py-1 border border-cyber-border hover:border-cyber-cyan text-white bg-[#040812] text-[10px]"
            title="Resync Node"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <form
          onSubmit={handleUrlSubmit}
          className="flex-1 flex items-center bg-[#03060c] border border-cyan-500/30 focus-within:border-cyber-cyan px-3 py-1 text-xs"
        >
          <Shield className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0" />
          <span className="text-cyber-cyan mr-2 font-bold">URI&gt;&gt;</span>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            aria-label="Browser address bar"
            className="flex-1 min-w-0 bg-transparent text-white font-medium focus:outline-none font-mono text-xs"
          />
          <button
            type="submit"
            className="ml-2 px-2 py-0.5 bg-cyber-cyan/15 hover:bg-cyber-cyan text-cyber-cyan hover:text-black border border-cyber-cyan/40 text-[10px] font-bold transition flex items-center space-x-1 shrink-0"
            title="Navigate to URI"
          >
            <span>GO</span>
            <CornerDownLeft className="w-2.5 h-2.5" />
          </button>
          <button
            type="button"
            onClick={handleCopyUrl}
            className="ml-1.5 px-2 py-0.5 bg-[#081020] hover:bg-slate-800 border border-cyber-border text-slate-300 hover:text-white text-[10px] transition flex items-center space-x-1 shrink-0"
            title="Copy current URI"
          >
            {copiedUrl ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span className="hidden sm:inline">{copiedUrl ? 'COPIED' : 'COPY'}</span>
          </button>
          <span className="ml-2 text-[10px] text-amber-400/80 shrink-0 hidden md:inline">
            [MESH_TUNNEL_ACTIVE]
          </span>
        </form>
      </div>
    </header>
  );
}
