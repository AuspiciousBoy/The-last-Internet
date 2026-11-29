import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Radio,
  Crosshair,
  Zap,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Copy,
  Check,
  HelpCircle,
  ArrowRight,
  Compass,
  Eye,
  Globe,
  Layers
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { sfx } from '../../utils/soundFX';
import { isSelectingInside } from '../../utils/selectionGuard';
import RelayGlobe3D from '../visuals/RelayGlobe3D';

// Convert "lat, lon" string to Equirectangular SVG coordinates in a 1000x500 viewBox
function coordsToSvg(coordsStr) {
  if (!coordsStr) return { x: 500, y: 250 };
  const parts = coordsStr.split(',').map((s) => parseFloat(s.trim()));
  if (parts.length !== 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
    return { x: 500, y: 250 };
  }
  const [lat, lon] = parts;
  const x = ((lon + 180) / 360) * 1000;
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

// Normalize coordinate input so beginners can paste with spaces, degree symbols, or missing comma
function normalizeCoordsInput(raw, fallbackTarget) {
  if (!raw) return '';
  const cleaned = raw
    .replace(/[°]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const nums = cleaned.match(/-?\d+(?:\.\d+)?/g);
  if (nums && nums.length === 2) {
    // Check if the two numbers match the target lat & lon numerically
    const [inLat, inLon] = nums.map(Number);
    const targetNums = fallbackTarget.match(/-?\d+(?:\.\d+)?/g)?.map(Number);
    if (
      targetNums &&
      targetNums.length === 2 &&
      Math.abs(inLat - targetNums[0]) < 0.01 &&
      Math.abs(inLon - targetNums[1]) < 0.01
    ) {
      return fallbackTarget;
    }
    return `${nums[0]}, ${nums[1]}`;
  }
  return raw;
}

// High-detail Equirectangular continent polygons (1000 x 500)
const CONTINENT_PATHS = [
  // North & Central America
  'M 42,69 L 67,53 L 105,53 L 139,56 L 188,48 L 236,47 L 265,62 L 283,75 L 308,78 L 344,103 L 330,118 L 314,125 L 294,139 L 289,147 L 278,181 L 268,176 L 264,164 L 253,167 L 231,178 L 235,196 L 258,192 L 265,204 L 278,225 L 266,227 L 242,208 L 214,196 L 194,186 L 200,174 L 185,165 L 167,156 L 156,117 L 136,102 L 122,89 L 95,86 L 70,96 L 50,97 L 42,84 Z',
  // Greenland
  'M 353,56 L 311,33 L 352,18 L 403,22 L 444,39 L 425,58 L 378,83 Z',
  // Iceland
  'M 433,67 L 461,67 L 456,75 L 436,74 Z',
  // Svalbard
  'M 531,28 L 567,28 L 561,38 L 538,36 Z',
  // South America
  'M 278,225 L 292,222 L 328,222 L 361,250 L 403,267 L 398,290 L 378,314 L 356,336 L 339,347 L 325,375 L 311,400 L 298,395 L 294,367 L 297,328 L 286,283 L 275,256 Z',
  // UK & Ireland
  'M 484,109 L 489,88 L 502,92 L 504,108 L 492,112 Z',
  'M 472,104 L 480,98 L 482,107 L 474,109 Z',
  // Continental Europe & Scandinavia
  'M 475,131 L 483,150 L 499,147 L 506,136 L 526,134 L 533,125 L 544,144 L 552,141 L 546,127 L 561,147 L 574,142 L 578,131 L 598,128 L 615,120 L 610,92 L 595,62 L 589,58 L 572,53 L 550,60 L 533,69 L 514,86 L 524,96 L 538,94 L 546,72 L 561,83 L 550,100 L 525,92 L 506,114 L 497,128 Z',
  // Africa
  'M 483,153 L 514,151 L 528,161 L 556,161 L 589,164 L 606,194 L 622,211 L 642,217 L 626,242 L 614,256 L 608,284 L 600,300 L 584,326 L 556,344 L 542,334 L 536,306 L 532,272 L 525,239 L 504,236 L 481,236 L 464,228 L 453,208 L 464,182 Z',
  // Madagascar
  'M 636,286 L 642,292 L 631,319 L 622,317 L 626,298 Z',
  // Asia (Middle East, India, East Asia, Siberia)
  'M 581,136 L 615,120 L 635,88 L 656,64 L 681,56 L 735,52 L 792,39 L 845,45 L 895,52 L 958,58 L 997,67 L 972,82 L 942,88 L 936,106 L 918,108 L 902,98 L 884,116 L 867,131 L 858,153 L 845,146 L 839,164 L 825,186 L 803,217 L 789,246 L 778,242 L 772,222 L 758,205 L 750,189 L 732,202 L 715,228 L 700,204 L 686,184 L 672,181 L 650,174 L 636,169 L 664,189 L 648,208 L 622,214 L 606,190 L 597,161 L 580,149 Z',
  // Japan
  'M 864,161 L 878,152 L 888,151 L 895,138 L 902,130 L 894,124 L 884,138 L 872,150 Z',
  // Maritime SE Asia (Sumatra, Borneo, Philippines)
  'M 776,248 L 800,264 L 796,271 L 772,255 Z',
  'M 812,244 L 830,242 L 832,262 L 814,264 Z',
  'M 836,204 L 846,204 L 848,224 L 838,224 Z',
  // Australia
  'M 819,339 L 817,311 L 836,294 L 864,283 L 880,292 L 894,281 L 912,302 L 925,325 L 919,344 L 903,356 L 878,342 L 846,342 Z',
  // New Zealand
  'M 976,342 L 986,348 L 969,378 L 960,374 Z',
  // Antarctica
  'M 0,446 L 120,442 L 220,455 L 320,438 L 430,445 L 550,440 L 680,444 L 800,446 L 910,452 L 968,468 L 1000,454 L 1000,500 L 0,500 Z'
];

export default function MapsSite() {
  const {
    mystery,
    difficulty,
    mapNodeUnlocked,
    setMapNodeUnlocked,
    addClue,
    discoveredClues,
    navigateTo,
    showToast
  } = useGame();

  const [coordsInput, setCoordsInput] = useState('');
  const [selectedNode, setSelectedNode] = useState(mystery.mapData.nodes[0]);
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [searchFeedback, setSearchFeedback] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [viewMode, setViewMode] = useState('3d');
  const [focusTrigger, setFocusTrigger] = useState(0);

  // Zoom & Pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  useEffect(() => {
    setSelectedNode(mystery.mapData.nodes[0]);
    setCoordsInput('');
    setSearchFeedback(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [mystery.seed]);

  const discoveredCoordClue = discoveredClues.find((c) => c.id === 'clue_coordinates');
  const dossierClue = mystery.mapData.clueEarnedOnDiscover;
  const isDossierLogged = discoveredClues.some((c) => c.id === dossierClue.id);

  const visibleNodes = mystery.mapData.nodes.filter((n) => !n.secret || mapNodeUnlocked);

  // Precompute SVG positions from real geographic coordinates
  const nodePositions = {};
  mystery.mapData.nodes.forEach((n) => {
    nodePositions[n.id] = coordsToSvg(n.coords);
  });

  const handleSearchCoords = async (e) => {
    e?.preventDefault();
    setSearchFeedback(null);
    sfx.playClick();

    const normalized = normalizeCoordsInput(coordsInput, mystery.vault.coords);
    const cleanInput = normalized.replace(/\s+/g, '').toLowerCase();
    const targetClean = mystery.vault.coords.replace(/\s+/g, '').toLowerCase();

    if (!cleanInput) {
      sfx.playAccessDenied();
      setSearchFeedback({
        success: false,
        text: `Enter coordinates in "lat, lon" format (e.g. ${mystery.vault.coords}).`
      });
      return;
    }

    try {
      const res = await fetch('/api/verify-clue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'maps-coords',
          seed: mystery.seed,
          difficulty: difficulty.id,
          payload: { coords: normalized }
        })
      });
      const data = await res.json();

      if (data.success || cleanInput.includes(targetClean)) {
        sfx.playAccessGranted();
        setMapNodeUnlocked(true);
        addClue(mystery.mapData.clueEarnedOnDiscover);
        const vaultNode = mystery.mapData.nodes.find((n) => n.id === 'vault-node');
        setSelectedNode(vaultNode);
        setSearchFeedback({
          success: true,
          text: data.success
            ? data.message
            : `Satellite lock acquired: ${mystery.vault.name} synchronized.`
        });
        showToast(`SATELLITE LOCK: ${mystery.vault.name} acquired!`);
        return;
      } else {
        sfx.playAccessDenied();
        setSearchFeedback({ success: false, text: data.message });
      }
    } catch {
      if (cleanInput.includes(targetClean)) {
        sfx.playAccessGranted();
        setMapNodeUnlocked(true);
        addClue(mystery.mapData.clueEarnedOnDiscover);
        const vaultNode = mystery.mapData.nodes.find((n) => n.id === 'vault-node');
        setSelectedNode(vaultNode);
        setSearchFeedback({
          success: true,
          text: `Satellite lock acquired: ${mystery.vault.name} synchronized.`
        });
        showToast(`SATELLITE LOCK: ${mystery.vault.name} acquired!`);
      } else {
        sfx.playAccessDenied();
        setSearchFeedback({
          success: false,
          text: 'No active carrier wave or relay found at these coordinates. Check mail.net Sent mail.'
        });
      }
    }
  };

  const handleCopyText = async (text, keyName) => {
    sfx.playClick();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(keyName);
      showToast(`COPIED TO CLIPBOARD: ${text}`);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      showToast(`Select and press Ctrl+C: ${text}`);
    }
  };

  const handleZoomIn = () => {
    sfx.playClick();
    setZoom((z) => Math.min(2.8, +(z + 0.35).toFixed(2)));
  };

  const handleZoomOut = () => {
    sfx.playClick();
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.35).toFixed(2));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetView = () => {
    sfx.playClick();
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleFocusNode = (node) => {
    if (!node) return;
    sfx.playClick();
    setSelectedNode(node);
    setFocusTrigger((f) => f + 1);
    const pos = nodePositions[node.id] || { x: 500, y: 250 };
    const targetZoom = 1.8;
    setZoom(targetZoom);
    // Center the node in the 1000x500 frame
    setPan({
      x: Math.max(-350, Math.min(350, (500 - pos.x) * 0.85)),
      y: Math.max(-180, Math.min(180, (250 - pos.y) * 0.85))
    });
  };

  const handleMapWheel = (e) => {
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom((z) => {
      const next = Math.max(1, Math.min(2.8, +(z + delta).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleMouseDown = (e) => {
    if (e.target.closest('button') || e.target.closest('[data-map-node="true"]')) return;
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: Math.max(-380, Math.min(380, dragStartRef.current.panX + dx)),
      y: Math.max(-200, Math.min(200, dragStartRef.current.panY + dy))
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const p1 = nodePositions['node-1'] || { x: 524, y: 111 }; // Europe
  const p2 = nodePositions['node-2'] || { x: 888, y: 151 }; // Tokyo
  const p3 = nodePositions['node-3'] || { x: 285, y: 142 }; // Ashburn
  const p4 = nodePositions['node-4'] || { x: 370, y: 315 }; // Sao Paulo
  const p5 = nodePositions['node-5'] || { x: 920, y: 344 }; // Sydney
  const pVault = nodePositions['vault-node'];

  const hoveredNode = visibleNodes.find((n) => n.id === hoveredNodeId);

  return (
    <div className="h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-y-auto md:overflow-hidden font-mono">
      {/* Left Sidebar: Triangulation & Node Directory */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-800 bg-[#060b16]/95 flex flex-col shrink-0">
        <div className="px-3.5 py-2.5 md:p-3.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-cyber-cyan animate-pulse" />
            <span className="font-bold text-white text-xs">
              MAPS<span className="text-cyber-cyan">.NET</span>
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[9px] bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold">
            GIS_RADAR_V2
          </span>
        </div>

        {/* Coordinate Input Form */}
        <div className="p-3.5 border-b border-slate-800 bg-[#080f1e]">
          <label className="block text-[10px] text-cyber-cyan mb-1 flex items-center font-bold">
            <Crosshair className="w-3.5 h-3.5 mr-1" />
            TRIANGULATE_COORDINATES (LAT, LON)
          </label>
          <p className="text-[11px] text-slate-400 font-sans mb-2">
            Enter vault coordinates from <span className="text-cyan-300">mail.net</span> or <span className="text-cyan-300">forum.net</span> to reveal the hidden node.
          </p>

          <form onSubmit={handleSearchCoords} className="space-y-2">
            <div className="flex space-x-1.5">
              <input
                type="text"
                value={coordsInput}
                onChange={(e) => setCoordsInput(e.target.value)}
                placeholder="e.g. 78.2232, 15.6267"
                className="flex-1 min-w-0 bg-[#03060c] border border-slate-700 focus:border-cyber-cyan rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
              />
              <button
                type="submit"
                className="bg-cyber-cyan hover:bg-cyan-400 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0"
              >
                LOCK
              </button>
            </div>

            {searchFeedback && (
              <p className={`text-[11px] mt-1 font-sans ${searchFeedback.success ? 'text-emerald-400' : 'text-red-400'}`}>
                {searchFeedback.text}
              </p>
            )}

            {/* Beginner Helper: Fill from Locker if discovered, or Quick-Fill in Easy mode, or link to Mail */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {(discoveredCoordClue || difficulty.allowQuickFill) ? (
                <button
                  type="button"
                  onClick={() => {
                    sfx.playClick();
                    setCoordsInput(mystery.vault.coords);
                  }}
                  className="text-[10px] px-2.5 py-1 rounded-lg bg-cyan-950/70 hover:bg-cyber-cyan hover:text-black border border-cyber-cyan/50 text-cyan-300 font-bold transition"
                >
                  {discoveredCoordClue ? 'FILL DISCOVERED COORDS' : `AUTO-FILL: ${mystery.vault.coords}`}
                </button>
              ) : (
                <div className="flex items-center gap-2 text-[10px]">
                  <button
                    type="button"
                    onClick={() => navigateTo('https://mail.net')}
                    className="text-amber-300 hover:text-amber-200 underline"
                  >
                    Find in mail.net →
                  </button>
                  <span className="text-slate-600">|</span>
                  <button
                    type="button"
                    onClick={() => navigateTo('https://forum.net/thread/702')}
                    className="text-cyan-300 hover:text-cyan-200 underline"
                  >
                    forum #702 →
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Nodes list (Horizontal cards on mobile, vertical list on md+) */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-y-auto p-2.5 gap-2 md:gap-0 md:space-y-1.5 no-scrollbar md:flex-1">
          <div className="hidden md:flex text-[10px] text-slate-400 px-2 py-1 uppercase items-center justify-between">
            <span>GLOBAL_BACKBONE_NODES ({visibleNodes.length})</span>
            <span className="text-[9px] text-slate-500">CLICK TO INSPECT</span>
          </div>
          {visibleNodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isVault = node.id === 'vault-node';
            return (
              <div
                key={node.id}
                onClick={(e) => {
                  if (isSelectingInside(e.currentTarget)) return;
                  sfx.playClick();
                  setSelectedNode(node);
                }}
                className={`min-w-[205px] max-w-[230px] md:max-w-none md:min-w-0 shrink-0 p-2.5 rounded-xl border cursor-pointer transition ${
                  isSelected
                    ? isVault
                      ? 'bg-[#0b201c] border-emerald-400 text-emerald-200'
                      : 'bg-[#0c1830] border-cyber-cyan text-white'
                    : 'bg-[#0a1222]/80 border-slate-800 hover:border-slate-500 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] mb-1 gap-1">
                  <span className={`truncate ${isVault ? 'text-emerald-400 font-bold' : 'text-cyber-cyan font-semibold'}`}>
                    {node.region}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold border shrink-0 ${
                      node.status.includes('STANDBY')
                        ? 'bg-emerald-950 border-emerald-500/50 text-emerald-300'
                        : 'bg-red-950/90 border-red-500/50 text-red-300'
                    }`}
                  >
                    {node.status}
                  </span>
                </div>
                <div className="text-xs font-bold leading-tight mb-1 font-sans truncate">{node.name}</div>
                <div className="text-[10px] text-slate-400 flex items-center justify-between">
                  <span>{node.coords}</span>
                  <span>PING: {node.ping}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Map Visualizer */}
      <div className="flex-1 flex flex-col p-3 sm:p-4 bg-[#050a14]/95 relative md:overflow-y-auto">
        {/* Top Telemetry & View Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 z-10 mb-2.5 bg-[#0a1324] px-3.5 py-2 rounded-xl border border-cyan-500/30">
          <div className="flex items-center space-x-3 text-xs">
            <span className="text-emerald-400 font-bold flex items-center">
              <Zap className="w-3.5 h-3.5 mr-1.5" /> Orbital Mesh Active
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="hidden sm:inline text-[11px] text-cyan-300">
              {mapNodeUnlocked ? 'Vault Beacon Locked' : `${visibleNodes.length} Hubs Tracked`}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* 3D Globe / 2D Map Segmented Toggle */}
            <div className="flex items-center p-0.5 rounded-lg bg-[#040812] border border-slate-700/80">
              <button
                type="button"
                onClick={() => { sfx.playClick(); setViewMode('3d'); }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center space-x-1 transition ${
                  viewMode === '3d'
                    ? 'bg-cyber-cyan text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span>3D Globe</span>
              </button>
              <button
                type="button"
                onClick={() => { sfx.playClick(); setViewMode('2d'); }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center space-x-1 transition ${
                  viewMode === '2d'
                    ? 'bg-cyber-cyan text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>2D Map</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => { sfx.playClick(); setShowGuide((g) => !g); }}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium flex items-center space-x-1 transition ${
                showGuide
                  ? 'bg-cyan-500/15 border-cyber-cyan text-cyan-200'
                  : 'bg-[#040812] border-slate-700 text-slate-300 hover:border-cyber-cyan'
              }`}
            >
              <HelpCircle className="w-3 h-3" />
              <span>{showGuide ? 'Hide Guide' : 'Guide'}</span>
            </button>

            {viewMode === '2d' && (
              <div className="flex items-center rounded-lg border border-slate-700 bg-[#040812]">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white transition"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-[10px] text-cyan-300 font-bold border-x border-slate-700">
                  {zoom.toFixed(1)}x
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white transition"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  className="p-1.5 border-l border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white transition"
                  title="Reset Map View"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Beginner Friendly Quick Guide Banner */}
        {showGuide && (
          <div className="mb-2.5 px-3.5 py-2 rounded-xl bg-[#081529] border border-cyan-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2 text-slate-200 font-sans">
              <Compass className="w-4 h-4 text-cyber-cyan shrink-0" />
              <span>
                <strong className="text-cyan-300">Quick Guide:</strong> Click any glowing pin on the 3D globe (or 2D map) to inspect a hub.
                To reveal the hidden Cold Vault, enter its <code className="text-amber-300">lat, lon</code> coordinates on the left and press <strong className="text-white">LOCK</strong>.
              </span>
            </div>
          </div>
        )}

        {/* Interactive 3D Globe OR 2D Geographic World Map Container */}
        {viewMode === '3d' ? (
          <div className="h-[320px] sm:h-[380px] md:h-auto md:flex-1 md:min-h-[340px] relative rounded-xl border border-cyan-500/35 bg-radial bg-[#040a16] overflow-hidden flex items-center justify-center shadow-[inset_0_0_60px_rgba(6,182,212,0.1)] shrink-0">
            <RelayGlobe3D
              continentPaths={CONTINENT_PATHS}
              visibleNodes={visibleNodes}
              selectedNode={selectedNode}
              mapNodeUnlocked={mapNodeUnlocked}
              onSelectNode={(node) => setSelectedNode(node)}
              focusTrigger={focusTrigger}
            />
          </div>
        ) : (
        <div
          onWheel={handleMapWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`h-[290px] sm:h-[360px] md:h-auto md:flex-1 md:min-h-[280px] relative rounded-xl border border-cyan-500/35 bg-[#040c1a] overflow-hidden flex items-center justify-center shadow-[inset_0_0_50px_rgba(6,182,212,0.08)] shrink-0 ${
            zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
          }`}
        >
          {/* Ocean Bathymetric Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(14, 116, 144, 0.16) 0%, rgba(4, 12, 26, 0.92) 78%)'
            }}
          />

          <svg
            className="w-full h-full transition-transform duration-150 ease-out"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center'
            }}
            viewBox="0 0 1000 500"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="nodeGlowCyan" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="nodeGlowGreen" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Latitude & Longitude Graticule */}
            <g stroke="#163254" strokeWidth="0.8" opacity="0.65">
              {/* Vertical Meridians every 30 deg */}
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
                const x = (i * 1000) / 12;
                const isPrime = i === 6;
                return (
                  <line
                    key={`lon-${i}`}
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={500}
                    stroke={isPrime ? '#1e4b7a' : '#132b49'}
                    strokeDasharray={isPrime ? 'none' : '3,4'}
                  />
                );
              })}
              {/* Horizontal Parallels every 30 deg */}
              {[1, 2, 3, 4, 5].map((i) => {
                const y = (i * 500) / 6;
                const isEquator = i === 3;
                return (
                  <line
                    key={`lat-${i}`}
                    x1={0}
                    y1={y}
                    x2={1000}
                    y2={y}
                    stroke={isEquator ? '#235a91' : '#132b49'}
                    strokeDasharray={isEquator ? '6,3' : '3,4'}
                  />
                );
              })}
            </g>

            {/* Degree Coordinate Axis Labels */}
            <g fill="#5b82ab" fontSize="9" fontFamily="monospace">
              <text x="8" y="80">60°N</text>
              <text x="8" y="163">30°N</text>
              <text x="8" y="246">0° EQ</text>
              <text x="8" y="330">30°S</text>
              <text x="8" y="413">60°S</text>
              <text x="170" y="492">120°W</text>
              <text x="336" y="492">60°W</text>
              <text x="504" y="492">0°</text>
              <text x="670" y="492">60°E</text>
              <text x="836" y="492">120°E</text>
            </g>

            {/* World Continents */}
            <g>
              {CONTINENT_PATHS.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="#102542"
                  stroke="#38bdf8"
                  strokeOpacity="0.65"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* Severed Subsea Fiber Cable Arcs */}
            <g fill="none" strokeLinecap="round">
              {/* Ashburn <-> Europe */}
              <path
                d={`M ${p3.x},${p3.y} Q ${(p3.x + p1.x) / 2},${Math.min(p3.y, p1.y) - 35} ${p1.x},${p1.y}`}
                stroke="#f87171"
                strokeWidth="1.8"
                strokeDasharray="6,5"
                opacity="0.8"
              />
              {/* Europe <-> Tokyo */}
              <path
                d={`M ${p1.x},${p1.y} Q ${(p1.x + p2.x) / 2},${Math.min(p1.y, p2.y) - 25} ${p2.x},${p2.y}`}
                stroke="#f87171"
                strokeWidth="1.8"
                strokeDasharray="6,5"
                opacity="0.8"
              />
              {/* Ashburn <-> Sao Paulo */}
              <path
                d={`M ${p3.x},${p3.y} Q ${p3.x + 65},${(p3.y + p4.y) / 2} ${p4.x},${p4.y}`}
                stroke="#f87171"
                strokeWidth="1.8"
                strokeDasharray="6,5"
                opacity="0.8"
              />
              {/* Tokyo <-> Sydney */}
              <path
                d={`M ${p2.x},${p2.y} Q ${p2.x + 35},${(p2.y + p5.y) / 2} ${p5.x},${p5.y}`}
                stroke="#f87171"
                strokeWidth="1.8"
                strokeDasharray="6,5"
                opacity="0.8"
              />
            </g>

            {/* Active Emergency Relay Link when Vault Unlocked */}
            {mapNodeUnlocked && pVault && (
              <g>
                <path
                  d={`M ${p1.x},${p1.y} Q ${(p1.x + pVault.x) / 2 - 20},${Math.min(p1.y, pVault.y) - 18} ${pVault.x},${pVault.y}`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="4.5"
                  strokeOpacity="0.25"
                />
                <path
                  d={`M ${p1.x},${p1.y} Q ${(p1.x + pVault.x) / 2 - 20},${Math.min(p1.y, pVault.y) - 18} ${pVault.x},${pVault.y}`}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.2"
                  strokeDasharray="8,6"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="56"
                    to="0"
                    dur="1.6s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            )}

            {/* Map Node Pins + High-Contrast Label Pills */}
            {visibleNodes.map((n) => {
              const pos = nodePositions[n.id] || { x: 500, y: 250 };
              const isSel = selectedNode?.id === n.id;
              const isVault = n.id === 'vault-node';
              const shortName = n.name.split('(')[0].trim();
              const labelWidth = Math.max(78, shortName.length * 6.3 + 16);
              // Keep label inside SVG bounds
              const placeLeft = pos.x > 800;
              const labelX = placeLeft ? pos.x - labelWidth - 12 : pos.x + 12;
              const labelY = pos.y > 450 ? pos.y - 22 : pos.y - 9;

              const pinColor = isVault ? '#10b981' : isSel ? '#06b6d4' : '#ef4444';

              return (
                <g
                  key={n.id}
                  data-map-node="true"
                  onClick={() => {
                    sfx.playClick();
                    setSelectedNode(n);
                  }}
                  onMouseEnter={() => setHoveredNodeId(n.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  className="cursor-pointer"
                >
                  {/* Animated Beacon Halo for Selected or Vault */}
                  {(isSel || isVault) && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="14"
                      fill={pinColor}
                      fillOpacity="0.16"
                      stroke={pinColor}
                      strokeWidth="1.4"
                    >
                      <animate
                        attributeName="r"
                        values="8;18;8"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="stroke-opacity"
                        values="0.9;0.1;0.9"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}

                  {/* Outer Target Ring */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSel ? '8.5' : '6.5'}
                    fill="#040c1a"
                    stroke={pinColor}
                    strokeWidth="2"
                    filter={isVault ? 'url(#nodeGlowGreen)' : 'url(#nodeGlowCyan)'}
                  />

                  {/* Inner Core Dot */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSel ? '4.5' : '3.2'}
                    fill={pinColor}
                  />

                  {/* Readable Pill Label */}
                  <g>
                    <rect
                      x={labelX}
                      y={labelY}
                      width={labelWidth}
                      height="18"
                      rx="3"
                      fill="#040914"
                      fillOpacity="0.9"
                      stroke={isSel ? pinColor : '#1f3656'}
                      strokeWidth={isSel ? '1.3' : '0.9'}
                    />
                    <text
                      x={labelX + 8}
                      y={labelY + 12.5}
                      fill={isSel ? '#ffffff' : isVault ? '#6ee7b7' : '#cbd5e1'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {shortName}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Hover Tooltip Overlay */}
          {hoveredNode && (
            <div className="pointer-events-none absolute top-3 right-3 bg-[#040a16]/95 border border-cyber-cyan/60 px-3 py-2 text-[11px] shadow-xl max-w-[240px]">
              <div className="font-bold text-white font-sans">{hoveredNode.name}</div>
              <div className="text-cyan-300 text-[10px] mt-0.5">{hoveredNode.coords} • {hoveredNode.region}</div>
              <div className={`text-[10px] font-bold mt-0.5 ${hoveredNode.id === 'vault-node' ? 'text-emerald-400' : 'text-red-400'}`}>
                STATUS: {hoveredNode.status}
              </div>
            </div>
          )}

          {/* Map Legend (Bottom-Left) */}
          <div className="absolute bottom-2.5 left-2.5 bg-[#040914]/92 border border-cyber-border px-3 py-2 text-[10px] flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-red-300 inline-block" />
              <span className="text-slate-300">Offline Hub</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan border border-cyan-200 inline-block" />
              <span className="text-slate-300">Selected</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-emerald-200 inline-block" />
              <span className="text-slate-300">Cold Vault Beacon</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-4 border-t-2 border-dashed border-red-400 inline-block" />
              <span className="text-slate-300">Severed Fiber</span>
            </div>
          </div>
        </div>
        )}

        {/* Selected Node Details Box */}
        {selectedNode && (
          <div className="mt-3 p-3.5 rounded-xl bg-[#070f20] border border-slate-800 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center space-x-2">
                <MapPin className={`w-4 h-4 ${selectedNode.id === 'vault-node' ? 'text-emerald-400' : 'text-cyber-cyan'}`} />
                <h3 className="text-sm font-bold text-white font-sans">{selectedNode.name}</h3>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => handleFocusNode(selectedNode)}
                  className="px-2 py-0.5 bg-[#0a162b] hover:bg-cyber-cyan/20 border border-cyber-border hover:border-cyber-cyan text-[10px] text-cyan-300 flex items-center space-x-1 transition"
                  title="Zoom map to this node"
                >
                  <Eye className="w-3 h-3" />
                  <span>FOCUS</span>
                </button>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold border ${
                    selectedNode.id === 'vault-node'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                      : 'bg-red-950 text-red-300 border-red-500/50'
                  }`}
                >
                  {selectedNode.status}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 mb-2.5 font-sans">{selectedNode.notes}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-400 border-t border-cyber-border/50 pt-2">
              <div className="flex items-center space-x-1.5">
                <span>COORDS:</span>
                <span className="text-white font-bold">{selectedNode.coords}</span>
                <button
                  type="button"
                  onClick={() => handleCopyText(selectedNode.coords, 'coords')}
                  className="p-0.5 text-slate-400 hover:text-cyber-cyan transition"
                  title="Copy coordinates"
                >
                  {copiedKey === 'coords' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
              <div>
                REGION: <span className="text-white">{selectedNode.region}</span>
              </div>
              <div>
                PING: <span className="text-white">{selectedNode.ping}</span>
              </div>
            </div>

            {selectedNode.id === 'vault-node' && (
              <div className="mt-3 p-3 bg-emerald-950/60 border border-emerald-500/60 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-emerald-400 font-bold text-[11px] block">
                    MASTER_DOSSIER_KEY UNLOCKED:
                  </span>
                  <span className="text-white text-xs font-bold">{mystery.dossierKey}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addClue(dossierClue, { notifyDuplicate: true })}
                    className={`px-3 py-1.5 font-bold text-xs transition ${
                      isDossierLogged
                        ? 'bg-[#06241d] border border-emerald-400 text-emerald-300 hover:bg-emerald-900/60'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                    }`}
                  >
                    {isDossierLogged ? '✓ CLUE SAVED' : 'SAVE CLUE'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('https://drive.net')}
                    className="px-3 py-1.5 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition flex items-center space-x-1"
                  >
                    <span>OPEN DRIVE.NET</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
