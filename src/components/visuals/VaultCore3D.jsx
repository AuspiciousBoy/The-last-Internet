import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck, Lock, Rotate3d } from 'lucide-react';
import { sfx } from '../../utils/soundFX';

export default function VaultCore3D({
  mode = 'vault', // 'mail' | 'vault'
  unlocked = false,
  inputEnergy = 0,
  errorShake = 0,
  solved = false,
  heightClass = 'h-48'
}) {
  const mountRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  // Live reactive refs so typing / errors animate smoothly without recreating WebGL context
  const stateRef = useRef({ unlocked, inputEnergy, errorShake, solved });
  stateRef.current = { unlocked, inputEnergy, errorShake, solved };

  const shakeVelocityRef = useRef(0);
  const prevErrorRef = useRef(errorShake);
  const boostSpinRef = useRef(0);
  const prevEnergyRef = useRef(inputEnergy);

  useEffect(() => {
    if (errorShake !== prevErrorRef.current && errorShake > 0) {
      shakeVelocityRef.current = 1.0;
      prevErrorRef.current = errorShake;
    }
  }, [errorShake]);

  useEffect(() => {
    if (inputEnergy !== prevEnergyRef.current) {
      boostSpinRef.current = Math.min(2.5, boostSpinRef.current + 0.45);
      prevEnergyRef.current = inputEnergy;
    }
  }, [inputEnergy]);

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

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 200;
    const aspect = width / height;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, aspect, 0.1, 100);
    camera.position.set(0, 0.3, aspect < 1.15 ? 6.2 : 5.4);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const keyLight = new THREE.PointLight(0x06b6d4, 2.5, 25);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0xf59e0b, 1.8, 25);
    fillLight.position.set(-4, -3, 3);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Inner Core (Cube Tesseract for Vault, Octahedron for Mail)
    const coreGeo =
      mode === 'vault'
        ? new THREE.BoxGeometry(1.05, 1.05, 1.05)
        : new THREE.OctahedronGeometry(0.85, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: mode === 'vault' ? 0xef4444 : 0x06b6d4,
      emissive: mode === 'vault' ? 0x991b1b : 0x0e7490,
      emissiveIntensity: 0.65,
      metalness: 0.75,
      roughness: 0.2
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Outer Containment Cage
    const cageGeo =
      mode === 'vault'
        ? new THREE.BoxGeometry(1.45, 1.45, 1.45)
        : new THREE.IcosahedronGeometry(1.22, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: mode === 'vault' ? 0xf87171 : 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    // 3 Nested Cryptographic Tumbler Rings
    const ringConfigs = [
      { r: 1.55, tube: 0.035, tilt: [Math.PI / 3, 0, 0] },
      { r: 1.82, tube: 0.028, tilt: [0, Math.PI / 3, Math.PI / 6] },
      { r: 2.08, tube: 0.022, tilt: [-Math.PI / 4, Math.PI / 5, 0] }
    ];

    const rings = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 10, 48);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.4,
        metalness: 0.85,
        roughness: 0.2
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(...cfg.tilt);
      rootGroup.add(mesh);
      return mesh;
    });

    // Orbiting Encryption Key Shards
    const shards = [];
    for (let i = 0; i < 6; i++) {
      const shardGeo = new THREE.TetrahedronGeometry(0.11, 0);
      const shardMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
      const shard = new THREE.Mesh(shardGeo, shardMat);
      rootGroup.add(shard);
      shards.push({ mesh: shard, angle: (i / 6) * Math.PI * 2, radius: 1.7 });
    }

    // Drag-to-rotate + Click Pulse
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;
    let userRotX = 0.25;
    let userRotY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDist += Math.abs(dx) + Math.abs(dy);
      userRotY += dx * 0.01;
      userRotX = Math.max(-1.0, Math.min(1.0, userRotX + dy * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      if (isDragging && dragDist < 6) {
        sfx.playClick();
        boostSpinRef.current = 1.8;
      }
      isDragging = false;
    };

    const domElem = renderer.domElement;
    domElem.style.cursor = 'grab';
    domElem.addEventListener('pointerdown', onPointerDown);
    domElem.addEventListener('pointermove', onPointerMove);
    domElem.addEventListener('pointerup', onPointerUp);
    domElem.addEventListener('pointerleave', () => { isDragging = false; });

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { unlocked: isUnlocked, solved: isSolved } = stateRef.current;

      // Decay interactive spin & error shake
      boostSpinRef.current *= 0.94;
      shakeVelocityRef.current *= 0.88;

      const shakeX = shakeVelocityRef.current > 0.02 ? Math.sin(t * 55) * 0.16 * shakeVelocityRef.current : 0;
      rootGroup.position.x = shakeX;

      if (!isDragging) {
        userRotY += 0.004 + boostSpinRef.current * 0.025;
      }
      rootGroup.rotation.y += (userRotY - rootGroup.rotation.y) * 0.12;
      rootGroup.rotation.x += (userRotX - rootGroup.rotation.x) * 0.12;

      // Update Colors & Scale smoothly based on Unlocked / Error / Locked state
      const isErrorFlashing = shakeVelocityRef.current > 0.15;
      const targetColor = isErrorFlashing
        ? new THREE.Color(0xef4444)
        : isSolved || isUnlocked
        ? new THREE.Color(0x10b981)
        : mode === 'vault'
        ? new THREE.Color(0xf59e0b)
        : new THREE.Color(0x06b6d4);

      coreMat.color.lerp(targetColor, 0.1);
      coreMat.emissive.lerp(targetColor, 0.1);
      cageMat.color.lerp(targetColor, 0.1);

      const targetScale = isUnlocked ? 1.15 : 1.0;
      cageMesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

      // Core & Cage counter-rotation
      const speedMult = 1 + boostSpinRef.current * 2.2;
      coreMesh.rotation.y += 0.012 * speedMult;
      coreMesh.rotation.x += 0.008 * speedMult;
      cageMesh.rotation.y -= 0.009 * speedMult;

      // Tumbler Rings spin & expand when unlocked
      rings.forEach((ring, idx) => {
        const ringScale = isUnlocked ? 1.18 + idx * 0.04 : 1.0;
        ring.scale.lerp(new THREE.Vector3(ringScale, ringScale, ringScale), 0.08);
        ring.material.color.lerp(targetColor, 0.08);
        ring.material.emissive.lerp(targetColor, 0.08);
        ring.rotation.z += (0.012 + idx * 0.006) * speedMult * (idx % 2 === 0 ? 1 : -1);
        ring.rotation.x += 0.006 * speedMult;
      });

      // Shards orbit
      shards.forEach((s, idx) => {
        const a = s.angle + t * (isUnlocked ? 1.5 : 0.8) + boostSpinRef.current;
        const r = isUnlocked ? 2.15 : 1.65;
        s.mesh.position.set(
          Math.cos(a) * r,
          Math.sin(a * 2 + idx) * 0.55,
          Math.sin(a) * r
        );
        s.mesh.rotation.x += 0.04;
        s.mesh.rotation.y += 0.04;
        s.mesh.material.color.lerp(isUnlocked ? new THREE.Color(0x34d399) : new THREE.Color(0xfbbf24), 0.1);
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
      camera.position.z = asp < 1.15 ? 6.2 : 5.4;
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
  }, [mode]);

  if (webglError) return null;

  return (
    <div className="relative rounded-xl bg-[#040914]/85 border border-slate-800/90 overflow-hidden">
      <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
        <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-md ${
          unlocked
            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
            : mode === 'vault'
            ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
            : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
        }`}>
          {unlocked ? <ShieldCheck className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
          <span>{unlocked ? 'Core Decrypted' : mode === 'vault' ? 'AES-4096 Vault Lock' : 'Intranet Cipher Lock'}</span>
        </span>
        <span className="inline-flex items-center space-x-1 text-[10px] text-slate-400 bg-black/40 px-2 py-0.5 rounded-full">
          <Rotate3d className="w-3 h-3 text-cyan-400" />
          <span>Interactive 3D</span>
        </span>
      </div>
      <div ref={mountRef} className={`w-full ${heightClass} touch-none`} />
    </div>
  );
}
