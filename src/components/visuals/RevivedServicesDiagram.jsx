import React from 'react';
import { Search, Newspaper, MessageSquare, Mail, Map, HardDrive, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';

export default function RevivedServicesDiagram({ compact = false, onNavigate }) {
  const { navigateTo } = useGame();

  // 6 Services arranged along a smooth Blockly-style sine-wave curve
  const nodes = [
    {
      id: 'search.net',
      label: 'search.net',
      sub: 'Search Engine',
      url: 'https://search.net',
      icon: Search,
      x: 9,
      y: 26,
      color: '#06b6d4',
    },
    {
      id: 'news.net',
      label: 'news.net',
      sub: 'News Wire',
      url: 'https://news.net/blackout-report',
      icon: Newspaper,
      x: 25,
      y: 62,
      color: '#10b981',
    },
    {
      id: 'forum.net',
      label: 'forum.net',
      sub: 'Tech Forum',
      url: 'https://forum.net/thread/404',
      icon: MessageSquare,
      x: 42,
      y: 78,
      color: '#38bdf8',
    },
    {
      id: 'mail.net',
      label: 'mail.net',
      sub: 'Webmail',
      url: 'https://mail.net',
      icon: Mail,
      x: 58,
      y: 50,
      color: '#34d399',
    },
    {
      id: 'maps.net',
      label: 'maps.net',
      sub: 'Relay Maps',
      url: 'https://maps.net',
      icon: Map,
      x: 75,
      y: 26,
      color: '#22d3ee',
    },
    {
      id: 'drive.net',
      label: 'drive.net',
      sub: 'Cloud Drive',
      url: 'https://drive.net',
      icon: HardDrive,
      x: 91,
      y: 66,
      color: '#10b981',
    },
  ];

  // Smooth cubic bezier path passing through all 6 node centers (in 0..1000 x 0..320 viewBox)
  const pathD =
    'M 90 83 C 150 83, 180 198, 250 198 C 320 198, 350 250, 420 250 C 490 250, 520 160, 580 160 C 640 160, 680 83, 750 83 C 820 83, 850 211, 910 211';

  const handleNodeClick = (url) => {
    sfx.playClick();
    navigateTo(url);
    if (onNavigate) onNavigate();
  };

  return (
    <div className="w-full bg-[#03060d] border border-emerald-500/40 p-4 font-mono relative overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2 text-[11px] text-emerald-400 font-bold tracking-widest uppercase">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>NETWORK_REVIVAL_PATH // ALL 6 SERVICES RESTORED</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 font-bold">
          100% ONLINE
        </span>
      </div>

      {/* Curved Node Path Container */}
      <div className={`relative w-full ${compact ? 'h-48' : 'h-64 sm:h-72'} select-text`}>
        {/* Connecting Curve + Segmented Rings SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 320"
          preserveAspectRatio="none"
        >
          {/* Outer glow track */}
          <path
            d={pathD}
            fill="none"
            stroke="rgba(16, 185, 129, 0.18)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Core solid track */}
          <path
            d={pathD}
            fill="none"
            stroke="#1e293b"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Animated data pulse flowing through revived services */}
          <path
            d={pathD}
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeDasharray="16 14"
            strokeLinecap="round"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="120"
              to="0"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </path>
        </svg>

        {/* Interactive Circular Nodes along the curve */}
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleNodeClick(node.url)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none z-10"
              title={`Open ${node.label} (REVIVED)`}
            >
              {/* Circular Node with Segmented Outer Ring (Blockly-style ring) */}
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="#060c18"
                    stroke="#334155"
                    strokeWidth="5"
                    strokeDasharray="36 6"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke={node.color}
                    strokeWidth="3"
                    strokeDasharray="36 6"
                    className="opacity-90 group-hover:opacity-100"
                  />
                </svg>

                <Icon
                  className="w-5 h-5 sm:w-6 sm:h-6 relative z-10 transition-colors"
                  style={{ color: node.color }}
                />

                {/* Online status dot */}
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#03060d] shadow-[0_0_8px_#10b981]" />
              </div>

              {/* Service Label Underneath */}
              <div className="mt-1 px-1.5 py-0.5 bg-[#040812]/90 border border-emerald-500/30 text-center">
                <div className="text-[10px] sm:text-[11px] font-bold text-white group-hover:text-emerald-300 leading-tight">
                  {node.label}
                </div>
                {!compact && (
                  <div className="text-[9px] text-emerald-400 leading-tight hidden sm:block">
                    REVIVED
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
