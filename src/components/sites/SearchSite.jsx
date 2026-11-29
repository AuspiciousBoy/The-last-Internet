import React, { useState } from 'react';
import { Search, Globe, AlertTriangle, ArrowRight, CornerDownLeft, Sparkles, Compass, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';

export default function SearchSite() {
  const { mystery, navigateTo, currentStep, difficulty } = useGame();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [lastExecutedTerm, setLastExecutedTerm] = useState('');
  const [results, setResults] = useState([]);

  const suggestions = [
    "what happened",
    "blackout",
    mystery.engineer.name,
    mystery.engineer.location.split(' ')[0],
    mystery.daughter,
    "Project Aether"
  ];

  const handleSearch = (searchTerm) => {
    sfx.playClick();
    const rawTerm = searchTerm !== undefined ? searchTerm : query;
    const term = rawTerm.trim().toLowerCase();

    setHasSearched(true);
    setLastExecutedTerm(rawTerm.trim());

    if (!term) {
      setResults(mystery.searchDatabase);
      return;
    }

    const matched = mystery.searchDatabase.filter(item => {
      const matchKeyword = item.keywords.some(k => term.includes(k) || k.includes(term));
      const matchTitle = item.title.toLowerCase().includes(term);
      const matchSnippet = item.snippet.toLowerCase().includes(term);
      const matchSite = item.site.toLowerCase().includes(term);
      const matchUrl = item.url.toLowerCase().includes(term);
      const matchCategory = item.category.toLowerCase().includes(term);
      return matchKeyword || matchTitle || matchSnippet || matchSite || matchUrl || matchCategory;
    });

    setResults(matched);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  const handleClearSearch = () => {
    sfx.playClick();
    setQuery('');
    setHasSearched(false);
    setLastExecutedTerm('');
    setResults([]);
  };

  const activeObjective = mystery.storylineSteps[currentStep - 1];

  return (
    <div className="h-full flex flex-col bg-transparent text-slate-200 overflow-y-auto font-mono">
      {/* Top Banner */}
      <div className="border-b border-cyber-border bg-[#04070f]/90 px-5 py-2 flex items-center justify-between text-[11px]">
        <div className="flex items-center space-x-2 text-cyber-cyan">
          <Globe className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
          <span>CRAWLER_NODE://PARTITION_{mystery.seed.slice(-4).toUpperCase()}</span>
        </div>
        <div className="flex items-center space-x-2 text-amber-400">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>{difficulty.label}</span>
        </div>
      </div>

      <div className="flex-1 max-w-4xl w-full mx-auto px-5 py-6 flex flex-col justify-start">
        {/* Brand Header */}
        <div className="text-center my-4">
          <div className="inline-flex items-center space-x-3 mb-1.5">
            <span className="text-3xl md:text-4xl font-bold tracking-tight text-white glow-cyan">
              SEARCH<span className="text-cyber-cyan">.NET</span>
            </span>
            <span className="px-2 py-0.5 text-[10px] tracking-widest bg-cyber-cyan/10 border border-cyber-cyan/50 text-cyber-cyan">
              CACHED_INDEX
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
            Emergency decentralized query engine. Accessing surviving fiber memory banks.
          </p>
        </div>

        {/* Live Storyline Mission Banner */}
        <div className="mb-5 p-4 bg-[#071020]/90 border-l-4 border-l-cyber-cyan border border-cyber-border flex items-start space-x-3">
          <Compass className="w-5 h-5 text-cyber-cyan shrink-0 mt-0.5 animate-pulse" />
          <div className="flex-1 text-xs">
            <div className="text-cyber-cyan font-bold tracking-widest uppercase text-[10px] mb-0.5">
              ACTIVE_OBJECTIVE [PHASE_0{currentStep}]
            </div>
            <div className="text-white font-bold font-sans text-sm">{activeObjective?.name}</div>
            <div className="text-slate-300 font-sans text-xs mt-0.5">{activeObjective?.objective}</div>
            <div className="text-amber-300 text-[11px] mt-2">
              [HINT]: {activeObjective?.targetHint}
            </div>
          </div>
        </div>

        {/* Search Bar Input */}
        <div className="relative mb-5">
          <form
            onSubmit={handleSubmit}
            className="flex items-center bg-[#040812] border-2 border-cyber-cyan/60 focus-within:border-cyber-cyan px-4 py-2.5 transition-all shadow-[0_0_20px_rgba(6,182,212,0.1)]"
          >
            <Search className="w-5 h-5 text-cyber-cyan mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`QUERY_DB >> 'blackout', '${mystery.engineer.name}', '${mystery.daughter}'...`}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="p-1 text-slate-400 hover:text-white transition ml-1 shrink-0"
                title="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-cyber-cyan hover:bg-cyan-400 active:scale-[0.98] text-black px-4 py-1.5 text-xs font-bold transition flex items-center space-x-1.5 shrink-0 ml-2 cursor-pointer"
            >
              <span>EXECUTE</span>
              <CornerDownLeft className="w-3 h-3" />
            </button>
          </form>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-1.5 mt-3 items-center text-xs">
            <span className="text-slate-500 text-[11px] flex items-center mr-1">
              <Sparkles className="w-3 h-3 mr-1 text-amber-400" /> TAGS:
            </span>
            {suggestions.map((sug) => (
              <button
                type="button"
                key={sug}
                onClick={() => {
                  setQuery(sug);
                  handleSearch(sug);
                }}
                className="px-2.5 py-1 bg-[#081020] hover:bg-cyber-cyan/20 border border-cyber-border hover:border-cyber-cyan text-slate-300 hover:text-cyan-200 transition text-[11px]"
              >
                {sug}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleSearch('');
              }}
              className="px-2.5 py-1 bg-[#081020] hover:bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 transition text-[11px]"
            >
              BROWSE ALL
            </button>
          </div>
        </div>

        {/* Results Container */}
        {hasSearched && (
          <div className="mt-2 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-cyber-border text-[11px] text-slate-400">
              <span>
                [{results.length}] PARTITION MATCHES{' '}
                {lastExecutedTerm ? `FOR "${lastExecutedTerm}"` : '(ALL CACHED NODES)'}
              </span>
              <span className="text-slate-500">SEED: {mystery.seed}</span>
            </div>

            {results.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-cyber-border bg-[#060b16]/80">
                <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm text-slate-300 font-bold">NO PERSISTENT LOGS MATCHED</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto font-sans">
                  Try broader terms like <code className="text-cyber-cyan">blackout</code>, <code className="text-cyber-cyan">{mystery.engineer.name}</code>, or <code className="text-cyber-cyan">{mystery.daughter}</code>.
                </p>
              </div>
            ) : (
              results.map((res, idx) => (
                <div
                  key={idx}
                  onClick={(e) => {
                    if (isSelectingInside(e.currentTarget)) return;
                    navigateTo(res.url);
                  }}
                  className="group p-4 bg-[#070e1d]/90 hover:bg-[#0c1830] border border-cyber-border hover:border-cyber-cyan cursor-pointer transition"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] tracking-wider text-cyber-cyan px-2 py-0.5 bg-cyber-cyan/10 border border-cyber-cyan/30">
                      {res.category}
                    </span>
                    <span className="text-[11px] text-slate-400 group-hover:text-cyber-cyan transition flex items-center">
                      {res.url}
                      <ArrowRight className="w-3 h-3 ml-1 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition mb-1 font-sans">
                    {res.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    {res.snippet}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Intro Help */}
        {!hasSearched && (
          <div className="mt-4 p-5 bg-[#060c18]/90 border border-cyber-border">
            <h4 className="text-xs uppercase tracking-widest text-cyber-cyan font-bold mb-2 flex items-center">
              <span className="w-2 h-2 bg-cyber-cyan mr-2 animate-ping" />
              INVESTIGATION_PROTOCOL
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-3 font-sans">
              Over 94% of the global internet collapsed within 48 minutes. Trace the surviving fragments before the remaining relay shuts down.
            </p>
            <ol className="text-xs text-slate-400 space-y-1.5 list-decimal list-inside font-sans">
              <li>
                Query{' '}
                <button
                  type="button"
                  onClick={() => { setQuery('blackout'); handleSearch('blackout'); }}
                  className="text-cyan-300 hover:text-cyan-200 underline font-mono font-bold"
                >
                  "blackout"
                </button>{' '}
                to inspect survivor reports on{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('https://news.net/blackout-report')}
                  className="font-bold text-white hover:text-cyber-cyan underline"
                >
                  news.net
                </button>.
              </li>
              <li>
                Locate{' '}
                <button
                  type="button"
                  onClick={() => { setQuery(mystery.engineer.name); handleSearch(mystery.engineer.name); }}
                  className="text-cyan-300 hover:text-cyan-200 underline font-mono"
                >
                  {mystery.engineer.name}
                </button>{' '}
                and descramble the corrupted memo on {mystery.engineer.location}.
              </li>
              <li>
                Check whistleblower leaks on{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('https://forum.net/thread/404')}
                  className="font-bold text-white hover:text-cyber-cyan underline"
                >
                  forum.net (#404)
                </button>{' '}
                for email & password ciphers.
              </li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
