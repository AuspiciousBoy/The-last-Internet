import React, { useState } from 'react';
import { MapPin, Radio, Crosshair, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';

export default function MapsSite() {
  const { mystery, difficulty, mapNodeUnlocked, setMapNodeUnlocked, addClue, showToast } = useGame();
  const [coordsInput, setCoordsInput] = useState('');
  const [selectedNode, setSelectedNode] = useState(mystery.mapData.nodes[0]);
  const [searchFeedback, setSearchFeedback] = useState(null);

  const handleSearchCoords = async (e) => {
    e?.preventDefault();
    setSearchFeedback(null);
    sfx.playClick();

    const cleanInput = coordsInput.replace(/\s+/g, '').toLowerCase();
    const targetClean = mystery.vault.coords.replace(/\s+/g, '').toLowerCase();

    try {
      const res = await fetch('/api/verify-clue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'maps-coords',
          seed: mystery.seed,
          difficulty: difficulty.id,
          payload: { coords: coordsInput }
        })
      });
      const data = await res.json();

      if (data.success || cleanInput.includes(targetClean)) {
        sfx.playAccessGranted();
        setMapNodeUnlocked(true);
        addClue(mystery.mapData.clueEarnedOnDiscover);
        const vaultNode = mystery.mapData.nodes.find(n => n.id === 'vault-node');
        setSelectedNode(vaultNode);
        setSearchFeedback({ success: true, text: data.success ? data.message : `Satellite lock acquired: ${mystery.vault.name} synchronized.` });
        showToast(`SATELLITE LOCK: ${mystery.vault.name} acquired!`);
        return;
      } else {
        sfx.playAccessDenied();
        setSearchFeedback({ success: false, text: data.message });
      }
    } catch (err) {
      if (cleanInput.includes(targetClean)) {
        sfx.playAccessGranted();
        setMapNodeUnlocked(true);
        addClue(mystery.mapData.clueEarnedOnDiscover);
        const vaultNode = mystery.mapData.nodes.find(n => n.id === 'vault-node');
        setSelectedNode(vaultNode);
        setSearchFeedback({ success: true, text: `Satellite lock acquired: ${mystery.vault.name} synchronized.` });
        showToast(`SATELLITE LOCK: ${mystery.vault.name} acquired!`);
      } else {
        sfx.playAccessDenied();
        setSearchFeedback({ success: false, text: "No active carrier wave or relay found at these coordinates." });
      }
    }
  };

  const visibleNodes = mystery.mapData.nodes.filter(n => !n.secret || mapNodeUnlocked);

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono">
      {/* Sidebar */}
      <div className="w-full md:w-80 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0">
        <div className="p-3.5 border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-cyber-cyan animate-pulse" />
            <span className="font-bold text-white text-xs">
              MAPS<span className="text-cyber-cyan">.NET</span>
            </span>
          </div>
          <span className="px-2 py-0.5 text-[9px] bg-amber-950/70 border border-amber-500/50 text-amber-300">
            RADAR_ACTIVE
          </span>
        </div>

        {/* Coordinate Input Form */}
        <div className="p-3.5 border-b border-cyber-border bg-[#070d1c]">
          <label className="block text-[10px] text-cyber-cyan mb-1.5 flex items-center font-bold">
            <Crosshair className="w-3.5 h-3.5 mr-1" />
            TRIANGULATE_COORDINATES
          </label>
          <form onSubmit={handleSearchCoords} className="space-y-2">
            <div className="flex space-x-1">
              <input
                type="text"
                value={coordsInput}
                onChange={(e) => setCoordsInput(e.target.value)}
                placeholder={`e.g. ${mystery.vault.coords}`}
                className="flex-1 bg-[#03060c] border border-cyber-border focus:border-cyber-cyan px-2.5 py-1.5 text-xs text-white focus:outline-none"
              />
              <button
                type="submit"
                className="bg-cyber-cyan hover:bg-cyan-400 text-black px-3 py-1.5 text-xs font-bold transition shrink-0"
              >
                LOCK
              </button>
            </div>
            {searchFeedback && (
              <p className={`text-[10px] mt-1 ${searchFeedback.success ? 'text-emerald-400' : 'text-red-400'}`}>
                {searchFeedback.text}
              </p>
            )}
            
            {difficulty.allowQuickFill && (
              <button
                type="button"
                onClick={() => setCoordsInput(mystery.vault.coords)}
                className="text-[10px] text-slate-400 hover:text-cyber-cyan underline block mt-1"
              >
                [PASTE_COORDS: {mystery.vault.coords}]
              </button>
            )}
          </form>
        </div>

        {/* Nodes list */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          <div className="text-[10px] text-slate-500 px-2 py-1 uppercase">
            BACKBONE_NODES ({visibleNodes.length})
          </div>
          {visibleNodes.map(node => {
            const isSelected = selectedNode?.id === node.id;
            const isVault = node.id === 'vault-node';
            return (
              <div
                key={node.id}
                onClick={() => { sfx.playClick(); setSelectedNode(node); }}
                className={`p-2.5 border cursor-pointer transition ${
                  isSelected
                    ? isVault
                      ? 'bg-[#0b201c] border-emerald-400 text-emerald-200'
                      : 'bg-[#0c1830] border-cyber-cyan text-white'
                    : 'bg-[#060b16] border-cyber-border/70 hover:border-slate-500 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className={isVault ? "text-emerald-400 font-bold" : "text-cyber-cyan"}>
                    {node.region}
                  </span>
                  <span className={`px-1 text-[9px] border ${node.status.includes('STANDBY') ? 'bg-emerald-950 border-emerald-500/40 text-emerald-300' : 'bg-red-950 border-red-500/40 text-red-400'}`}>
                    {node.status}
                  </span>
                </div>
                <div className="text-xs font-bold leading-tight mb-1 font-sans">{node.name}</div>
                <div className="text-[10px] text-slate-500 flex items-center justify-between">
                  <span>{node.coords}</span>
                  <span>PING: {node.ping}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Map Visualizer */}
      <div className="flex-1 flex flex-col p-5 bg-[#03060d]/90 relative overflow-hidden">
        <div className="flex items-center justify-between z-10 mb-3 bg-[#060c18] p-2.5 border border-cyber-border">
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400">DOWNLINK:</span>
            <span className="text-emerald-400 font-bold flex items-center">
              <Zap className="w-3.5 h-3.5 mr-1" /> ORBITAL_MESH_ACTIVE
            </span>
          </div>
          <div className="text-[11px] text-slate-400">
            RES: {difficulty.id.toUpperCase()}
          </div>
        </div>

        {/* Interactive World Grid SVG */}
        <div className="flex-1 relative border border-cyber-border bg-[#040914] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 tactical-grid" />
          
          <svg className="w-full h-full max-h-[500px] select-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M15,25 Q25,20 35,30 Q40,45 35,65 Q30,80 32,85 M45,20 Q55,20 60,35 Q65,55 58,75 M70,25 Q85,25 90,40 Q92,60 85,80"
              fill="none"
              stroke="#1b2842"
              strokeWidth="1.5"
              strokeDasharray="2,2"
            />

            <line x1="26" y1="38" x2="48" y2="35" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.6" />
            <line x1="48" y1="35" x2="78" y2="42" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.6" />
            <line x1="33" y1="72" x2="26" y2="38" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.6" />

            {mapNodeUnlocked && (
              <line x1="48" y1="35" x2={mystery.vault.x} y2={mystery.vault.y} stroke="#10b981" strokeWidth="1" strokeDasharray="1,1" className="animate-pulse" />
            )}

            {visibleNodes.map((n) => {
              const isSel = selectedNode?.id === n.id;
              const isVault = n.id === 'vault-node';
              return (
                <g key={n.id} onClick={() => { sfx.playClick(); setSelectedNode(n); }} className="cursor-pointer">
                  {isSel && (
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="4"
                      fill="none"
                      stroke={isVault ? "#10b981" : "#06b6d4"}
                      strokeWidth="0.5"
                      className="animate-ping"
                    />
                  )}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={isSel ? "2.5" : "1.8"}
                    fill={isVault ? "#10b981" : (n.status.includes('STANDBY') ? "#06b6d4" : "#ef4444")}
                    stroke="#0B0F19"
                    strokeWidth="0.6"
                  />
                  <text
                    x={n.x + 2.5}
                    y={n.y + 1}
                    fill={isSel ? "#ffffff" : "#94a3b8"}
                    fontSize="2.5"
                    fontFamily="monospace"
                    className="font-bold"
                  >
                    {n.name.split('(')[0].trim()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details Box */}
        {selectedNode && (
          <div className="mt-3 p-4 bg-[#070d1c] border border-cyber-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-cyber-cyan" />
                <h3 className="text-sm font-bold text-white font-sans">{selectedNode.name}</h3>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-bold border ${
                selectedNode.id === 'vault-node' ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50' : 'bg-red-950 text-red-300 border-red-500/50'
              }`}>
                {selectedNode.status}
              </span>
            </div>
            <p className="text-xs text-slate-300 mb-2 font-sans">{selectedNode.notes}</p>
            <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-400 border-t border-cyber-border/50 pt-2">
              <div>COORDS: <span className="text-white">{selectedNode.coords}</span></div>
              <div>REGION: <span className="text-white">{selectedNode.region}</span></div>
              <div>PING: <span className="text-white">{selectedNode.ping}</span></div>
            </div>

            {selectedNode.id === 'vault-node' && (
              <div className="mt-3 p-2.5 bg-emerald-950/60 border border-emerald-500/60 flex items-center justify-between">
                <div>
                  <span className="text-emerald-400 font-bold text-xs block">MASTER_DOSSIER_KEY:</span>
                  <span className="text-white text-xs font-bold">{mystery.dossierKey}</span>
                </div>
                <button
                  onClick={() => addClue(mystery.mapData.clueEarnedOnDiscover)}
                  className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition"
                >
                  SAVE CLUE
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
