import React from 'react';
import { X, Lightbulb, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export default function HintModal() {
  const { mystery, isHintModalOpen, setIsHintModalOpen, autoSolveUpTo, resetGame } = useGame();

  if (!isHintModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 font-mono select-none">
      <div className="max-w-xl w-full bg-[#050914] border-2 border-amber-500/60 p-6 shadow-2xl relative text-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-cyber-border mb-4">
          <div className="flex items-center space-x-2 text-amber-400">
            <Lightbulb className="w-4 h-4" />
            <h3 className="font-bold text-xs tracking-widest text-white uppercase">
              WALKTHROUGH_BRIEF // SEED_{mystery.seed.toUpperCase()}
            </h3>
          </div>
          <button
            onClick={() => setIsHintModalOpen(false)}
            className="p-1 border border-cyber-border hover:border-amber-400 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 text-xs leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
          {mystery.storylineSteps.map((st) => (
            <div key={st.step} className="p-3 bg-[#080f1e] border border-cyber-border/80">
              <span className="text-cyber-cyan font-bold block mb-0.5">
                STEP 0{st.step}: {st.name.toUpperCase()}
              </span>
              <p className="text-slate-300 font-sans text-[11px]">{st.objective}</p>
              <p className="text-amber-300 text-[11px] mt-1">→ {st.targetHint}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-cyber-border flex items-center justify-between">
          <button
            onClick={() => { resetGame(); setIsHintModalOpen(false); }}
            className="px-3 py-1.5 bg-red-950 hover:bg-red-900 border border-red-500/60 text-red-300 text-xs transition"
          >
            RESET SEED
          </button>

          <button
            onClick={() => { autoSolveUpTo(5); setIsHintModalOpen(false); }}
            className="px-4 py-1.5 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition flex items-center space-x-1"
          >
            <span>AUTO-UNLOCK ALL (DEMO)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
