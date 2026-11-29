import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, MousePointerClick, LocateFixed } from 'lucide-react';
import { sfx } from '../../utils/soundFX';

function latLonToVector3(lat, lon, radius) {
  const phi = ((lon + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function parseCoords(coordsStr) {
  if (!coordsStr) return { lat: 0, lon: 0 };
  const parts = coordsStr.split(',').map((s) => parseFloat(s.trim()));
  if (parts.length !== 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
    return { lat: 0, lon: 0 };
  }
  return { lat: parts[0], lon: parts[1] };
}

function createEarthTexture(continentPaths) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep cyber ocean gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#041022');
  grad.addColorStop(0.5, '#06162e');
  grad.addColorStop(1, '#030c1a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle equirectangular graticule grid
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 12; i++) {
    const x = (i / 12) * 1024;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let j = 1; j < 6; j++) {
    const y = (j / 6) * 512;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Equator accent
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.28)';
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(1024, 256);
  ctx.stroke();

  // Draw Continents scaled from 1000x500 SVG paths to 1024x512
  ctx.save();
  ctx.scale(1024 / 1000, 512 / 500);
  continentPaths.forEach((d) => {
    const path = new Path2D(d);
    ctx.fillStyle = 'rgba(14, 42, 72, 0.92)';
    ctx.fill(path);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.lineWidth = 1.3;
    ctx.stroke(path);
  });
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function RelayGlobe3D({
  continentPaths,
  visibleNodes,
  selectedNode,
  mapNodeUnlocked,
  onSelectNode,
  focusTrigger
}) {
  const mountRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [webglError, setWebglError] = useState(false);

  const onSelectRef = useRef(onSelectNode);
  onSelectRef.current = onSelectNode;

  // Store target rotation ref so external node selection can spin globe smoothly
  const targetRotRef = useRef({ x: 0.35, y: 0.5, autoSpin: true });

  // Spin globe smoothly toward selected node when focusTrigger or selectedNode changes
  useEffect(() => {
    if (!selectedNode) return;
    const { lat, lon } = parseCoords(selectedNode.coords);
    // Align selected (lat, lon) toward camera (+Z)
    const phi = ((lon + 180) * Math.PI) / 180;
    targetRotRef.current.y = Math.PI / 2 - phi;
    targetRotRef.current.x = Math.max(-0.9, Math.min(0.9, (lat * Math.PI) / 180 * 0.7));
    targetRotRef.current.autoSpin = false;
  }, [selectedNode?.id, focusTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    const initialAspect = width / height;
    const defaultZoom = initialAspect < 1.15 ? 8.6 : 7.2;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, initialAspect, 0.1, 100);
    camera.position.set(0, 0.3, defaultZoom);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.85));
    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    dirLight.position.set(5, 4, 6);
    scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(0x10b981, 0.8);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    // Globe Pivot Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const GLOBE_RADIUS = 2.25;

    // 1. Textured Earth Sphere
    const earthTexture = createEarthTexture(continentPaths);
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 48, 36);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.55,
      metalness: 0.25,
      emissive: new THREE.Color(0x04182c),
      emissiveIntensity: 0.35
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Outer Atmospheric Wireframe / Glow Ring
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.035, 32, 24);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: mapNodeUnlocked ? 0x10b981 : 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    globeGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Equatorial Orbital Halo
    const orbitRingGeo = new THREE.TorusGeometry(GLOBE_RADIUS * 1.32, 0.012, 8, 96);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: mapNodeUnlocked ? 0x10b981 : 0x06b6d4,
      transparent: true,
      opacity: 0.35
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2.3;
    orbitRing.rotation.y = 0.25;
    globeGroup.add(orbitRing);

    // 3. 3D Orbiting Relay Satellite
    const satGroup = new THREE.Group();
    const satBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.1, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
    );
    satGroup.add(satBody);
    const panelGeo = new THREE.BoxGeometry(0.42, 0.015, 0.12);
    const panelMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      metalness: 0.6
    });
    const solarPanels = new THREE.Mesh(panelGeo, panelMat);
    satGroup.add(solarPanels);
    const dish = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.08, 12),
      new THREE.MeshBasicMaterial({ color: mapNodeUnlocked ? 0x10b981 : 0xfbbf24 })
    );
    dish.position.y = -0.08;
    satGroup.add(dish);
    globeGroup.add(satGroup);

    // 4. Interactive 3D Node Pins on Globe Surface
    const markerHitTargets = [];
    const pulseRings = [];
    const nodeVecs = [];
    let vaultPos = null;

    visibleNodes.forEach((node) => {
      const { lat, lon } = parseCoords(node.coords);
      const surfacePos = latLonToVector3(lat, lon, GLOBE_RADIUS);
      const normal = surfacePos.clone().normalize();
      nodeVecs.push(surfacePos);

      const isVault = node.id === 'vault-node';
      const isSelected = selectedNode?.id === node.id;
      const isStandby = node.status.includes('STANDBY');
      const colorHex = isVault ? 0x10b981 : isStandby ? 0x34d399 : isSelected ? 0x06b6d4 : 0xef4444;

      if (isVault) vaultPos = surfacePos.clone();

      const pinGroup = new THREE.Group();
      pinGroup.position.copy(surfacePos);
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      // Vertical beacon spike
      const pillarHeight = isVault ? 0.42 : isSelected ? 0.34 : 0.22;
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.025, pillarHeight, 8),
        new THREE.MeshBasicMaterial({ color: colorHex })
      );
      pillar.position.y = pillarHeight / 2;
      pinGroup.add(pillar);

      // Beacon orb head (raycast click target)
      const headRadius = isVault || isSelected ? 0.095 : 0.072;
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(headRadius, 14, 14),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: isSelected || isVault ? 0.9 : 0.55
        })
      );
      head.position.y = pillarHeight;
      head.userData = { node };
      pinGroup.add(head);
      markerHitTargets.push(head);

      // Invisible larger collider for effortless clicking
      const hitSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 10, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitSphere.position.y = pillarHeight * 0.7;
      hitSphere.userData = { node, visualHead: head };
      pinGroup.add(hitSphere);
      markerHitTargets.push(hitSphere);

      // Surface pulse ring
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.08, 0.13, 24),
        new THREE.MeshBasicMaterial({
          color: colorHex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.015;
      ring.userData = { phase: Math.random() * Math.PI * 2 };
      pinGroup.add(ring);
      pulseRings.push(ring);

      globeGroup.add(pinGroup);
    });

    // 5. Curved 3D Mesh Arcs between Hubs
    for (let i = 0; i < nodeVecs.length - 1; i++) {
      const p1 = nodeVecs[i];
      const p2 = nodeVecs[i + 1];
      const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(GLOBE_RADIUS * 1.24);
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
      const arcMat = new THREE.LineBasicMaterial({
        color: mapNodeUnlocked ? 0x10b981 : 0x06b6d4,
        transparent: true,
        opacity: mapNodeUnlocked ? 0.65 : 0.35
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    }

    // 6. Live Triangulation Laser Beam from Satellite to Vault (or Selected Node)
    let laserTarget = vaultPos;
    if (!laserTarget && selectedNode) {
      const { lat, lon } = parseCoords(selectedNode.coords);
      laserTarget = latLonToVector3(lat, lon, GLOBE_RADIUS);
    }
    const laserGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const laserMat = new THREE.LineBasicMaterial({
      color: mapNodeUnlocked ? 0x10b981 : 0xf59e0b,
      transparent: true,
      opacity: mapNodeUnlocked ? 0.9 : 0.45
    });
    const laserLine = new THREE.Line(laserGeo, laserMat);
    if (laserTarget) {
      globeGroup.add(laserLine);
    }

    // Interaction: Drag Orbit, Wheel Zoom, Raycast Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;
    let targetZoom = defaultZoom;
    let currentHoverNodeId = null;

    const updatePointer = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotRef.current.autoSpin = false;
    };

    const onPointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDist += Math.abs(dx) + Math.abs(dy);
        targetRotRef.current.y += dx * 0.008;
        targetRotRef.current.x = Math.max(-1.1, Math.min(1.1, targetRotRef.current.x + dy * 0.007));
        prevX = e.clientX;
        prevY = e.clientY;
        return;
      }

      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(markerHitTargets, false);
      if (hits.length > 0) {
        const node = hits[0].object.userData.node;
        if (currentHoverNodeId !== node.id) {
          currentHoverNodeId = node.id;
          setHoveredNode(node);
        }
        renderer.domElement.style.cursor = 'pointer';
      } else {
        if (currentHoverNodeId) {
          currentHoverNodeId = null;
          setHoveredNode(null);
        }
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e) => {
      if (isDragging && dragDist < 8) {
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(markerHitTargets, false);
        if (hits.length > 0) {
          const node = hits[0].object.userData.node;
          sfx.playClick();
          if (onSelectRef.current) onSelectRef.current(node);
        }
      }
      isDragging = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      targetZoom = Math.max(4.1, Math.min(10.5, targetZoom + e.deltaY * 0.004));
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', onPointerDown);
    domElem.addEventListener('pointermove', onPointerMove);
    domElem.addEventListener('pointerup', onPointerUp);
    domElem.addEventListener('pointerleave', () => {
      isDragging = false;
      currentHoverNodeId = null;
      setHoveredNode(null);
    });
    domElem.addEventListener('wheel', onWheel, { passive: false });

    // Animation Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (targetRotRef.current.autoSpin && !isDragging) {
        targetRotRef.current.y += 0.0022;
      }

      globeGroup.rotation.y += (targetRotRef.current.y - globeGroup.rotation.y) * 0.09;
      globeGroup.rotation.x += (targetRotRef.current.x - globeGroup.rotation.x) * 0.09;
      camera.position.z += (targetZoom - camera.position.z) * 0.1;

      // Move orbiting satellite along tilted orbital plane
      const orbitAngle = t * 0.65;
      const orbitR = GLOBE_RADIUS * 1.32;
      const sx = Math.cos(orbitAngle) * orbitR;
      const sz = Math.sin(orbitAngle) * orbitR;
      const satLocal = new THREE.Vector3(sx, 0, sz).applyEuler(new THREE.Euler(Math.PI / 2.3 - Math.PI / 2, 0.25, 0));
      satGroup.position.copy(satLocal);
      satGroup.lookAt(0, 0, 0);

      if (laserTarget) {
        const positions = laserLine.geometry.attributes.position.array;
        positions[0] = satGroup.position.x;
        positions[1] = satGroup.position.y;
        positions[2] = satGroup.position.z;
        positions[3] = laserTarget.x;
        positions[4] = laserTarget.y;
        positions[5] = laserTarget.z;
        laserLine.geometry.attributes.position.needsUpdate = true;
      }

      // Pulse beacon surface rings
      pulseRings.forEach((ring) => {
        const s = 1 + ((t * 1.2 + ring.userData.phase) % 1) * 1.4;
        ring.scale.set(s, s, 1);
        ring.material.opacity = Math.max(0, 1 - ((t * 1.2 + ring.userData.phase) % 1));
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      const asp = w / h;
      camera.aspect = asp;
      targetZoom = asp < 1.15 ? 8.6 : 7.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('pointerdown', onPointerDown);
      domElem.removeEventListener('pointermove', onPointerMove);
      domElem.removeEventListener('pointerup', onPointerUp);
      domElem.removeEventListener('wheel', onWheel);
      if (container && domElem.parentNode === container) {
        container.removeChild(domElem);
      }
      earthTexture.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [visibleNodes.length, mapNodeUnlocked, selectedNode?.id]);

  if (webglError) {
    return (
      <div className="flex-1 flex items-center justify-center text-xs text-slate-400 p-6">
        WebGL unavailable on this device. Switch to 2D Map View using the toggle above.
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[300px] sm:min-h-[340px] flex items-center justify-center">
      {/* 3D Globe Canvas */}
      <div ref={mountRef} className="w-full h-full min-h-[300px] sm:min-h-[340px] touch-none" />

      {/* Top-Left Hint Pill */}
      <div className="absolute top-2.5 left-2.5 pointer-events-none flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-cyan-500/30 text-[10px] sm:text-[11px] text-slate-300 max-w-[calc(100%-7.5rem)] truncate">
        <Rotate3d className="w-3.5 h-3.5 text-cyber-cyan shrink-0" />
        <span className="sm:hidden truncate">Drag • Tap pins</span>
        <span className="hidden sm:inline truncate">Drag to rotate • Scroll to zoom • Click 3D pins</span>
      </div>

      {/* Re-enable Auto Spin Button */}
      <button
        type="button"
        onClick={() => {
          sfx.playClick();
          targetRotRef.current.autoSpin = true;
        }}
        className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-black/65 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyber-cyan text-[10px] sm:text-[11px] text-slate-300 hover:text-white flex items-center space-x-1 transition"
        title="Resume orbital spin"
      >
        <LocateFixed className="w-3.5 h-3.5 text-cyber-cyan" />
        <span>Auto-Orbit</span>
      </button>

      {/* Bottom Hover Tooltip */}
      {hoveredNode && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 max-w-[calc(100%-1.5rem)] pointer-events-none px-3.5 py-1.5 rounded-full bg-[#09152b]/95 backdrop-blur-md border border-cyber-cyan text-xs flex items-center space-x-2 shadow-[0_0_25px_rgba(6,182,212,0.3)] truncate">
          <MousePointerClick className="w-3.5 h-3.5 text-cyber-cyan shrink-0" />
          <span className="font-bold text-white truncate">{hoveredNode.name}</span>
          <span className="hidden sm:inline text-slate-400 font-mono text-[11px]">{hoveredNode.coords}</span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
            hoveredNode.status.includes('STANDBY') ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
          }`}>
            {hoveredNode.status}
          </span>
        </div>
      )}
    </div>
  );
}
