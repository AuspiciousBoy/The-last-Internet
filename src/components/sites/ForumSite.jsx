import React, { useState, useEffect } from 'react';
import { MessageSquare, AlertCircle, Terminal } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';

export default function ForumSite() {
  const { mystery, currentUrl, navigateTo, addClue, discoveredClues } = useGame();
  const threadIdFromUrl = currentUrl.split('forum.net/thread/')[1]?.split('?')[0];
  const initialThread = mystery.forumThreads.find(t => t.id === threadIdFromUrl) || mystery.forumThreads[0];
  const [activeThreadId, setActiveThreadId] = useState(initialThread.id);

  useEffect(() => {
    const idFromUrl = currentUrl.split('forum.net/thread/')[1]?.split('?')[0];
    const matched = mystery.forumThreads.find(t => t.id === idFromUrl) || mystery.forumThreads[0];
    setActiveThreadId(matched.id);
  }, [currentUrl, mystery]);

  const activeThread = mystery.forumThreads.find(t => t.id === activeThreadId) || mystery.forumThreads[0];

  const handleSelectThread = (thread) => {
    sfx.playClick();
    setActiveThreadId(thread.id);
    navigateTo(thread.url);
    thread.cluesEarned?.forEach(c => addClue(c));
  };

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden">
      {/* Left board channel list (Horizontal strip on mobile, sidebar on md+) */}
      <div className="w-full md:w-72 border-b md:border-b-0 md:border-r border-slate-800 bg-[#060b16]/90 flex flex-col shrink-0">
        <div className="px-3.5 py-2.5 md:p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-sm">
              FORUM<span className="text-cyber-cyan">.NET</span>
            </span>
          </div>
          <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 rounded-full px-2.5 py-0.5 flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
            1 Online
          </span>
        </div>

        <div className="hidden md:flex px-4 py-2.5 border-b border-slate-800/70 text-[11px] text-slate-400 items-center justify-between">
          <span>Threads ({mystery.forumThreads.length})</span>
          <span className="text-amber-400 font-mono text-[10px]">P2P Mesh</span>
        </div>

        <div className="flex md:flex-col overflow-x-auto md:overflow-y-auto p-2.5 md:p-3 gap-2 md:gap-0 md:space-y-2 no-scrollbar md:flex-1">
          {mystery.forumThreads.map(t => {
            const isSel = t.id === activeThreadId;
            return (
              <div
                key={t.id}
                onClick={(e) => {
                  if (isSelectingInside(e.currentTarget)) return;
                  handleSelectThread(t);
                }}
                className={`min-w-[205px] max-w-[235px] md:max-w-none md:min-w-0 shrink-0 p-3 md:p-3.5 rounded-xl border cursor-pointer transition ${
                  isSel
                    ? 'bg-[#0e1b33] border-cyber-cyan/70 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                    : 'bg-[#0a1222]/80 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-cyber-cyan mb-1">
                  <span className="font-semibold">#{t.id} • {t.category}</span>
                  <span className="text-slate-500">{t.posts.length} posts</span>
                </div>
                <h4 className="text-xs font-semibold text-white leading-snug line-clamp-2">
                  {t.title}
                </h4>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Forum Post View */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col items-center">
        <div className="max-w-3xl w-full">
          <div className="bg-[#0a1222]/90 border border-slate-800 rounded-xl p-5 mb-5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-cyber-cyan font-semibold">Thread #{activeThread.id} • {activeThread.category}</span>
              <span className="text-amber-300 text-[11px] flex items-center">
                <AlertCircle className="w-3.5 h-3.5 mr-1" /> Ephemeral Stream
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-white mb-1.5">
              {activeThread.title}
            </h1>
            <p className="text-xs text-slate-400">
              Host node responding from localized sub-mesh. External routing tables blackholed.
            </p>
          </div>

          <div className="space-y-3">
            {activeThread.posts.map((post) => (
              <div
                key={post.id}
                className="bg-[#0a1222]/85 border border-slate-800 hover:border-cyber-cyan/40 rounded-xl p-4 transition"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/80 mb-3 text-xs">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#0e1b33] border border-cyan-500/40 flex items-center justify-center font-bold text-xs text-cyber-cyan">
                      {post.avatar}
                    </div>
                    <div>
                      <span className="font-bold text-white mr-2">{post.author}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                        {post.badge}
                      </span>
                    </div>
                  </div>
                  <span className="text-slate-500 text-[11px]">{post.timestamp}</span>
                </div>

                <div className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  {post.body}
                </div>
              </div>
            ))}
          </div>

          {activeThread.cluesEarned && activeThread.cluesEarned.length > 0 && (
            <div className="mt-6 p-4 rounded-xl bg-[#091426] border border-cyan-500/40">
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs text-cyber-cyan font-bold tracking-wider flex items-center uppercase">
                  <Terminal className="w-4 h-4 mr-1.5 text-cyber-cyan" />
                  Whistleblower Telemetry
                </h4>
              </div>
              {activeThread.cluesEarned.map(clue => {
                const isLogged = discoveredClues.some(d => d.id === clue.id);
                return (
                  <div key={clue.id} className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#060b16] p-3 rounded-xl border border-slate-800 text-xs gap-3">
                    <div>
                      <span className="text-emerald-400 font-semibold mr-2">[{clue.category}]</span>
                      <span className="text-white font-mono">{clue.label}</span>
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
          )}
        </div>
      </div>
    </div>
  );
}
