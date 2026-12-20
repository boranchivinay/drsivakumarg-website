"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive Three.js scientific visualization illustrating multi-angle
 * converging precision radiation beams (IMRT/VMAT/SRS) protecting surrounding tissue.
 */
export function PrecisionBeamCanvas({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 5.4);

    // Ambient + subtle directional lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const keyLight = new THREE.DirectionalLight(0x1a5a96, 1.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const root = new THREE.Group();
    scene.add(root);

    // Protective iso-dose wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x1a5a96,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    root.add(shell);

    // Three rotational gantry / arc rings (VMAT / CyberKnife concept)
    const ringColors = [0x0b1f3a, 0x0e7c7b, 0xb6914c];
    const rings: THREE.Mesh[] = [];
    ringColors.forEach((hex, idx) => {
      const torusGeo = new THREE.TorusGeometry(1.95 + idx * 0.22, 0.016, 16, 96);
      const torusMat = new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.3,
        metalness: 0.4,
        transparent: true,
        opacity: 0.72 - idx * 0.12,
      });
      const ring = new THREE.Mesh(torusGeo, torusMat);
      ring.rotation.x = Math.PI / 3 + idx * 0.55;
      ring.rotation.y = idx * 0.8;
      root.add(ring);
      rings.push(ring);
    });

    // Converging precision micro-beams to focal core
    const beamMat = new THREE.LineBasicMaterial({
      color: 0x0e7c7b,
      transparent: true,
      opacity: 0.45,
    });
    const beamAngles = 12;
    for (let i = 0; i < beamAngles; i++) {
      const phi = Math.acos(-1 + (2 * i) / beamAngles);
      const theta = Math.sqrt(beamAngles * Math.PI) * phi;
      const r = 2.4;
      const x = r * Math.cos(theta) * Math.sin(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(phi);
      const pts = [new THREE.Vector3(x, y, z), new THREE.Vector3(0, 0, 0)];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      root.add(new THREE.Line(lineGeo, beamMat));
    }

    // Precision focal target core
    const coreGeo = new THREE.SphereGeometry(0.28, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xb6914c,
      emissive: 0xb6914c,
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    root.add(core);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        root.rotation.y = t * 0.22;
        shell.rotation.x = t * 0.1;
        rings[0].rotation.z = t * 0.32;
        rings[1].rotation.z = -t * 0.26;
        rings[2].rotation.x = Math.PI / 4 + Math.sin(t * 0.4) * 0.25;
        const pulse = 1 + Math.sin(t * 2.2) * 0.06;
        core.scale.set(pulse, pulse, pulse);
      }
      renderer?.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      renderer?.dispose();
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D visualization of multi-angle precision radiation beams converging on a focal target"
      className={`w-full h-full min-h-[300px] ${className}`}
    />
  );
}
