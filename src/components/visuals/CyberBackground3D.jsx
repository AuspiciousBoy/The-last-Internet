import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CyberBackground3D({ glitchIntensity = 0.1, currentStep = 1, isCaseSolved = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060913, 0.015);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 22);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. Moving Cyber Floor Grid
    const gridColor = isCaseSolved ? 0x10b981 : 0x06b6d4;
    const gridHelper = new THREE.GridHelper(120, 60, gridColor, 0x111c30);
    gridHelper.position.y = -6;
    scene.add(gridHelper);

    // 2. Ceiling Inverted Grid
    const ceilingGrid = new THREE.GridHelper(120, 60, isCaseSolved ? 0x34d399 : 0x3b82f6, 0x0c1322);
    ceilingGrid.position.y = 16;
    scene.add(ceilingGrid);

    // 3. Floating 3D Network Nodes (Data Nodes & Severed Links)
    const nodeCount = 45;
    const nodeGeometry = new THREE.OctahedronGeometry(0.42, 0);
    const nodeMaterialOnline = new THREE.MeshBasicMaterial({ color: isCaseSolved ? 0x10b981 : 0x06b6d4, wireframe: true });
    const nodeMaterialOffline = new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true });
    const onlineRatio = isCaseSolved ? 1.0 : Math.min(0.85, 0.2 + (currentStep - 1) * 0.15);

    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      const isOnline = (i / nodeCount) < onlineRatio;
      const mesh = new THREE.Mesh(nodeGeometry, isOnline ? nodeMaterialOnline : nodeMaterialOffline);
      mesh.position.set(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 20 + 2,
        (Math.random() - 0.5) * 40
      );
      mesh.userData = {
        speed: (Math.random() * 0.005 + 0.002),
        baseY: mesh.position.y,
        offset: Math.random() * Math.PI * 2,
        isOnline
      };
      scene.add(mesh);
      nodes.push(mesh);
    }

    // Connect some nodes with dynamic laser lines
    const lineMaterialOnline = new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.5 });
    const lineMaterialOffline = new THREE.LineDashedMaterial({ color: 0x334155, dashSize: 0.8, gapSize: 0.4, transparent: true, opacity: 0.3 });

    const linesGroup = new THREE.Group();
    for (let i = 0; i < nodes.length - 1; i += 2) {
      const p1 = nodes[i].position;
      const p2 = nodes[i + 1].position;
      const geometry = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const line = new THREE.Line(geometry, nodes[i].userData.isOnline ? lineMaterialOnline : lineMaterialOffline);
      linesGroup.add(line);
    }
    scene.add(linesGroup);

    // 4. Subtle Ambient & Directional Lights
    const ambientLight = new THREE.AmbientLight(0x0a192f, 1);
    scene.add(ambientLight);

    // Interactive mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * 2;
      mouseY = (e.clientY / innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Floor grid moving forward illusion
      gridHelper.position.z = (elapsedTime * 2.5) % 2;
      ceilingGrid.position.z = (elapsedTime * 1.5) % 2;

      // Float nodes
      nodes.forEach((node) => {
        node.position.y = node.userData.baseY + Math.sin(elapsedTime * 2 + node.userData.offset) * 0.6;
        node.rotation.x += 0.01;
        node.rotation.y += 0.015;
      });

      // Smooth camera tilt towards mouse
      camera.position.x += (mouseX * 4 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 2 + 5 - camera.position.y) * 0.04;
      camera.lookAt(0, 2, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Window Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [currentStep, isCaseSolved]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-60"
    />
  );
}
