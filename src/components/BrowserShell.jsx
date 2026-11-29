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
import CyberBackground3D from './visuals/CyberBackground3D';

export default function BrowserShell() {
  const { 
    activeTab, 
    toastMessage,
    is3DMode,
    isSettingsModalOpen,
    setIsSettingsModalOpen,
    setIsEvidenceDrawerOpen,
    mystery,
    currentStep,
    discoveredClues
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
    <div className="w-screen h-screen flex flex-col bg-[#03060c] text-[#E2E8F0] overflow-hidden relative select-text">
      {/* 3D WebGL Three.js Cyber Background */}
      {is3DMode && <CyberBackground3D />}

      {/* CRT Scanline & Vignette Overlays */}
      <div className="crt-overlay absolute inset-0 z-40 pointer-events-none" />
      <div className="crt-vignette absolute inset-0 z-40 pointer-events-none" />

      {/* Full-Bleed Edge-to-Edge Tactical Cyber-Deck Frame */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10 border-2 border-cyan-500/25 m-0 sm:m-1.5 bg-[#040811]/85 shadow-[inset_0_0_40px_rgba(6,182,212,0.06)]">
        {/* Corner Reticle Accents */}
        <div className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyber-cyan z-30" />
        <div className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyber-cyan z-30" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyber-cyan z-30" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyber-cyan z-30" />

        {/* Top Tactical Command Chrome */}
        <BrowserChrome />

        {/* Active Webpage Viewport */}
        <main className="flex-1 overflow-hidden relative bg-[#050914]/80 tactical-grid">
          {renderActiveSite()}
        </main>

        {/* Bottom Tactical Telemetry Status Bar */}
        <footer className="h-7 bg-[#03060c] border-t border-cyan-500/25 px-3 flex items-center justify-between text-[10px] font-mono text-slate-400 shrink-0 z-20">
          <div className="flex items-center space-x-3">
            <span className="flex items-center text-cyber-cyan font-bold">
              <span className="w-1.5 h-1.5 bg-cyber-cyan mr-1.5 animate-pulse" />
              CYBER-DECK://ACTIVE
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline">SEED: <span className="text-slate-300">{mystery.seed.toUpperCase()}</span></span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline">PACKETS: <span className="text-amber-400">6% SURVIVING</span></span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setIsEvidenceDrawerOpen(true)}
              className="hover:text-white transition"
              title="Open Mission Objectives"
            >
              PHASE: <span className="text-cyber-cyan font-bold">0{currentStep}/05</span>
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => setIsEvidenceDrawerOpen(true)}
              className="hover:text-white transition"
              title="Open Evidence Locker"
            >
              CLUES: <span className="text-emerald-400 font-bold">{discoveredClues.length}</span>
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

      {/* Tactical Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-[#071120] border-2 border-cyber-cyan text-cyan-200 px-5 py-2 text-xs font-mono shadow-[0_0_25px_rgba(6,182,212,0.35)] flex items-center space-x-2.5 animate-pulse">
          <span className="w-2 h-2 bg-cyber-cyan" />
          <span className="font-bold tracking-wider uppercase">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
