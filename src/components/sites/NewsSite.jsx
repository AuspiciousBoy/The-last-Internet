import React, { useState, useEffect } from 'react';
import { Newspaper, ShieldAlert, Clock, CheckCircle2, Unlock, Cpu } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';

export default function NewsSite() {
  const {
    mystery,
    currentUrl,
    navigateTo,
    addClue,
    discoveredClues,
    difficulty,
    bufferDescrambled,
    setBufferDescrambled
  } = useGame();
  
  const articleIdFromUrl = currentUrl.split('news.net/')[1]?.split('?')[0];
  const initialArticle = mystery.newsArticles.find(a => a.id === articleIdFromUrl) || mystery.newsArticles[0];
  const [selectedArticle, setSelectedArticle] = useState(initialArticle);
  const [isDescrambling, setIsDescrambling] = useState(false);

  useEffect(() => {
    const idFromUrl = currentUrl.split('news.net/')[1]?.split('?')[0];
    const matched = mystery.newsArticles.find(a => a.id === idFromUrl) || mystery.newsArticles[0];
    setSelectedArticle(matched);
    setIsDescrambling(false);
  }, [currentUrl, mystery]);

  const handleSelectArticle = (art) => {
    sfx.playClick();
    setSelectedArticle(art);
    navigateTo(art.url);
    art.cluesEarned.forEach(clue => {
      addClue(clue);
    });
  };

  const handleDescrambleBuffer = () => {
    sfx.playGlitch();
    setIsDescrambling(true);
    setTimeout(() => {
      sfx.playAccessGranted();
      setBufferDescrambled(true);
      setIsDescrambling(false);
      addClue({
        id: "clue_thorne_email",
        category: "Credentials",
        label: mystery.targetEmail,
        description: `Recovered from ${mystery.engineer.location} optical buffer frequency descrambler.`
      });
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden">
      {/* Sidebar (Horizontal scrollable strip on mobile, vertical sidebar on md+) */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-800 bg-[#060b16]/90 flex flex-col shrink-0">
        <div className="px-3.5 py-2.5 md:p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Newspaper className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white tracking-tight text-sm">
              NEWS<span className="text-cyber-cyan">.NET</span>
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/15 border border-red-500/40 text-red-300">
            Live Archive
          </span>
        </div>

        <div className="flex md:flex-col overflow-x-auto md:overflow-y-auto p-2.5 md:p-3 gap-2 md:gap-0 md:space-y-2 no-scrollbar md:flex-1">
          {mystery.newsArticles.map((art) => {
            const isSelected = selectedArticle.id === art.id;
            const hasDiscovered = art.cluesEarned.every(c => discoveredClues.some(d => d.id === c.id));
            return (
              <div
                key={art.id}
                onClick={(e) => {
                  if (isSelectingInside(e.currentTarget)) return;
                  handleSelectArticle(art);
                }}
                className={`min-w-[215px] max-w-[240px] md:max-w-none md:min-w-0 shrink-0 p-3 md:p-3.5 rounded-xl border cursor-pointer transition ${
                  isSelected
                    ? 'bg-[#0e1b33] border-cyber-cyan/70 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                    : 'bg-[#0a1222]/80 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span className="text-cyber-cyan font-semibold truncate">{art.author}</span>
                  {hasDiscovered && art.cluesEarned.length > 0 && (
                    <span className="text-emerald-400 flex items-center font-medium shrink-0 ml-1">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-0.5" /> Logged
                    </span>
                  )}
                </div>
                <h4 className="text-xs font-semibold text-white line-clamp-2 mb-1 leading-snug">
                  {art.title}
                </h4>
                <div className="flex items-center text-[10px] text-slate-500">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{art.timestamp}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Reading View */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-10 flex flex-col items-center">
        <div className="max-w-3xl w-full">
          <div className="border-b border-cyber-border pb-5 mb-6">
            <div className="flex flex-wrap items-center gap-1.5 mb-3">
              {selectedArticle.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] bg-[#0a1324] text-cyan-300 border border-cyber-border"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <h1 className="text-xl md:text-2xl font-bold font-sans text-white mb-3 leading-snug">
              {selectedArticle.title}
            </h1>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center text-cyber-cyan">
                <ShieldAlert className="w-3.5 h-3.5 mr-1 text-amber-400" />
                BYLINE: {selectedArticle.author}
              </span>
              <span>{selectedArticle.timestamp}</span>
            </div>
          </div>

          <div className="space-y-4 text-slate-300 leading-relaxed text-xs md:text-sm">
            {selectedArticle.content.map((p, idx) => {
              if (p.includes("[DATA CORRUPTED") && selectedArticle.hasCorruptedBlock) {
                return (
                  <div key={idx} className="my-4 p-4 rounded-xl bg-red-950/20 border border-red-500/50">
                    <div className="flex items-center space-x-2 text-red-400 font-bold text-xs mb-2">
                      <Cpu className="w-4 h-4 animate-spin" />
                      <span>Corrupted Optical Buffer ({difficulty.id.toUpperCase()})</span>
                    </div>

                    {!bufferDescrambled ? (
                      <div>
                        <div className="p-3 rounded-lg bg-black/60 border border-red-500/30 text-xs font-mono text-red-300/90 mb-3 tracking-wider break-all">
                          {selectedArticle.corruptedCipher} ... [CARRIER PARITY ERROR]
                        </div>
                        <button
                          type="button"
                          onClick={handleDescrambleBuffer}
                          disabled={isDescrambling}
                          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition flex items-center space-x-2"
                        >
                          <Unlock className="w-3.5 h-3.5" />
                          <span>{isDescrambling ? "Descrambling Frequency..." : "Activate Descrambler"}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-200 text-xs leading-relaxed">
                        {selectedArticle.corruptedDecrypted}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <p key={idx} className="bg-[#0a1222]/80 p-4 rounded-xl border border-slate-800/80 leading-relaxed text-sm">
                  {p}
                </p>
              );
            })}
          </div>

          {selectedArticle.cluesEarned.length > 0 && (
            <div className="mt-8 p-4 rounded-xl bg-[#091426] border border-cyan-500/40">
              <h4 className="text-xs text-cyber-cyan font-bold tracking-wider mb-3 flex items-center uppercase">
                <CheckCircle2 className="w-4 h-4 mr-1.5 text-cyber-cyan" />
                Extracted Evidence
              </h4>
              <div className="space-y-2">
                {selectedArticle.cluesEarned.map(clue => {
                  const isLogged = discoveredClues.some(d => d.id === clue.id);
                  return (
                    <div key={clue.id} className="flex flex-col sm:flex-row sm:items-start justify-between bg-[#060b16] p-3 rounded-xl border border-slate-800 text-xs gap-3">
                      <div>
                        <span className="text-cyan-300 font-semibold mr-2">[{clue.category}]</span>
                        <span className="text-white font-semibold">{clue.label}</span>
                        <p className="text-slate-400 text-xs mt-0.5">{clue.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addClue(clue, { notifyDuplicate: true })}
                        className={`px-3 py-1.5 rounded-lg font-semibold text-[11px] transition shrink-0 ${
                          isLogged
                            ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                            : 'bg-cyber-cyan text-slate-950 hover:bg-cyan-300'
                        }`}
                      >
                        {isLogged ? '✓ Logged' : 'Log Clue'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
