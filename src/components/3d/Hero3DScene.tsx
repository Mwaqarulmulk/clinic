"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, useGLTF } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

const MODEL_URL = "/models/tooth.glb";

/**
 * The real tooth model (draco-compressed, decimated, WebP textures).
 * `useGLTF(url, "/draco/")` tells drei where to find the Draco decoder.
 * Uses a single cheap MeshStandardMaterial — no transmission, no HDR
 * environment probe — for a fraction of the GPU cost of the previous
 * transmission-material version. (The Hero3D wrapper mounts this only
 * when in-view + on a capable device.)
 */
function ToothModel() {
  const group = useRef<THREE.Group>(null!);
  const { scene } = useGLTF(MODEL_URL, "/draco/");

  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#f8fffd"),
          roughness: 0.28,
          metalness: 0.05,
          emissive: new THREE.Color("#14b8a0"),
          emissiveIntensity: 0.06,
        });
        mesh.castShadow = false;
        mesh.receiveShadow = false;
      }
    });
    return c;
  }, [scene]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.3;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.15,
      0.04
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      state.pointer.x * 0.08,
      0.04
    );
  });

  return (
    <group ref={group}>
      <primitive object={cloned} scale={2.4} />
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 5.5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        {/* Cheap lighting rig — no HDR environment probe (big perf win). */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} />
        <pointLight position={[-5, 1, 2]} intensity={0.8} color="#ec4899" />
        <pointLight position={[3, -2, 3]} intensity={0.5} color="#f5c542" />

        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
          <ToothModel />
        </Float>
        {/* Modest sparkle field for depth (was 120 → 45). */}
        <Sparkles
          count={45}
          scale={8}
          size={2.5}
          speed={0.25}
          opacity={0.5}
          color="#14b8a0"
        />
      </Suspense>
    </Canvas>
  );
}

// Preload the draco-compressed model (decoder path matches the loader).
useGLTF.preload(MODEL_URL, "/draco/");
