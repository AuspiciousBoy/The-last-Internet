import React from 'react';
import { Settings, X, Shield, Zap, Skull, RefreshCw, Volume2, VolumeX, Box, Monitor } from 'lucide-react';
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
    isCrtEnabled,
    setIsCrtEnabled,
    isAudioMuted, 
    toggleMute 
  } = useGame();

  if (!isOpen) return null;

  const difficultyLevels = [
    {
      id: "easy",
      label: "Easy • Recon Cadet",
      icon: Shield,
      timer: "60:00 Timer",
      color: "border-emerald-500/70 text-emerald-300",
      activeBg: "bg-emerald-500/10",
      desc: "60-minute countdown. Simplified deciphering, direct clue hints, and quick-fill assistant enabled."
    },
    {
      id: "medium",
      label: "Medium • Investigator",
      icon: Zap,
      timer: "47:12 Timer",
      color: "border-cyber-cyan text-cyber-cyan",
      activeBg: "bg-cyan-500/10",
      desc: "Standard 47:12 shutdown clock. Binary buffer descrambler minigames and balanced deduction."
    },
    {
      id: "hard",
      label: "Hard • Black-Hat Sysadmin",
      icon: Skull,
      timer: "30:00 Timer",
      color: "border-red-500/70 text-red-400",
      activeBg: "bg-red-500/10",
      desc: "30-minute blackout countdown. Scrambled packet noise, no auto-fill shortcuts, strict manual input."
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 select-text">
      <div className="max-w-xl w-full max-h-[90dvh] overflow-y-auto bg-[#080f1e]/95 border border-cyan-500/40 rounded-2xl p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-800 mb-5">
          <div className="flex items-center space-x-2.5 text-cyber-cyan">
            <Settings className="w-5 h-5" />
            <h3 className="font-bold text-base text-white">
              Game Settings & Difficulty
            </h3>
          </div>
          <button
            type="button"
            onClick={() => { sfx.playClick(); onClose(); }}
            className="p-1.5 rounded-lg border border-slate-700 hover:border-cyber-cyan text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Difficulty Selection */}
        <div className="space-y-3 mb-5">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Select Difficulty Mode
          </label>

          <div className="space-y-2.5">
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
                  className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start space-x-3 ${
                    isSelected
                      ? `${lvl.color} ${lvl.activeBg}`
                      : 'border-slate-800 bg-[#0a1222] hover:border-slate-600 text-slate-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${isSelected ? '' : 'text-slate-500'}`} />
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white text-sm">{lvl.label}</span>
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-black/50 border border-current/40">
                        {lvl.timer}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300">{lvl.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Procedural Re-Seed Button */}
        <div className="p-3.5 rounded-xl bg-[#0a1222] border border-slate-800 mb-5 flex items-center justify-between gap-3">
          <div className="text-xs">
            <span className="font-bold text-white block">Generate New Mystery Seed</span>
            <span className="text-xs text-slate-400">Randomizes engineers, passwords, coordinates & vault keys.</span>
          </div>
          <button
            type="button"
            onClick={() => {
              regenerateNewMystery();
              onClose();
            }}
            className="px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-bold transition flex items-center space-x-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New Seed</span>
          </button>
        </div>

        {/* Audio & Visual Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <button
            type="button"
            onClick={toggleMute}
            className={`p-2.5 rounded-xl border flex items-center justify-center space-x-2 transition font-medium ${
              isAudioMuted ? 'bg-red-500/10 border-red-500/40 text-red-300' : 'bg-[#0a1222] border-slate-700 text-cyber-cyan'
            }`}
          >
            {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>SFX: {isAudioMuted ? "Muted" : "On"}</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIs3DMode(!is3DMode); }}
            className={`p-2.5 rounded-xl border flex items-center justify-center space-x-2 transition font-medium ${
              is3DMode ? 'bg-cyan-500/10 border-cyber-cyan/60 text-cyber-cyan' : 'bg-[#0a1222] border-slate-700 text-slate-400'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>3D Grid: {is3DMode ? "On" : "Off"}</span>
          </button>

          <button
            type="button"
            onClick={() => { sfx.playClick(); setIsCrtEnabled(!isCrtEnabled); }}
            className={`p-2.5 rounded-xl border flex items-center justify-center space-x-2 transition font-medium ${
              isCrtEnabled ? 'bg-cyan-500/10 border-cyber-cyan/60 text-cyber-cyan' : 'bg-[#0a1222] border-slate-700 text-slate-400'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>CRT Filter: {isCrtEnabled ? "On" : "Off"}</span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyber-cyan hover:bg-cyan-400 text-slate-950 font-bold text-xs transition shadow-[0_0_15px_rgba(6,182,212,0.3)]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
