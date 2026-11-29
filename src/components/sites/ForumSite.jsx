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
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono">
      {/* Left board channel list */}
      <div className="w-full md:w-72 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0">
        <div className="p-3.5 border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-xs">
              FORUM<span className="text-cyber-cyan">.NET</span>
            </span>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-500/50 px-2 py-0.5 flex items-center">
            <span className="w-1.5 h-1.5 bg-emerald-400 mr-1 animate-pulse" />
            1_USER
          </span>
        </div>

        <div className="p-3 border-b border-cyber-border/40 text-[10px] text-slate-400 flex items-center justify-between">
          <span>THREADS ({mystery.forumThreads.length})</span>
          <span className="text-red-400">P2P_MESH</span>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
          {mystery.forumThreads.map(t => {
            const isSel = t.id === activeThreadId;
            return (
              <div
                key={t.id}
                onClick={(e) => {
                  if (isSelectingInside(e.currentTarget)) return;
                  handleSelectThread(t);
                }}
                className={`p-3 border cursor-pointer transition ${
                  isSel
                    ? 'bg-[#0c1830] border-cyber-cyan'
                    : 'bg-[#060b16] border-cyber-border/70 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-cyber-cyan mb-1">
                  <span>#{t.id} // {t.category}</span>
                  <span className="text-slate-500">{t.posts.length}</span>
                </div>
                <h4 className="text-xs font-semibold text-white leading-snug line-clamp-2 font-sans">
                  {t.title}
                </h4>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Forum Post View */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center">
        <div className="max-w-3xl w-full">
          <div className="bg-[#081020] border border-cyber-border p-4 md:p-6 mb-5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-cyber-cyan font-bold">THREAD #{activeThread.id} // {activeThread.category}</span>
              <span className="text-amber-400 text-[11px] flex items-center">
                <AlertCircle className="w-3.5 h-3.5 mr-1" /> EPHEMERAL_STREAM
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold font-sans text-white mb-2">
              {activeThread.title}
            </h1>
            <p className="text-xs text-slate-400 font-sans">
              Host node responding from localized sub-mesh. External routing tables blackholed.
            </p>
          </div>

          <div className="space-y-3">
            {activeThread.posts.map((post) => (
              <div
                key={post.id}
                className="bg-[#070e1d]/90 border border-cyber-border/80 hover:border-cyber-cyan/50 p-4 transition"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-cyber-border/50 mb-3 text-xs">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-7 h-7 bg-[#0c1830] border border-cyber-cyan/50 flex items-center justify-center font-bold text-xs text-cyber-cyan">
                      {post.avatar}
                    </div>
                    <div>
                      <span className="font-bold text-white mr-2">{post.author}</span>
                      <span className="px-1.5 py-0.5 text-[9px] bg-cyber-cyan/10 text-cyan-300 border border-cyber-cyan/30">
                        {post.badge}
                      </span>
                    </div>
                  </div>
                  <span className="text-slate-500 text-[11px]">{post.timestamp}</span>
                </div>

                <div className="text-xs md:text-sm text-slate-300 leading-relaxed font-mono">
                  {post.body}
                </div>
              </div>
            ))}
          </div>

          {activeThread.cluesEarned && activeThread.cluesEarned.length > 0 && (
            <div className="mt-6 p-4 bg-[#081428] border border-cyber-cyan/60">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs text-cyber-cyan font-bold tracking-wider flex items-center">
                  <Terminal className="w-4 h-4 mr-1.5 text-cyber-cyan" />
                  WHISTLEBLOWER_TELEMETRY
                </h4>
              </div>
              {activeThread.cluesEarned.map(clue => {
                const isLogged = discoveredClues.some(d => d.id === clue.id);
                return (
                  <div key={clue.id} className="flex items-center justify-between bg-[#040812] p-3 border border-cyber-border text-xs gap-3">
                    <div>
                      <span className="text-emerald-400 font-bold mr-2">[{clue.category}]</span>
                      <span className="text-white">{clue.label}</span>
                      <p className="text-slate-400 text-[11px] mt-0.5 font-sans">{clue.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addClue(clue, { notifyDuplicate: true })}
                      className={`px-3 py-1 font-bold text-[11px] transition shrink-0 ${
                        isLogged
                          ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/70'
                          : 'bg-cyber-cyan text-black hover:bg-cyan-300'
                      }`}
                    >
                      {isLogged ? '✓ LOGGED' : 'LOG CLUE'}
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
