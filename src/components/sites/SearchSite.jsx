import React, { useState } from 'react';
import {
  Search, Globe, AlertTriangle, ArrowRight, CornerDownLeft,
  Sparkles, Compass, X, Newspaper, MessageSquare, Mail, Map, HardDrive, CheckCircle2, Lock
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';
import NetworkMesh3D from '../visuals/NetworkMesh3D';

export default function SearchSite() {
  const {
    mystery,
    navigateTo,
    currentStep,
    difficulty,
    mailLoggedIn,
    mapNodeUnlocked,
    driveUnlocked,
    isCaseSolved
  } = useGame();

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

  const services = [
    {
      name: 'News Archive',
      domain: 'news.net',
      url: 'https://news.net/blackout-report',
      desc: 'Read breaking blackout reports and recover optical buffer memos.',
      icon: Newspaper,
      status: isCaseSolved ? 'Restored' : 'Archive',
      accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      recommended: currentStep === 1
    },
    {
      name: 'Underground Forum',
      domain: 'forum.net',
      url: 'https://forum.net/thread/404',
      desc: 'Inspect whistleblower leaks, theories, and password ciphers.',
      icon: MessageSquare,
      status: isCaseSolved ? 'Restored' : '1 Active User',
      accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
      recommended: currentStep === 2
    },
    {
      name: 'Webmail Portal',
      domain: 'mail.net',
      url: 'https://mail.net',
      desc: 'Decrypt private engineer messages and uncover vault keys.',
      icon: Mail,
      status: mailLoggedIn || isCaseSolved ? 'Unlocked' : 'Locked',
      accent: mailLoggedIn || isCaseSolved ? 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10' : 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
      locked: !mailLoggedIn && !isCaseSolved,
      recommended: currentStep === 3
    },
    {
      name: 'Global Relay Maps',
      domain: 'maps.net',
      url: 'https://maps.net',
      desc: 'Triangulate coordinates and ping surviving server bunkers.',
      icon: Map,
      status: mapNodeUnlocked || isCaseSolved ? 'Online' : 'Partial',
      accent: mapNodeUnlocked || isCaseSolved ? 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10' : 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      recommended: currentStep === 4
    },
    {
      name: 'Cold Storage Drive',
      domain: 'drive.net',
      url: 'https://drive.net',
      desc: 'Unlock classified files and submit your final case verdict.',
      icon: HardDrive,
      status: driveUnlocked || isCaseSolved ? 'Unlocked' : 'Encrypted',
      accent: driveUnlocked || isCaseSolved ? 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10' : 'text-red-300 border-red-500/30 bg-red-500/10',
      locked: !driveUnlocked && !isCaseSolved,
      recommended: currentStep === 5
    }
  ];

  return (
    <div className="h-full flex flex-col bg-transparent text-slate-200 overflow-y-auto">
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col">
        {/* Hero Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyber-cyan text-[11px] font-medium mb-3">
            <Globe className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '10s' }} />
            <span>Decentralized Emergency Index • {difficulty.label}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            SEARCH<span className="text-cyber-cyan">.NET</span>
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            94% of the global internet has gone dark. Search the surviving fragments to uncover what triggered the collapse.
          </p>
        </div>

        {/* Modern Search Bar */}
        <div className="max-w-3xl w-full mx-auto mb-6">
          <form
            onSubmit={handleSubmit}
            className="flex items-center bg-[#0a1222]/90 border border-slate-700/90 focus-within:border-cyber-cyan focus-within:shadow-[0_0_25px_rgba(6,182,212,0.18)] rounded-xl px-4 py-2.5 transition-all"
          >
            <Search className="w-5 h-5 text-cyber-cyan mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search clues, names, or topics (e.g. "blackout", "${mystery.engineer.name}")...`}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition ml-1 shrink-0"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-cyber-cyan hover:bg-cyan-400 active:scale-[0.98] text-slate-950 px-4 py-2 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 shrink-0 ml-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              <span>Search</span>
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-2 mt-3 items-center justify-center text-xs">
            <span className="text-slate-500 text-[11px] flex items-center mr-1">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-400" /> Quick searches:
            </span>
            {suggestions.map((sug) => (
              <button
                type="button"
                key={sug}
                onClick={() => {
                  setQuery(sug);
                  handleSearch(sug);
                }}
                className="px-3 py-1 rounded-full bg-slate-900/90 hover:bg-cyan-500/15 border border-slate-700/80 hover:border-cyber-cyan/60 text-slate-300 hover:text-cyan-200 transition text-xs"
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
              className="px-3 py-1 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 transition text-xs font-medium"
            >
              Browse All
            </button>
          </div>
        </div>

        {/* Results View */}
        {hasSearched ? (
          <div className="max-w-3xl w-full mx-auto space-y-3 pb-6">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-xs text-slate-400">
              <span>
                Found <span className="text-white font-semibold">{results.length}</span>{' '}
                {results.length === 1 ? 'result' : 'results'}{' '}
                {lastExecutedTerm ? `for "${lastExecutedTerm}"` : '(all cached pages)'}
              </span>
              <button
                type="button"
                onClick={handleClearSearch}
                className="text-cyber-cyan hover:text-cyan-300 text-xs font-medium"
              >
                ← Back to Hub
              </button>
            </div>

            {results.length === 0 ? (
              <div className="p-8 text-center rounded-xl border border-dashed border-slate-700 bg-slate-900/50">
                <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto mb-2 opacity-80" />
                <h4 className="text-sm text-white font-semibold">No matching records found</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Try searching for <code className="text-cyber-cyan font-mono">blackout</code>,{' '}
                  <code className="text-cyber-cyan font-mono">{mystery.engineer.name}</code>, or{' '}
                  <code className="text-cyber-cyan font-mono">{mystery.daughter}</code>.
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
                  className="group p-4 rounded-xl bg-[#0a1222]/85 hover:bg-[#101c34] border border-slate-800 hover:border-cyber-cyan/60 cursor-pointer transition-all shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-medium text-cyber-cyan px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25">
                      {res.category}
                    </span>
                    <span className="text-[11px] sm:text-xs text-slate-400 group-hover:text-cyber-cyan transition flex items-center font-mono max-w-full truncate">
                      <span className="truncate">{res.url}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition mb-1">
                    {res.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {res.snippet}
                  </p>
                </div>
              ))
            )}
          </div>
        ) : (
          /* Home Hub: Active Mission + 3D Constellation + Surviving Services Grid */
          <div className="space-y-6 pb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Active Mission Card */}
              <div className="lg:col-span-6 p-5 rounded-xl bg-gradient-to-br from-[#0b162a] to-[#0a1222] border border-cyan-500/30 shadow-[0_4px_24px_rgba(6,182,212,0.08)] flex flex-col justify-between gap-4">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyber-cyan shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyber-cyan">
                        Current Objective • Phase {currentStep} of 5
                      </span>
                      {isCaseSolved && (
                        <span className="text-[11px] font-semibold text-emerald-400 flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Case Solved
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-white">{activeObjective?.name}</h2>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{activeObjective?.objective}</p>
                    <p className="text-xs text-amber-300/90 mt-3 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2 inline-block">
                      <span className="font-semibold">Tip:</span> {activeObjective?.targetHint}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('blackout');
                      handleSearch('blackout');
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyber-cyan text-cyan-200 hover:text-slate-950 border border-cyan-500/40 text-xs font-bold transition flex items-center justify-center space-x-1.5"
                  >
                    <span>Search "blackout"</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('https://maps.net')}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold transition"
                  >
                    Open 3D Relay Globe
                  </button>
                </div>
              </div>

              {/* Interactive 3D Network Mesh Constellation */}
              <div className="lg:col-span-6">
                <NetworkMesh3D
                  currentStep={currentStep}
                  mailLoggedIn={mailLoggedIn}
                  mapNodeUnlocked={mapNodeUnlocked}
                  driveUnlocked={driveUnlocked}
                  isCaseSolved={isCaseSolved}
                  onNavigate={navigateTo}
                  heightClass="h-56 sm:h-64"
                />
              </div>
            </div>

            {/* Surviving Services Grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Surviving Network Services
                </h3>
                <span className="text-[11px] text-slate-500">
                  Click any service to investigate
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {services.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <button
                      type="button"
                      key={svc.domain}
                      onClick={() => navigateTo(svc.url)}
                      className={`group text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${
                        svc.recommended && !isCaseSolved
                          ? 'bg-[#0d1a30]/90 border-cyber-cyan/60 shadow-[0_0_20px_rgba(6,182,212,0.12)] hover:border-cyber-cyan'
                          : 'bg-[#0a1222]/80 border-slate-800/90 hover:border-slate-600 hover:bg-[#0e182d]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <div className="flex items-center space-x-2.5">
                            <div className="p-2 rounded-lg bg-slate-900 border border-slate-700/80 text-cyber-cyan group-hover:scale-105 transition-transform">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                                {svc.name}
                              </div>
                              <div className="text-[11px] font-mono text-slate-500">{svc.domain}</div>
                            </div>
                          </div>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border flex items-center space-x-1 ${svc.accent}`}>
                            {svc.locked && <Lock className="w-2.5 h-2.5" />}
                            <span>{svc.status}</span>
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {svc.desc}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                        {svc.recommended && !isCaseSolved ? (
                          <span className="text-cyber-cyan font-semibold">Recommended next</span>
                        ) : (
                          <span className="text-slate-500 group-hover:text-slate-300 transition">Open service</span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyber-cyan group-hover:translate-x-1 transition-all" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
