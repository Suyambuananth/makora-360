"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function SculptedStudioComposition() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const vaseRef = useRef<THREE.Mesh>(null);

  // Build a sculptural fluted architectural vase via LatheGeometry
  const vaseGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = (t - 0.5) * 2.15;
      const r =
        0.38 +
        0.26 * Math.sin(t * Math.PI * 0.92) -
        0.11 * Math.sin(t * Math.PI * 2.1) +
        (t > 0.88 ? (t - 0.88) * 0.8 : 0);
      pts.push(new THREE.Vector2(Math.max(0.14, r), y));
    }
    const geo = new THREE.LatheGeometry(pts, 48);
    // Subtle organic fluting deformation
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const angle = Math.atan2(z, x);
      const radius = Math.sqrt(x * x + z * z);
      const flute = 1 + Math.sin(angle * 16) * 0.045;
      if (radius > 0.16) {
        pos.setX(i, x * flute);
        pos.setZ(i, z * flute);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const { x, y } = state.pointer;

    if (groupRef.current) {
      // Smooth mouse-based parallax rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        x * 0.52 + state.clock.elapsedTime * 0.12,
        delta * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.24 + 0.12,
        delta * 3.5
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.22;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += delta * 0.18;
      innerRingRef.current.rotation.y -= delta * 0.14;
    }

    if (vaseRef.current) {
      vaseRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.32}>
        {/* Travertine-toned circular studio plinth */}
        <mesh position={[0, -1.24, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.28, 1.34, 0.22, 64]} />
          <meshStandardMaterial color="#E6D8C3" roughness={0.86} metalness={0.02} />
        </mesh>

        {/* Sculptural fluted centerpiece (Cream matte PLA aesthetic) */}
        <mesh
          ref={vaseRef}
          geometry={vaseGeometry}
          position={[0, -0.05, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#F3EADB"
            roughness={0.58}
            metalness={0.04}
          />
        </mesh>

        {/* Interlocking Forest Green geometric knot satellite */}
        <mesh position={[-1.08, -0.58, 0.65]} rotation={[0.4, 0.6, 0.2]} castShadow>
          <torusKnotGeometry args={[0.3, 0.095, 110, 16, 2, 3]} />
          <meshStandardMaterial
            color="#2D4931"
            roughness={0.42}
            metalness={0.12}
          />
        </mesh>

        {/* Coral precision printed dodecahedron charm satellite */}
        <mesh position={[1.1, 0.62, 0.42]} rotation={[0.3, 0.2, 0.5]} castShadow>
          <dodecahedronGeometry args={[0.29, 0]} />
          <meshStandardMaterial
            color="#FF7F50"
            roughness={0.38}
            metalness={0.08}
          />
        </mesh>

        {/* Subtle matte Forest Green calibration cube */}
        <mesh position={[1.02, -0.78, -0.35]} rotation={[0.2, -0.45, 0]} castShadow>
          <boxGeometry args={[0.38, 0.38, 0.38]} />
          <meshStandardMaterial
            color="#2D4931"
            roughness={0.46}
            metalness={0.1}
          />
        </mesh>

        {/* Outer 360° Orbital Coral Precision Arc */}
        <mesh ref={outerRingRef} rotation={[Math.PI * 0.44, 0.15, 0]}>
          <torusGeometry args={[1.68, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#FF7F50"
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>

        {/* Inner Fine Forest Green Orbital Ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI * 0.28, 0.5, 0]}>
          <torusGeometry args={[1.42, 0.014, 16, 100]} />
          <meshStandardMaterial
            color="#2D4931"
            roughness={0.35}
            metalness={0.4}
          />
        </mesh>
      </Float>

      <ContactShadows
        position={[0, -1.62, 0]}
        opacity={0.32}
        scale={6.5}
        blur={2.4}
        far={4}
        color="#1B241D"
      />
    </group>
  );
}

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroSculpture() {
  const [ready, setReady] = useState(false);

  const fallback = (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-forest/12 bg-cream-light">
      <img
        src="/images/3d-hero-showcase.jpg"
        alt="MAKORA 360 sculpted 3D printed collection"
        className="h-full w-full object-cover"
      />
    </div>
  );

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div
        className="relative h-full w-full min-h-[360px] md:min-h-[480px]"
        data-cursor="360°"
      >
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center rounded-[2rem]">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-forest/20 border-t-coral" />
          </div>
        )}
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.35, 5.2], fov: 38 }}
          onCreated={() => setReady(true)}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <ambientLight intensity={0.65} color="#fffaf2" />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.4}
            color="#fff6e8"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-4, 2, -2]} intensity={0.45} color="#d8e6da" />
          <pointLight position={[2, -2, 3]} intensity={0.35} color="#ff7f50" />

          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2}
              position={[0, 5, 3]}
              scale={[8, 4, 1]}
              color="#fff9f0"
            />
            <Lightformer
              form="circle"
              intensity={1.2}
              position={[-5, 2, 1]}
              scale={4}
              color="#e6efe7"
            />
            <Lightformer
              form="circle"
              intensity={0.9}
              position={[4, -2, 2]}
              scale={3}
              color="#ffd6c7"
            />
          </Environment>

          <SculptedStudioComposition />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
