import React, { useEffect, useState } from 'react';
import { Award, RefreshCw, Terminal, Box, GitBranch } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import RevivedServicesDiagram from '../visuals/RevivedServicesDiagram';
import NetworkMesh3D from '../visuals/NetworkMesh3D';

export default function VictoryModal() {
  const {
    mystery,
    navigateTo,
    isVictoryModalOpen,
    setIsVictoryModalOpen,
    setIsEvidenceDrawerOpen,
    resetGame
  } = useGame();

  const [visualView, setVisualView] = useState('3d');

  useEffect(() => {
    if (isVictoryModalOpen) {
      sfx.playVictory();
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06B6D4', '#10B981', '#F59E0B', '#3B82F6']
        });
      } catch (e) {}
    }
  }, [isVictoryModalOpen]);

  if (!isVictoryModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4 select-text overflow-y-auto">
      <div className="max-w-3xl w-full max-h-[92dvh] overflow-y-auto bg-[#070e1d]/95 border border-emerald-500/60 rounded-2xl p-4 sm:p-6 md:p-7 shadow-[0_0_70px_rgba(16,185,129,0.28)] relative text-slate-200 text-center my-auto">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/60 flex items-center justify-center mx-auto mb-3 text-emerald-400">
          <Award className="w-7 h-7 animate-bounce" />
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 text-[11px] font-bold tracking-wider uppercase">
          Case Closed • All Services Revived
        </span>

        <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-3 mb-2 tracking-tight glow-emerald">
          The Truth Is Preserved
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-4 leading-relaxed">
          You assembled the scattered fragments before shutdown. The global Internet was intentionally severed by{' '}
          <span className="text-emerald-400 font-bold">OMEGA Directive Zero</span> to contain a polymorphic AI worm.
          Emergency mesh relays have now restored all 6 core services.
        </p>

        {/* Visual Switcher: 3D Restored Mesh vs Path Diagram */}
        <div className="flex justify-center mb-3">
          <div className="inline-flex p-1 rounded-xl bg-[#040812] border border-slate-800">
            <button
              type="button"
              onClick={() => { sfx.playClick(); setVisualView('3d'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
                visualView === '3d' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Restored Mesh</span>
            </button>
            <button
              type="button"
              onClick={() => { sfx.playClick(); setVisualView('diagram'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
                visualView === 'diagram' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Network Flow</span>
            </button>
          </div>
        </div>

        <div className="mb-4 text-left">
          {visualView === '3d' ? (
            <NetworkMesh3D
              currentStep={5}
              mailLoggedIn={true}
              mapNodeUnlocked={true}
              driveUnlocked={true}
              isCaseSolved={true}
              onNavigate={(url) => {
                navigateTo(url);
                setIsVictoryModalOpen(false);
              }}
              heightClass="h-56"
            />
          ) : (
            <RevivedServicesDiagram
              onNavigate={() => setIsVictoryModalOpen(false)}
            />
          )}
        </div>

        <div className="bg-[#040812] border border-slate-800 rounded-xl p-3.5 text-left text-xs mb-5">
          <div className="flex items-center text-cyber-cyan font-bold text-[11px] border-b border-slate-800 pb-1.5 mb-2">
            <Terminal className="w-3.5 h-3.5 mr-1.5" /> Official Archive Classification
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-400 text-xs">
            <div>Witness: <span className="text-white font-semibold">{mystery.engineer.name}</span></div>
            <div>Vault: <span className="text-white font-semibold">{mystery.vault.name}</span></div>
            <div>Threat: <span className="text-white font-semibold">Polymorphic Autonomous Worm</span></div>
            <div>Network: <span className="text-emerald-400 font-bold">All 6 Services Revived</span></div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              sfx.playClick();
              setIsVictoryModalOpen(false);
              setIsEvidenceDrawerOpen(true);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-cyber-cyan hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
          >
            Review Revived Network & Locker
          </button>
          
          <button
            type="button"
            onClick={resetGame}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs transition flex items-center justify-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Play New Seed</span>
          </button>
        </div>
      </div>
    </div>
  );
}
