import React, { useEffect } from 'react';
import { Award, RefreshCw, Terminal } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import RevivedServicesDiagram from '../visuals/RevivedServicesDiagram';

export default function VictoryModal() {
  const {
    mystery,
    isVictoryModalOpen,
    setIsVictoryModalOpen,
    setIsEvidenceDrawerOpen,
    resetGame
  } = useGame();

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
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 font-mono select-text overflow-y-auto">
      <div className="max-w-3xl w-full bg-[#050914] border-2 border-emerald-500 p-6 md:p-7 shadow-[0_0_60px_rgba(16,185,129,0.25)] relative text-slate-200 text-center my-auto">
        <div className="w-12 h-12 bg-emerald-950 border border-emerald-400 flex items-center justify-center mx-auto mb-3 text-emerald-400">
          <Award className="w-7 h-7 animate-bounce" />
        </div>

        <span className="px-3 py-1 bg-emerald-950/80 border border-emerald-400 text-emerald-300 text-[10px] font-bold tracking-widest uppercase">
          CASE CLOSED // ALL SERVICES REVIVED
        </span>

        <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-2.5 mb-2 tracking-wide glow-emerald">
          THE TRUTH IS PRESERVED
        </h1>

        <p className="text-xs text-slate-300 max-w-xl mx-auto mb-4 leading-relaxed font-sans">
          You assembled the scattered fragments before shutdown. The global Internet was intentionally severed by{' '}
          <span className="text-emerald-400 font-bold">OMEGA Directive Zero</span> to contain a polymorphic AI worm.
          Emergency mesh relays have now restored all 6 core services.
        </p>

        {/* Blockly-style Curved Revived Services Path Diagram */}
        <div className="mb-4 text-left">
          <RevivedServicesDiagram
            onNavigate={() => setIsVictoryModalOpen(false)}
          />
        </div>

        <div className="bg-[#03060c] border border-cyber-border p-3 text-left text-xs mb-5">
          <div className="flex items-center text-cyber-cyan font-bold text-[10px] border-b border-cyber-border/60 pb-1.5 mb-2">
            <Terminal className="w-3.5 h-3.5 mr-1.5" /> OFFICIAL ARCHIVE CLASSIFICATION
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-slate-400 text-[11px]">
            <div>WITNESS: <span className="text-white">{mystery.engineer.name}</span></div>
            <div>VAULT: <span className="text-white">{mystery.vault.name}</span></div>
            <div>THREAT: <span className="text-white">Polymorphic Autonomous Worm</span></div>
            <div>NETWORK: <span className="text-emerald-400 font-bold">ALL 6 SERVICES REVIVED</span></div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => {
              sfx.playClick();
              setIsVictoryModalOpen(false);
              setIsEvidenceDrawerOpen(true);
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition"
          >
            REVIEW REVIVED NETWORK & LOCKER
          </button>
          
          <button
            onClick={resetGame}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#0a1324] hover:bg-[#14233f] border border-cyber-border text-white font-bold text-xs transition flex items-center justify-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>PLAY NEW SEED</span>
          </button>
        </div>
      </div>
    </div>
  );
}
