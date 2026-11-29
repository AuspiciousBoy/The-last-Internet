import React from 'react';
import { Settings, X, Shield, Zap, Skull, RefreshCw, Volume2, Box } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';

export default function SettingsModal({ isOpen, onClose }) {
  const { 
    difficulty, 
    changeDifficulty, 
    regenerateNewMystery,
    is3DMode, 
    setIs3DMode, 
    isAudioMuted, 
    toggleMute 
  } = useGame();

  if (!isOpen) return null;

  const difficultyLevels = [
    {
      id: "easy",
      label: "EASY // RECON CADET",
      icon: Shield,
      timer: "60:00 TIMER",
      color: "border-emerald-500 text-emerald-300",
      activeBg: "bg-emerald-950/60",
      desc: "60-minute network survivability. Simplified deciphering, direct clue hints, and quick-fill assistant enabled."
    },
    {
      id: "medium",
      label: "MEDIUM // INVESTIGATOR",
      icon: Zap,
      timer: "47:12 TIMER",
      color: "border-cyber-cyan text-cyber-cyan",
      activeBg: "bg-cyan-950/60",
      desc: "Standard 47:12 shutdown clock. Binary buffer descrambler minigames and balanced cryptographic deduction."
    },
    {
      id: "hard",
      label: "HARD // BLACK-HAT SYSADMIN",
      icon: Skull,
      timer: "30:00 TIMER",
      color: "border-red-500 text-red-400",
      activeBg: "bg-red-950/60",
      desc: "30-minute blackout countdown. Scrambled packet noise, zero auto-fill shortcuts, strict manual cipher input."
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 font-mono select-text">
      <div className="max-w-xl w-full bg-[#050914] border-2 border-cyber-cyan/60 p-6 shadow-[0_0_50px_rgba(6,182,212,0.2)] relative text-slate-200">
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyber-cyan" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyber-cyan" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyber-cyan" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyber-cyan" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-cyber-border mb-4">
          <div className="flex items-center space-x-2 text-cyber-cyan">
            <Settings className="w-4 h-4 animate-spin" style={{ animationDuration: '12s' }} />
            <h3 className="font-bold text-xs tracking-widest text-white uppercase">
              SYSTEM_CONFIG // DIFFICULTY_MATRIX
            </h3>
          </div>
          <button
            onClick={() => { sfx.playClick(); onClose(); }}
            className="p-1 border border-cyber-border hover:border-cyber-cyan text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Difficulty Selection */}
        <div className="space-y-3 mb-5">
          <label className="text-[11px] font-bold text-cyber-cyan block tracking-wider">
            SELECT SIMULATION DIFFICULTY:
          </label>

          <div className="space-y-2">
            {difficultyLevels.map((lvl) => {
              const isSelected = difficulty?.id === lvl.id;
              const Icon = lvl.icon;
              return (
                <div
                  key={lvl.id}
                  onClick={(e) => {
                    if (isSelectingInside(e.currentTarget)) return;
                    sfx.playClick();
                    changeDifficulty(lvl.id);
                  }}
                  className={`p-3.5 border cursor-pointer transition flex items-start space-x-3 ${
                    isSelected
                      ? `${lvl.color} ${lvl.activeBg}`
                      : 'border-cyber-border/70 bg-[#070d1a] hover:border-slate-500 text-slate-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${isSelected ? '' : 'text-slate-500'}`} />
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white tracking-wide">{lvl.label}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-black/60 border border-current">
                        {lvl.timer}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-sans">{lvl.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Procedural Re-Seed Button */}
        <div className="p-3 bg-[#070d1a] border border-cyber-border mb-5 flex items-center justify-between">
          <div className="text-xs">
            <span className="font-bold text-white block">RE-SEED PROCEDURAL MYSTERY</span>
            <span className="text-[11px] text-slate-400 font-sans">Randomizes engineers, passwords, coordinates & keys.</span>
          </div>
          <button
            onClick={() => {
              regenerateNewMystery();
              onClose();
            }}
            className="px-3.5 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyber-cyan text-cyan-300 text-xs font-bold transition flex items-center space-x-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>NEW SEED</span>
          </button>
        </div>

        {/* Audio & Visual Toggles */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <button
            onClick={toggleMute}
            className={`p-2.5 border flex items-center justify-center space-x-2 transition ${
              isAudioMuted ? 'bg-red-950/40 border-red-500/50 text-red-300' : 'bg-[#081020] border-cyber-border text-cyber-cyan'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>SFX: {isAudioMuted ? "MUTED" : "ENABLED"}</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIs3DMode(!is3DMode); }}
            className={`p-2.5 border flex items-center justify-center space-x-2 transition ${
              is3DMode ? 'bg-cyan-950/40 border-cyber-cyan text-cyber-cyan font-bold' : 'bg-[#081020] border-cyber-border text-slate-400'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>3D_GRID: {is3DMode ? "ACTIVE" : "OFF"}</span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3 border-t border-cyber-border flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition"
          >
            APPLY & RESUME
          </button>
        </div>
      </div>
    </div>
  );
}
