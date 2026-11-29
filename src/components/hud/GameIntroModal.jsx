import React, { useState, useEffect } from 'react';
import { 
  Play, ChevronRight, ChevronLeft, ShieldAlert, Monitor, 
  Terminal, Globe, Search, Mail, Newspaper, MessageSquare, 
  Map, HardDrive, Key, Database, Server, CheckCircle2, X 
} from 'lucide-react';
import { sfx } from '../../utils/soundFX';

export default function GameIntroModal({ isOpen, onClose, onStartInvestigation }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (isOpen) {
      sfx.playGlitch();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const slides = [
    // Slide 1 - Cover (PDF Page 1)
    {
      badge: "WEB GAME HACKATHON · MYSTERY INVESTIGATION",
      title: "THE LAST INTERNET",
      quote: "“When the Internet disappeared, the truth remained online.”",
      description: "The browser is the world. Investigate what survives and discover what happened before the remaining network goes offline.",
      teamInfo: { team: "Team Auspicious", lead: "Team Leader: Achal Mishra" },
      visualType: "browser-preview",
      pageNumber: "01 / 07"
    },
    // Slide 2 - The Premise (PDF Page 2)
    {
      badge: "01 — THE PREMISE",
      title: "Most of the Internet is gone.",
      quote: null,
      description: "Websites are offline. Communication has stopped. Only fragments remain, and nobody knows what caused the collapse.",
      hypotheses: [
        { label: "HYPOTHESIS A", title: "An accident?" },
        { label: "HYPOTHESIS B", title: "An attack?" },
        { label: "HYPOTHESIS C", title: "Something bigger?" }
      ],
      visualType: "network-graph",
      pageNumber: "02 / 07"
    },
    // Slide 3 - Six Services (PDF Page 3)
    {
      badge: "02 — THE BROWSER IS THE GAME",
      title: "Six services. One mystery.",
      quote: null,
      description: "Every website holds a piece of the same mystery.",
      services: [
        { name: "search.net", title: "Search Engine", desc: "Find information and clues", icon: Search },
        { name: "mail.net", title: "Email", desc: "Discover private conversations", icon: Mail },
        { name: "news.net", title: "News", desc: "Reconstruct the events", icon: Newspaper },
        { name: "forum.net", title: "Forum", desc: "Find theories and hidden discussions", icon: MessageSquare },
        { name: "maps.net", title: "Maps", desc: "Locate important places", icon: Map },
        { name: "drive.net", title: "Cloud Drive", desc: "Recover hidden evidence", icon: HardDrive }
      ],
      visualType: "services-grid",
      pageNumber: "03 / 07"
    },
    // Slide 4 - Gameplay Loop (PDF Page 4)
    {
      badge: "03 — GAMEPLAY",
      title: "Search. Connect. Investigate. Solve.",
      quote: null,
      description: "Follow the non-linear breadcrumb trail across dying corporate nodes.",
      steps: [
        { num: "01", title: "SEARCH", desc: "Look up suspicious information" },
        { num: "02", title: "CONNECT", desc: "Link names, dates, locations and events" },
        { num: "03", title: "INVESTIGATE", desc: "Unlock hidden content with clues and passwords" },
        { num: "04", title: "SOLVE", desc: "Reconstruct what really happened" }
      ],
      flow: ["News Article", "Data Center", "Forum User", "Email", "Encrypted File", "Final Evidence"],
      visualType: "gameplay-flow",
      pageNumber: "04 / 07"
    },
    // Slide 5 - Innovation & Architecture (PDF Page 5 & 6)
    {
      badge: "04 — SYSTEM DESIGN & INNOVATION",
      title: "One game. Three layers.",
      quote: null,
      description: "Players uncover the story instead of following a fixed mission.",
      layers: [
        { title: "CLIENT", tech: "React.js game shell", desc: "Six fictional sites inside one simulated browser interface. JavaScript and CSS." },
        { title: "SERVER", tech: "Node.js + Express.js", desc: "REST puzzle engine, clue tracking, player state sync." },
        { title: "DATA", tech: "MongoDB / Memory Fallback", desc: "Site content, clues, linked names, dates and places, player progress." }
      ],
      footerNote: "Player action → clue and puzzle check → content unlocked → progress saved",
      visualType: "system-layers",
      pageNumber: "05 & 06 / 07"
    },
    // Slide 6 - Hackathon Call to Action (PDF Page 7)
    {
      badge: "06 — THE HACKATHON EXPERIENCE",
      title: "CAN YOU FIND THE TRUTH BEFORE THE INTERNET GOES DARK?",
      quote: null,
      description: "One browser. Hundreds of clues. One mystery.",
      tagline: "CONNECTION LOST... RECONNECTING 27%",
      visualType: "terminal-final",
      pageNumber: "07 / 07"
    }
  ];

  const slide = slides[currentSlide];

  const nextSlide = () => {
    sfx.playClick();
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      onStartInvestigation();
    }
  };

  const prevSlide = () => {
    sfx.playClick();
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#060911]/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4 md:p-8 font-mono select-none">
      {/* 3D Glass Cyber Card */}
      <div className="max-w-4xl w-full max-h-[92dvh] min-h-[460px] bg-[#0c1220] border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col relative overflow-hidden">
        
        {/* Top Header Row with Window buttons & Page indicator */}
        <div className="px-4 sm:px-6 py-3 bg-[#080d18] border-b border-cyber-border flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="hidden sm:flex space-x-1.5 shrink-0">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="text-cyber-cyan font-bold tracking-wider text-[10px] sm:text-[11px] truncate">
              {slide.badge}
            </span>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <span className="text-slate-400 text-[11px] font-bold">
              {slide.pageNumber}
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-[#162035] text-slate-400 hover:text-white transition"
              title="Skip Presentation to Game"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Presentation Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-3 tracking-tight font-sans">
              {slide.title}
            </h1>

            {slide.quote && (
              <p className="text-base md:text-lg text-cyber-cyan italic mb-4 font-sans font-medium">
                {slide.quote}
              </p>
            )}

            <p className="text-xs md:text-sm text-slate-300 max-w-2xl leading-relaxed mb-6 font-sans">
              {slide.description}
            </p>

            {/* Slide 1 Visual: Browser Preview Window */}
            {slide.visualType === "browser-preview" && (
              <div className="bg-[#080d19] border border-cyan-500/30 rounded-xl p-4 max-w-lg mb-4">
                <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-cyber-border/60 pb-2 mb-3">
                  <span className="text-cyber-cyan font-mono">https://search.net/?q=what+happened</span>
                  <span className="text-red-400 font-mono">ERR_INTERNET_DISCONNECTED</span>
                </div>
                <div className="text-2xl font-bold font-sans text-white mb-3">No signal.</div>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />search.net</span>
                    <span className="text-amber-400">DEGRADED</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />mail.net</span>
                    <span className="text-amber-400">FRAGMENTED</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />news.net</span>
                    <span className="text-amber-400">FRAGMENTED</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />forum.net</span>
                    <span className="text-emerald-400">1 USER</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />maps.net</span>
                    <span className="text-amber-400">PARTIAL</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />drive.net</span>
                    <span className="text-red-400">LOCKED</span>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-cyber-border/60 text-[10px] text-red-400 text-right">
                  NETWORK SHUTDOWN IN 00:47:12
                </div>
              </div>
            )}

            {/* Slide 2 Visual: Hypotheses & Topology Graph */}
            {slide.visualType === "network-graph" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {slide.hypotheses.map((h, i) => (
                    <div key={i} className="p-4 bg-[#0a1122] border border-cyber-border rounded-xl">
                      <span className="text-[10px] text-cyber-cyan block mb-1 font-mono">{h.label}</span>
                      <h4 className="text-base font-bold text-white font-sans">{h.title}</h4>
                    </div>
                  ))}
                </div>
                {/* SVG Visual of fragmented topology as on PDF page 2 */}
                <div className="p-4 bg-[#080d19] border border-cyber-border rounded-xl flex items-center justify-center">
                  <svg className="w-full h-32" viewBox="0 0 400 120">
                    <line x1="80" y1="60" x2="160" y2="40" stroke="#06b6d4" strokeWidth="2" />
                    <line x1="160" y1="40" x2="240" y2="70" stroke="#06b6d4" strokeWidth="2" />
                    <line x1="240" y1="70" x2="320" y2="50" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="160" y1="40" x2="280" y2="20" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,4" />
                    <circle cx="80" cy="60" r="8" fill="#0c1220" stroke="#06b6d4" strokeWidth="2" />
                    <circle cx="160" cy="40" r="10" fill="#06b6d4" />
                    <circle cx="240" cy="70" r="8" fill="#0c1220" stroke="#06b6d4" strokeWidth="2" />
                    <circle cx="320" cy="50" r="7" fill="#0c1220" stroke="#ef4444" strokeWidth="1.5" />
                    <circle cx="280" cy="20" r="7" fill="#0c1220" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="145" y="65" fill="#06b6d4" fontSize="10" fontFamily="monospace">ONLINE</text>
                    <text x="290" y="38" fill="#ef4444" fontSize="10" fontFamily="monospace">LINK LOST</text>
                  </svg>
                </div>
              </div>
            )}

            {/* Slide 3 Visual: 6 Services Grid */}
            {slide.visualType === "services-grid" && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {slide.services.map((srv, i) => {
                  const Icon = srv.icon;
                  return (
                    <div key={i} className="p-3.5 bg-[#091020] border border-cyber-border hover:border-cyber-cyan/60 rounded-xl transition">
                      <span className="text-[10px] text-cyber-cyan font-mono block mb-1">{srv.name}</span>
                      <h4 className="text-sm font-bold text-white flex items-center font-sans">
                        <Icon className="w-3.5 h-3.5 mr-1.5 text-cyber-cyan" />
                        {srv.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">{srv.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Slide 4 Visual: Gameplay Loop Flow */}
            {slide.visualType === "gameplay-flow" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  {slide.steps.map((st, i) => (
                    <div key={i} className="p-3 bg-[#0a1122] border border-cyber-border rounded-xl">
                      <span className="text-[10px] text-cyber-cyan font-mono block">{st.num}</span>
                      <h4 className="text-xs font-bold text-white font-sans mt-0.5">{st.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 font-sans">{st.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-[#080d19] border border-cyber-border rounded-xl text-center">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-2">
                    EXAMPLE CASE FLOW
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono">
                    {slide.flow.map((item, idx) => (
                      <React.Fragment key={idx}>
                        <span className={`px-2.5 py-1 rounded ${idx === slide.flow.length - 1 ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50 font-bold' : 'bg-[#121c32] text-slate-300'}`}>
                          {item}
                        </span>
                        {idx < slide.flow.length - 1 && (
                          <span className="text-cyber-cyan">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Slide 5 Visual: System Layers */}
            {slide.visualType === "system-layers" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {slide.layers.map((l, i) => (
                    <div key={i} className="p-3.5 bg-[#0a1122] border border-cyber-border rounded-xl">
                      <span className="text-[10px] text-cyber-cyan font-mono block mb-1">{l.title}</span>
                      <h4 className="text-xs font-bold text-white font-sans mb-1">{l.tech}</h4>
                      <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{l.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2.5 bg-[#091020] border-l-2 border-cyber-cyan text-xs text-cyan-200">
                  {slide.footerNote}
                </div>
              </div>
            )}

            {/* Slide 6 Visual: Call to Action */}
            {slide.visualType === "terminal-final" && (
              <div className="p-6 bg-[#080d19] border border-cyan-500/50 rounded-xl text-center space-y-4 max-w-lg mx-auto">
                <div className="text-xl md:text-2xl font-mono font-bold text-cyan-300 tracking-wider animate-pulse">
                  CONNECTION LOST . . .
                </div>
                <div className="w-full bg-[#111c30] h-3 rounded-full overflow-hidden border border-cyber-border">
                  <div className="bg-cyber-cyan h-full w-[27%] rounded-full animate-pulse" />
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Reconnecting... 27% (Emergency satellite bridge active for 47 minutes)
                </p>
              </div>
            )}
          </div>

          {/* Bottom Navigation Buttons */}
          <div className="pt-4 border-t border-cyber-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {slide.teamInfo ? (
              <div className="text-xs text-slate-400 font-mono">
                <span className="text-white font-bold">{slide.teamInfo.team}</span> · {slide.teamInfo.lead}
              </div>
            ) : (
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className={`px-3 py-1.5 rounded-lg border border-cyber-border text-xs flex items-center justify-center space-x-1 ${
                  currentSlide === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#15233c] text-white'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Slide</span>
              </button>
            )}

            <div className="flex flex-wrap gap-2 justify-end">
              <button
                onClick={onStartInvestigation}
                className="px-3.5 sm:px-4 py-2 rounded-lg bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan text-xs font-bold transition"
              >
                Skip to Investigation
              </button>

              <button
                onClick={nextSlide}
                className="px-4 sm:px-5 py-2 rounded-lg bg-cyber-cyan hover:bg-cyan-400 text-black text-xs font-bold transition flex items-center space-x-1.5 shadow-lg shadow-cyan-950/50"
              >
                <span>{currentSlide === slides.length - 1 ? "LAUNCH GAME SHELL" : "Next Slide"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
