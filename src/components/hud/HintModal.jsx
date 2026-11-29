import React from 'react';
import { X, Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export default function HintModal() {
  const { mystery, currentStep, isCaseSolved, isHintModalOpen, setIsHintModalOpen, autoSolveUpTo, resetGame } = useGame();

  if (!isHintModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 select-text">
      <div className="max-w-xl w-full max-h-[90dvh] flex flex-col bg-[#080f1e]/95 border border-amber-500/50 rounded-2xl p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative text-slate-200">
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-800 mb-4">
          <div className="flex items-center space-x-2.5 text-amber-400">
            <Lightbulb className="w-5 h-5" />
            <div>
              <h3 className="font-bold text-base text-white">
                Investigation Walkthrough
              </h3>
              <p className="text-[11px] font-mono text-slate-400">
                Seed: {mystery.seed.toUpperCase()}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsHintModalOpen(false)}
            className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 text-xs leading-relaxed max-h-[58vh] overflow-y-auto pr-1">
          {mystery.storylineSteps.map((st) => {
            const done = st.step < currentStep || isCaseSolved;
            const active = st.step === currentStep && !isCaseSolved;
            return (
              <div
                key={st.step}
                className={`p-3.5 rounded-xl border ${
                  done
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : active
                    ? 'bg-[#0c182e] border-cyber-cyan/50'
                    : 'bg-[#0a1222] border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`font-bold text-xs ${done ? 'text-emerald-400' : 'text-cyber-cyan'}`}>
                    Phase {st.step}: {st.name}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <p className="text-slate-300 text-xs">{st.objective}</p>
                <p className="text-amber-300 text-xs mt-1.5">→ {st.targetHint}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={() => { resetGame(); setIsHintModalOpen(false); }}
            className="px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/40 text-red-300 text-xs font-semibold transition"
          >
            Reset Mystery
          </button>

          <button
            type="button"
            onClick={() => { autoSolveUpTo(5); setIsHintModalOpen(false); }}
            className="px-4 py-2 rounded-xl bg-cyber-cyan hover:bg-cyan-400 text-slate-950 font-bold text-xs transition flex items-center space-x-1.5"
          >
            <span>Unlock All (Demo)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
