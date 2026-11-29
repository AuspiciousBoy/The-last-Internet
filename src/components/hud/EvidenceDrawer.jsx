import React, { useState, useEffect } from 'react';
import { 
  Briefcase, X, CheckCircle, AlertCircle, Target, Lock, Activity, ArrowRight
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
    autoSolveUpTo,
    navigateTo
  } = useGame();

  const [activeTab, setActiveTab] = useState(isCaseSolved ? 'revived' : 'chain');

  useEffect(() => {
    if (isCaseSolved) {
      setActiveTab('revived');
    }
  }, [isCaseSolved]);

  if (!isEvidenceDrawerOpen) return null;

  const stepTargetUrls = {
    1: { label: 'Open News', url: 'https://news.net/blackout-report' },
    2: { label: 'Open Forum', url: 'https://forum.net/thread/404' },
    3: { label: 'Open Mail', url: 'https://mail.net' },
    4: { label: 'Open Maps', url: 'https://maps.net' },
    5: { label: 'Open Drive', url: 'https://drive.net' },
  }[currentStep];

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[430px] h-[100dvh] bg-[#060b16]/95 backdrop-blur-xl border-l border-cyan-500/30 shadow-[-20px_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col text-slate-200">
      {/* Top Drawer Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-[#04070f]">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30">
            <Briefcase className="w-4 h-4 text-cyber-cyan" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm tracking-tight">
              Case Locker & Mission
            </h3>
            <p className="text-[11px] text-slate-400">
              {difficulty.label} • {discoveredClues.length} clues collected
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => { sfx.playClick(); setIsEvidenceDrawerOpen(false); }}
          className="p-1.5 rounded-lg border border-slate-700/80 hover:border-cyber-cyan text-slate-400 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 text-xs bg-[#050914] px-2 pt-2 gap-1">
        {isCaseSolved && (
          <button
            type="button"
            onClick={() => { sfx.playClick(); setActiveTab('revived'); }}
            className={`flex-1 py-2 rounded-t-lg text-center transition font-semibold flex items-center justify-center space-x-1.5 ${
              activeTab === 'revived' ? 'bg-[#0a1a18] text-emerald-400 border-b-2 border-emerald-400' : 'text-emerald-300/70 hover:text-emerald-300'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Revived</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => { sfx.playClick(); setActiveTab('chain'); }}
          className={`flex-1 py-2 rounded-t-lg text-center transition font-semibold flex items-center justify-center space-x-1.5 ${
            activeTab === 'chain' ? 'bg-[#0c162b] text-cyber-cyan border-b-2 border-cyber-cyan' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          <span>Objectives</span>
        </button>
        <button
          type="button"
          onClick={() => { sfx.playClick(); setActiveTab('clues'); }}
          className={`flex-1 py-2 rounded-t-lg text-center transition font-semibold flex items-center justify-center space-x-1.5 ${
            activeTab === 'clues' ? 'bg-[#0c162b] text-cyber-cyan border-b-2 border-cyber-cyan' : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>Clues ({discoveredClues.length})</span>
        </button>
        <button
          type="button"
          onClick={() => { sfx.playClick(); setActiveTab('notes'); }}
          className={`flex-1 py-2 rounded-t-lg text-center transition font-semibold flex items-center justify-center space-x-1.5 ${
            activeTab === 'notes' ? 'bg-[#0c162b] text-cyber-cyan border-b-2 border-cyber-cyan' : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>Notes</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'revived' && isCaseSolved && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
              <div className="text-emerald-400 font-bold text-[11px] mb-1 uppercase tracking-wider">
                Network Restored
              </div>
              <p className="text-slate-300 leading-relaxed">
                All 6 core services have been revived along the emergency mesh path. Click any node below to jump directly to that service.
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
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#0c1830] to-[#081020] border border-cyan-500/40">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-cyber-cyan font-bold uppercase tracking-wider">
                  Active Phase {currentStep} of 5
                </span>
                {stepTargetUrls && !isCaseSolved && (
                  <button
                    type="button"
                    onClick={() => {
                      navigateTo(stepTargetUrls.url);
                      setIsEvidenceDrawerOpen(false);
                    }}
                    className="text-[11px] font-semibold text-cyan-300 hover:text-white flex items-center space-x-1 bg-cyan-500/15 px-2.5 py-1 rounded-lg border border-cyan-500/30 transition"
                  >
                    <span>{stepTargetUrls.label}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
              <h4 className="text-sm font-bold text-white mb-1">
                {mystery.storylineSteps[currentStep - 1]?.name}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {mystery.storylineSteps[currentStep - 1]?.objective}
              </p>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200">
                <span className="font-semibold text-amber-300">Hint:</span> {mystery.storylineSteps[currentStep - 1]?.targetHint}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-bold">
                Investigation Progress
              </span>

              {mystery.storylineSteps.map((s) => {
                const isPassed = s.step < currentStep || isCaseSolved;
                const isCurrent = s.step === currentStep && !isCaseSolved;
                return (
                  <div
                    key={s.step}
                    className={`p-3 rounded-xl border transition ${
                      isPassed
                        ? 'bg-emerald-950/20 border-emerald-500/30 opacity-85'
                        : isCurrent
                        ? 'bg-[#0c182e] border-cyber-cyan/60'
                        : 'bg-[#070c17] border-slate-800/80 opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className={isPassed ? 'text-emerald-400 font-bold' : isCurrent ? 'text-cyber-cyan font-bold' : 'text-slate-500 font-semibold'}>
                        Phase {s.step}
                      </span>
                      {isPassed ? (
                        <span className="text-emerald-400 flex items-center font-semibold">
                          <CheckCircle className="w-3.5 h-3.5 mr-1" /> Completed
                        </span>
                      ) : isCurrent ? (
                        <span className="text-cyber-cyan font-semibold">In Progress</span>
                      ) : (
                        <span className="text-slate-500 flex items-center">
                          <Lock className="w-3 h-3 mr-1" /> Locked
                        </span>
                      )}
                    </div>
                    <h5 className="text-xs font-bold text-white">{s.name}</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{s.objective}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'clues' && (
          <div className="space-y-2.5">
            {discoveredClues.length === 0 ? (
              <div className="p-8 text-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40">
                <AlertCircle className="w-7 h-7 text-slate-500 mx-auto mb-2" />
                <p className="text-xs text-slate-300 font-semibold">No clues collected yet</p>
                <p className="text-xs text-slate-500 mt-1">
                  Read articles on <code className="text-cyber-cyan font-mono">news.net</code> and threads on <code className="text-cyber-cyan font-mono">forum.net</code> to log evidence.
                </p>
              </div>
            ) : (
              discoveredClues.map((clue, idx) => (
                <div
                  key={clue.id || idx}
                  className="p-3.5 rounded-xl bg-[#0a1222] border border-slate-800 hover:border-cyber-cyan/50 transition"
                >
                  <div className="flex items-center justify-between text-[11px] text-cyber-cyan mb-1">
                    <span className="font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                      {clue.category || "Evidence"}
                    </span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-xs font-bold text-white font-mono mt-1.5 mb-0.5">{clue.label}</div>
                  <div className="text-[11px] text-slate-400 leading-relaxed">{clue.description}</div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="h-full flex flex-col space-y-2">
            <label className="text-xs text-cyber-cyan font-semibold">
              Investigator Scratchpad
            </label>
            <textarea
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
              placeholder="Write down coordinates, passwords, and theories..."
              className="flex-1 min-h-[320px] w-full bg-[#040812] border border-slate-700/80 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-cyber-cyan font-mono resize-none leading-relaxed"
            />
            <span className="text-[11px] text-slate-500 text-right">
              Automatically saved to browser storage
            </span>
          </div>
        )}
      </div>

      {/* Quick Demo / Skip Controls */}
      <div className="p-3 bg-[#04070f] border-t border-slate-800 text-center">
        <span className="text-[10px] text-slate-500 block mb-1.5 font-semibold uppercase tracking-wider">
          Quick-Jump Demo Controls
        </span>
        <div className="flex justify-center space-x-2">
          <button
            type="button"
            onClick={() => autoSolveUpTo(2)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-300 transition"
          >
            Skip to Phase 3
          </button>
          <button
            type="button"
            onClick={() => autoSolveUpTo(4)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-300 transition"
          >
            Skip to Phase 5
          </button>
          <button
            type="button"
            onClick={() => autoSolveUpTo(5)}
            className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-[11px] text-amber-300 font-semibold transition"
          >
            Unlock All
          </button>
        </div>
      </div>
    </div>
  );
}
