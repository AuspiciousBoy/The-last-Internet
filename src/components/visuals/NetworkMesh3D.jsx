import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MousePointerClick, Rotate3d } from 'lucide-react';
import { sfx } from '../../utils/soundFX';

export default function NetworkMesh3D({
  currentStep,
  mailLoggedIn,
  mapNodeUnlocked,
  driveUnlocked,
  isCaseSolved,
  onNavigate,
  heightClass = 'h-64'
}) {
  const mountRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [webglError, setWebglError] = useState(false);

  // Keep latest props accessible without rebuilding scene unnecessarily
  const onNavigateRef = useRef(onNavigate);
  onNavigateRef.current = onNavigate;

  const nodesMeta = [
    { id: 'search.net', name: 'Search Engine', url: 'https://search.net', unlocked: true, stepMatch: 0 },
    { id: 'news.net', name: 'News Archive', url: 'https://news.net/blackout-report', unlocked: true, stepMatch: 1 },
    { id: 'forum.net', name: 'Underground Forum', url: 'https://forum.net/thread/404', unlocked: true, stepMatch: 2 },
    { id: 'mail.net', name: 'Webmail Portal', url: 'https://mail.net', unlocked: mailLoggedIn || isCaseSolved, stepMatch: 3 },
    { id: 'maps.net', name: 'Relay Maps', url: 'https://maps.net', unlocked: mapNodeUnlocked || isCaseSolved, stepMatch: 4 },
    { id: 'drive.net', name: 'Cold Storage Drive', url: 'https://drive.net', unlocked: driveUnlocked || isCaseSolved, stepMatch: 5 },
  ];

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

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 260;
    const aspect = width / height;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
    camera.position.set(0, 2.2, aspect < 1.15 ? 10.6 : 8.8);
    camera.lookAt(0, 0, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const pointLight1 = new THREE.PointLight(0x06b6d4, 2.5, 30);
    pointLight1.position.set(5, 6, 6);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight(isCaseSolved ? 0x10b981 : 0xf59e0b, 2, 30);
    pointLight2.position.set(-5, -4, 4);
    scene.add(pointLight2);

    // Root Pivot for Drag Orbiting
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Central Dying/Restored Core Reactor
    const coreColor = isCaseSolved ? 0x10b981 : 0x06b6d4;
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: coreColor,
      emissive: coreColor,
      emissiveIntensity: isCaseSolved ? 0.55 : 0.35,
      roughness: 0.25,
      metalness: 0.75,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const shellGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: isCaseSolved ? 0x34d399 : 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    rootGroup.add(shellMesh);

    // Dual Gyroscopic Gimbal Rings around Core
    const ringGeo1 = new THREE.TorusGeometry(1.75, 0.025, 12, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: isCaseSolved ? 0x10b981 : 0x06b6d4,
      transparent: true,
      opacity: 0.6
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.05, 0.018, 12, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: isCaseSolved ? 0x34d399 : 0x38bdf8,
      transparent: true,
      opacity: 0.35
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    rootGroup.add(ring2);

    // 2. Six Interactive Service Satellite Nodes
    const interactiveMeshes = [];
    const packets = [];
    const radius = 3.3;

    nodesMeta.forEach((meta, idx) => {
      const angle = (idx / nodesMeta.length) * Math.PI * 2 - Math.PI / 2;
      const yOffset = Math.sin(idx * 1.4) * 0.65;
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius * 0.72
      );

      const isRecommended = !isCaseSolved && meta.stepMatch === currentStep;
      const nodeColor = isCaseSolved
        ? 0x10b981
        : isRecommended
        ? 0x06b6d4
        : meta.unlocked
        ? 0x38bdf8
        : 0xef4444;

      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pos);

      // Satellite Crystal
      const satGeo = new THREE.OctahedronGeometry(isRecommended ? 0.44 : 0.36, 0);
      const satMat = new THREE.MeshStandardMaterial({
        color: nodeColor,
        emissive: nodeColor,
        emissiveIntensity: isRecommended ? 0.8 : 0.4,
        roughness: 0.2,
        metalness: 0.8
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      satMesh.userData = {
        meta: {
          ...meta,
          isRecommended,
          statusLabel: isCaseSolved
            ? 'Restored'
            : isRecommended
            ? 'Target Objective'
            : meta.unlocked
            ? 'Online'
            : 'Encrypted'
        },
        baseColor: nodeColor
      };
      nodeGroup.add(satMesh);
      interactiveMeshes.push(satMesh);

      // Halo Ring around Satellite
      const haloGeo = new THREE.TorusGeometry(0.58, 0.02, 8, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: nodeColor,
        transparent: true,
        opacity: isRecommended ? 0.85 : 0.45
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = Math.PI / 2.2;
      nodeGroup.add(halo);

      satMesh.userData.halo = halo;
      satMesh.userData.group = nodeGroup;
      satMesh.userData.baseY = yOffset;
      satMesh.userData.phase = idx * 0.9;

      rootGroup.add(nodeGroup);

      // Laser Connection Beam from Core to Node
      const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), pos]);
      const beamMat = new THREE.LineBasicMaterial({
        color: nodeColor,
        transparent: true,
        opacity: meta.unlocked || isRecommended ? 0.55 : 0.22
      });
      const beam = new THREE.Line(beamGeo, beamMat);
      rootGroup.add(beam);

      // Animated 3D Data Packet traveling along the beam
      const pktGeo = new THREE.SphereGeometry(0.075, 8, 8);
      const pktMat = new THREE.MeshBasicMaterial({ color: isRecommended ? 0xfbbf24 : nodeColor });
      const pkt = new THREE.Mesh(pktGeo, pktMat);
      rootGroup.add(pkt);
      packets.push({
        mesh: pkt,
        end: pos.clone(),
        progress: (idx * 0.17) % 1,
        speed: meta.unlocked || isRecommended ? 0.0085 : 0.0035
      });
    });

    // Subtle Starfield Dust
    const starGeo = new THREE.BufferGeometry();
    const starCount = 120;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 18;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.04, transparent: true, opacity: 0.45 });
    const stars = new THREE.Points(starGeo, starMat);
    rootGroup.add(stars);

    // Raycaster & Drag Controls
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;
    let targetRotX = 0.18;
    let targetRotY = 0;
    let currentHovered = null;

    const getPointerCoords = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e) => {
      isDragging = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const handlePointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX + dy * 0.006));
        prevX = e.clientX;
        prevY = e.clientY;
        return;
      }

      getPointerCoords(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);

      if (hits.length > 0) {
        const hitMesh = hits[0].object;
        if (currentHovered !== hitMesh) {
          if (currentHovered) {
            currentHovered.scale.set(1, 1, 1);
          }
          currentHovered = hitMesh;
          hitMesh.scale.set(1.28, 1.28, 1.28);
          setHoveredNode(hitMesh.userData.meta);
        }
        renderer.domElement.style.cursor = 'pointer';
      } else {
        if (currentHovered) {
          currentHovered.scale.set(1, 1, 1);
          currentHovered = null;
          setHoveredNode(null);
        }
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const handlePointerUp = (e) => {
      if (isDragging && dragDistance < 8) {
        getPointerCoords(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        if (hits.length > 0) {
          const meta = hits[0].object.userData.meta;
          sfx.playClick();
          if (onNavigateRef.current) {
            onNavigateRef.current(meta.url);
          }
        }
      }
      isDragging = false;
    };

    const handlePointerLeave = () => {
      isDragging = false;
      if (currentHovered) {
        currentHovered.scale.set(1, 1, 1);
        currentHovered = null;
        setHoveredNode(null);
      }
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', handlePointerDown);
    domElem.addEventListener('pointermove', handlePointerMove);
    domElem.addEventListener('pointerup', handlePointerUp);
    domElem.addEventListener('pointerleave', handlePointerLeave);

    // Animation Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging && !currentHovered) {
        targetRotY += 0.0028;
      }

      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

      coreMesh.rotation.y = t * 0.45;
      coreMesh.rotation.x = Math.sin(t * 0.6) * 0.25;
      shellMesh.rotation.y = -t * 0.3;
      ring1.rotation.z = t * 0.5;
      ring2.rotation.x = t * 0.35;

      interactiveMeshes.forEach((sat) => {
        sat.rotation.y += 0.02;
        sat.rotation.x += 0.01;
        if (sat.userData.halo) {
          sat.userData.halo.rotation.z -= 0.025;
        }
        if (sat.userData.group) {
          sat.userData.group.position.y =
            sat.userData.baseY + Math.sin(t * 1.8 + sat.userData.phase) * 0.14;
        }
      });

      packets.forEach((p) => {
        p.progress = (p.progress + p.speed) % 1;
        p.mesh.position.lerpVectors(new THREE.Vector3(0, 0, 0), p.end, p.progress);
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
      camera.position.z = asp < 1.15 ? 10.6 : 8.8;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('pointerdown', handlePointerDown);
      domElem.removeEventListener('pointermove', handlePointerMove);
      domElem.removeEventListener('pointerup', handlePointerUp);
      domElem.removeEventListener('pointerleave', handlePointerLeave);
      if (container && domElem.parentNode === container) {
        container.removeChild(domElem);
      }
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [currentStep, mailLoggedIn, mapNodeUnlocked, driveUnlocked, isCaseSolved]);

  if (webglError) {
    return null;
  }

  return (
    <div className="relative rounded-xl bg-gradient-to-b from-[#0a1428]/90 to-[#060b16]/95 border border-cyan-500/30 overflow-hidden shadow-[0_8px_32px_rgba(6,182,212,0.12)]">
      {/* Top Floating Badge */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none z-10">
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-cyan-500/30 text-[10px] sm:text-[11px] font-semibold text-cyan-300 shrink-0">
          <span className={`w-2 h-2 rounded-full ${isCaseSolved ? 'bg-emerald-400' : 'bg-cyber-cyan animate-pulse'}`} />
          <span>3D Constellation</span>
        </div>

        <div className="flex items-center space-x-1 px-2 sm:px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-slate-700/70 text-[10px] text-slate-400">
          <Rotate3d className="w-3 h-3 text-cyan-400 shrink-0" />
          <span className="sm:hidden">Drag • Tap node</span>
          <span className="hidden sm:inline">Drag to rotate • Click node to open</span>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div ref={mountRef} className={`w-full ${heightClass} touch-none`} />

      {/* Hovered Node Interactive Tooltip Bar */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 max-w-[calc(100%-1.5rem)] pointer-events-none z-10">
        {hoveredNode ? (
          <div className="px-3 py-1.5 rounded-full bg-[#09152b]/95 backdrop-blur-md border border-cyber-cyan text-[11px] sm:text-xs flex items-center space-x-2 shadow-[0_0_20px_rgba(6,182,212,0.3)] truncate">
            <MousePointerClick className="w-3.5 h-3.5 text-cyber-cyan shrink-0" />
            <span className="font-bold text-white truncate">{hoveredNode.name}</span>
            <span className="hidden sm:inline text-slate-400 font-mono text-[11px]">({hoveredNode.id})</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
              hoveredNode.statusLabel === 'Restored' || hoveredNode.statusLabel === 'Online'
                ? 'bg-emerald-500/20 text-emerald-300'
                : hoveredNode.statusLabel === 'Target Objective'
                ? 'bg-cyan-500/20 text-cyan-300'
                : 'bg-red-500/20 text-red-300'
            }`}>
              {hoveredNode.statusLabel}
            </span>
          </div>
        ) : (
          <div className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-sm border border-slate-800/80 text-[10px] sm:text-[11px] text-slate-400 whitespace-nowrap truncate">
            {isCaseSolved ? 'All 6 network services restored' : 'Tap any 3D node to navigate'}
          </div>
        )}
      </div>
    </div>
  );
}
