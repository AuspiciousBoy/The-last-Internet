import React from 'react';
import { useGame } from '../context/GameContext';
import SearchSite from './sites/SearchSite';
import NewsSite from './sites/NewsSite';
import ForumSite from './sites/ForumSite';
import MailSite from './sites/MailSite';
import MapsSite from './sites/MapsSite';
import DriveSite from './sites/DriveSite';
import BrowserChrome from './chrome/BrowserChrome';
import EvidenceDrawer from './hud/EvidenceDrawer';
import HintModal from './hud/HintModal';
import VictoryModal from './hud/VictoryModal';
import SettingsModal from './hud/SettingsModal';
import GameIntroModal from './hud/GameIntroModal';
import CyberBackground3D from './visuals/CyberBackground3D';

export default function BrowserShell() {
  const { 
    activeTab, 
    toastMessage,
    is3DMode,
    isCrtEnabled,
    isSettingsModalOpen,
    setIsSettingsModalOpen,
    isIntroModalOpen,
    setIsIntroModalOpen,
    setIsEvidenceDrawerOpen,
    mystery,
    currentStep,
    discoveredClues,
    isCaseSolved
  } = useGame();

  const renderActiveSite = () => {
    switch (activeTab) {
      case 'search.net':
        return <SearchSite />;
      case 'news.net':
        return <NewsSite />;
      case 'forum.net':
        return <ForumSite />;
      case 'mail.net':
        return <MailSite />;
      case 'maps.net':
        return <MapsSite />;
      case 'drive.net':
        return <DriveSite />;
      default:
        return <SearchSite />;
    }
  };

  return (
    <div className="w-full h-[100dvh] max-w-full flex flex-col bg-[#03060c] text-[#E2E8F0] overflow-hidden relative select-text">
      {/* 3D WebGL Three.js Cyber Background */}
      {is3DMode && <CyberBackground3D currentStep={currentStep} isCaseSolved={isCaseSolved} />}

      {/* CRT Scanline & Vignette Overlays (Optional in Settings) */}
      {isCrtEnabled && (
        <>
          <div className="crt-overlay absolute inset-0 z-40 pointer-events-none" />
          <div className="crt-vignette absolute inset-0 z-40 pointer-events-none" />
        </>
      )}

      {/* Full-Bleed Modern Gaming OS Frame */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative z-10 border border-cyan-500/20 m-0 sm:m-2 sm:rounded-xl bg-[#060b16]/85 backdrop-blur-md shadow-[0_8px_40px_rgba(0,0,0,0.65)]">
        {/* Top Tactical Command Chrome */}
        <BrowserChrome />

        {/* Active Webpage Viewport */}
        <main className="flex-1 min-h-0 overflow-hidden relative bg-[#070d1a]/75">
          {renderActiveSite()}
        </main>

        {/* Bottom Status Bar */}
        <footer className="h-8 bg-[#050914]/95 border-t border-slate-800/80 px-2.5 sm:px-4 flex items-center justify-between text-[11px] sm:text-xs text-slate-400 shrink-0 z-20 gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <span className="flex items-center font-medium text-slate-200 truncate">
              <span className={`w-2 h-2 rounded-full mr-1.5 sm:mr-2 shrink-0 ${isCaseSolved ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-cyber-cyan animate-pulse shadow-[0_0_8px_#06b6d4]'}`} />
              <span className="sm:hidden">{isCaseSolved ? 'Restored' : 'Relay Active'}</span>
              <span className="hidden sm:inline">{isCaseSolved ? 'Mesh Network Restored' : 'Emergency Relay Active'}</span>
            </span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="hidden sm:inline font-mono text-[11px] text-slate-400">
              Seed: <span className="text-slate-200">{mystery.seed.toUpperCase()}</span>
            </span>
            <span className="hidden md:inline text-slate-700">•</span>
            <span className="hidden md:inline text-[11px]">
              Network Integrity: <span className={isCaseSolved ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>{isCaseSolved ? '100%' : '6%'}</span>
            </span>
          </div>
          <div className="flex items-center space-x-2.5 sm:space-x-4 text-[11px] shrink-0">
            <button
              type="button"
              onClick={() => setIsIntroModalOpen(true)}
              className="text-slate-400 hover:text-cyan-300 transition font-medium"
            >
              <span className="sm:hidden">Briefing</span>
              <span className="hidden sm:inline">Mission Briefing</span>
            </button>
            <span className="text-slate-700">•</span>
            <button
              type="button"
              onClick={() => setIsEvidenceDrawerOpen(true)}
              className="hover:text-white transition flex items-center space-x-1"
              title="Open Mission Objectives"
            >
              <span>Phase</span>
              <span className="text-cyber-cyan font-mono font-bold">{currentStep}/5</span>
            </button>
            <span className="text-slate-700">•</span>
            <button
              type="button"
              onClick={() => setIsEvidenceDrawerOpen(true)}
              className="hover:text-white transition flex items-center space-x-1"
              title="Open Evidence Locker"
            >
              <span>Clues</span>
              <span className="text-emerald-400 font-mono font-bold">{discoveredClues.length}</span>
            </button>
          </div>
        </footer>
      </div>

      {/* Side HUD Evidence Locker Drawer */}
      <EvidenceDrawer />

      {/* Modals & Dialogs */}
      <HintModal />
      <VictoryModal />
      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
      />
      <GameIntroModal
        isOpen={isIntroModalOpen}
        onClose={() => setIsIntroModalOpen(false)}
        onStartInvestigation={() => setIsIntroModalOpen(false)}
      />

      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] bg-[#0b1528]/95 backdrop-blur-md border border-cyber-cyan/60 text-cyan-100 px-4 sm:px-5 py-2.5 rounded-xl text-xs shadow-[0_8px_30px_rgba(6,182,212,0.3)] flex items-center space-x-2.5">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping shrink-0" />
          <span className="font-medium tracking-wide truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
