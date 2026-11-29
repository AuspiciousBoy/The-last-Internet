import React, { useState, useEffect } from 'react';
import { 
  Briefcase, X, CheckCircle, AlertCircle, Target, Lock, Activity 
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import RevivedServicesDiagram from '../visuals/RevivedServicesDiagram';

export default function EvidenceDrawer() {
  const { 
    mystery,
    difficulty,
    isEvidenceDrawerOpen, 
    setIsEvidenceDrawerOpen, 
    currentStep,
    discoveredClues, 
    userNotes, 
    setUserNotes,
    isCaseSolved,
    autoSolveUpTo 
  } = useGame();

  const [activeTab, setActiveTab] = useState(isCaseSolved ? 'revived' : 'chain');

  useEffect(() => {
    if (isCaseSolved) {
      setActiveTab('revived');
    }
  }, [isCaseSolved]);

  if (!isEvidenceDrawerOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-[#040812]/98 border-l-2 border-cyber-cyan shadow-[-20px_0_50px_rgba(0,0,0,0.9)] z-50 flex flex-col font-mono text-slate-200">
      {/* Top Drawer Header */}
      <div className="p-3.5 border-b border-cyber-cyan/40 flex items-center justify-between bg-[#03050b]">
        <div className="flex items-center space-x-2">
          <Briefcase className="w-4 h-4 text-cyber-cyan animate-pulse" />
          <h3 className="font-bold text-cyber-cyan text-xs tracking-widest uppercase">
            EVIDENCE_LOCKER // CASE_FILE
          </h3>
        </div>
        <button
          onClick={() => { sfx.playClick(); setIsEvidenceDrawerOpen(false); }}
          className="p-1 border border-cyber-border hover:border-cyber-cyan text-slate-400 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-cyber-border text-[11px] bg-[#060b16]">
        {isCaseSolved && (
          <button
            onClick={() => { sfx.playClick(); setActiveTab('revived'); }}
            className={`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1 border-r border-cyber-border/50 ${
              activeTab === 'revived' ? 'border-b-2 border-b-emerald-400 text-emerald-400 bg-[#081a18]' : 'text-emerald-300/70 hover:text-emerald-300'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>REVIVED</span>
          </button>
        )}
        <button
          onClick={() => { sfx.playClick(); setActiveTab('chain'); }}
          className={`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1.5 border-r border-cyber-border/50 ${
            activeTab === 'chain' ? 'border-b-2 border-b-cyber-cyan text-cyber-cyan bg-[#0c162b]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          <span>OBJECTIVE</span>
        </button>
        <button
          onClick={() => { sfx.playClick(); setActiveTab('clues'); }}
          className={`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1.5 border-r border-cyber-border/50 ${
            activeTab === 'clues' ? 'border-b-2 border-b-cyber-cyan text-cyber-cyan bg-[#0c162b]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>CLUES [{discoveredClues.length}]</span>
        </button>
        <button
          onClick={() => { sfx.playClick(); setActiveTab('notes'); }}
          className={`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1.5 ${
            activeTab === 'notes' ? 'border-b-2 border-b-cyber-cyan text-cyber-cyan bg-[#0c162b]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>LOGBOOK</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'revived' && isCaseSolved && (
          <div className="space-y-4">
            <div className="p-3 bg-[#061816] border-l-4 border-l-emerald-400 border border-emerald-500/40 text-xs">
              <div className="text-emerald-400 font-bold tracking-widest text-[10px] mb-1">
                REVIEW_SECTION // NETWORK_RESTORED
              </div>
              <p className="text-slate-300 font-sans leading-relaxed">
                All 6 core services have been revived along the emergency mesh path. Click any node below to jump directly to that restored service.
              </p>
            </div>
            <RevivedServicesDiagram
              compact
              onNavigate={() => setIsEvidenceDrawerOpen(false)}
            />
          </div>
        )}

        {activeTab === 'chain' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-[#081020] border-l-4 border-l-cyber-cyan border border-cyber-border">
              <span className="text-[10px] text-cyber-cyan font-bold tracking-widest uppercase block mb-1">
                ACTIVE MISSION ({difficulty.label})
              </span>
              <h4 className="text-sm font-bold text-white font-sans mb-1">
                STEP 0{currentStep}: {mystery.storylineSteps[currentStep - 1]?.name}
              </h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed mb-2">
                {mystery.storylineSteps[currentStep - 1]?.objective}
              </p>
              <div className="p-2 bg-black/60 border border-amber-500/30 text-[11px] text-amber-300">
                [HINT]: {mystery.storylineSteps[currentStep - 1]?.targetHint}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">
                5-PHASE INVESTIGATION CHAIN
              </span>

              {mystery.storylineSteps.map((s) => {
                const isPassed = s.step < currentStep;
                const isCurrent = s.step === currentStep;
                return (
                  <div
                    key={s.step}
                    className={`p-3 border transition ${
                      isPassed
                        ? 'bg-[#060f1a] border-emerald-500/40 opacity-80'
                        : isCurrent
                        ? 'bg-[#0c182e] border-cyber-cyan'
                        : 'bg-[#04070e] border-cyber-border/40 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className={isPassed ? 'text-emerald-400 font-bold' : isCurrent ? 'text-cyber-cyan font-bold' : 'text-slate-500'}>
                        PHASE_0{s.step}
                      </span>
                      {isPassed ? (
                        <span className="text-emerald-400 flex items-center font-bold">
                          <CheckCircle className="w-3 h-3 mr-1" /> VERIFIED
                        </span>
                      ) : isCurrent ? (
                        <span className="text-cyber-cyan animate-pulse font-bold">ACTIVE</span>
                      ) : (
                        <span className="text-slate-600 flex items-center">
                          <Lock className="w-3 h-3 mr-1" /> LOCKED
                        </span>
                      )}
                    </div>
                    <h5 className="text-xs font-bold text-white font-sans">{s.name}</h5>
                    <p className="text-[11px] text-slate-400 font-sans mt-0.5">{s.objective}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'clues' && (
          <div className="space-y-2.5">
            {discoveredClues.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-cyber-border">
                <AlertCircle className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                <p className="text-xs text-slate-400 font-bold">NO EVIDENCE LOGGED</p>
                <p className="text-[11px] text-slate-500 mt-1 font-sans">
                  Inspect news wires on <code className="text-cyber-cyan">news.net</code> and leaks on <code className="text-cyber-cyan">forum.net</code>.
                </p>
              </div>
            ) : (
              discoveredClues.map((clue, idx) => (
                <div
                  key={clue.id || idx}
                  className="p-3 bg-[#081020] border border-cyber-border hover:border-cyber-cyan/60 transition"
                >
                  <div className="flex items-center justify-between text-[10px] text-cyber-cyan mb-1">
                    <span className="font-bold">[{clue.category || "EVIDENCE"}]</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-xs font-bold text-white mb-0.5">{clue.label}</div>
                  <div className="text-[11px] text-slate-400 font-sans leading-relaxed">{clue.description}</div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="h-full flex flex-col space-y-2">
            <label className="text-[11px] text-cyber-cyan uppercase tracking-wider">
              INVESTIGATOR_SCRATCHPAD.TXT
            </label>
            <textarea
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
              placeholder="> Log coordinates, ciphers, and deductions..."
              className="flex-1 min-h-[320px] w-full bg-[#03060c] border border-cyber-border p-3 text-xs text-white focus:outline-none focus:border-cyber-cyan font-mono resize-none leading-relaxed"
            />
            <span className="text-[10px] text-slate-500 text-right">
              SYNCED TO LOCAL_STORAGE
            </span>
          </div>
        )}
      </div>

      {/* Judge Auto-Solve Shortcuts */}
      <div className="p-3 bg-[#03050b] border-t border-cyber-border text-center">
        <span className="text-[10px] text-slate-500 block mb-1.5 font-bold tracking-widest">
          DEMO_OVERRIDE_CONTROLS:
        </span>
        <div className="flex justify-center space-x-1.5">
          <button
            onClick={() => autoSolveUpTo(2)}
            className="px-2.5 py-1 bg-[#0a1324] hover:bg-cyber-cyan/20 border border-cyber-border text-[10px] text-slate-300 transition"
          >
            STEP 1-2
          </button>
          <button
            onClick={() => autoSolveUpTo(4)}
            className="px-2.5 py-1 bg-[#0a1324] hover:bg-cyber-cyan/20 border border-cyber-border text-[10px] text-slate-300 transition"
          >
            STEP 3-4
          </button>
          <button
            onClick={() => autoSolveUpTo(5)}
            className="px-2.5 py-1 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/60 text-[10px] text-amber-300 font-bold transition"
          >
            UNLOCK_ALL
          </button>
        </div>
      </div>
    </div>
  );
}
