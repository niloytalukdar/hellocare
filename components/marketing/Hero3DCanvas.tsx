'use client';

import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { ExtrudeGeometry, Group, LatheGeometry, Shape, Vector2 } from 'three';
import { HeroStaticFallback } from '@/components/illustrations/HeroStaticFallback';
import { cn } from '@/lib/cn';

export interface Hero3DCanvasProps {
  className?: string;
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function canUseInteractive3D(): boolean {
  if (typeof window === 'undefined') return false;

  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  // Fallback on touch-only mobile/tablet devices for battery & smoothness
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    return false;
  }

  // Verify WebGL support
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function createTeardropGeometry(): LatheGeometry {
  const points: Vector2[] = [];
  const segments = 28;
  for (let i = 0; i <= segments; i += 1) {
    const t = (i / segments) * Math.PI;
    // Smooth botanical drop profile narrower near top apex, full at lower belly
    const r = Math.sin(t) * (0.42 + 0.44 * Math.sin(t * 0.5)) * 0.85;
    const y = Math.cos(t) * -1.05;
    points.push(new Vector2(Math.max(0.001, r), y));
  }
  return new LatheGeometry(points, 48);
}

function createCrossGeometry(): ExtrudeGeometry {
  const armHalfWidth = 0.16;
  const armHalfLen = 0.44;
  const s = new Shape();

  s.moveTo(-armHalfWidth, armHalfLen);
  s.lineTo(armHalfWidth, armHalfLen);
  s.lineTo(armHalfWidth, armHalfWidth);
  s.lineTo(armHalfLen, armHalfWidth);
  s.lineTo(armHalfLen, -armHalfWidth);
  s.lineTo(armHalfWidth, -armHalfWidth);
  s.lineTo(armHalfWidth, -armHalfLen);
  s.lineTo(-armHalfWidth, -armHalfLen);
  s.lineTo(-armHalfWidth, -armHalfWidth);
  s.lineTo(-armHalfLen, -armHalfWidth);
  s.lineTo(-armHalfLen, armHalfWidth);
  s.lineTo(-armHalfWidth, armHalfWidth);
  s.closePath();

  const geo = new ExtrudeGeometry(s, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  geo.center();
  return geo;
}

function GlossyDropAndCross() {
  const groupRef = useRef<Group>(null);

  const dropGeo = useMemo(() => createTeardropGeometry(), []);
  const crossGeo = useMemo(() => createCrossGeometry(), []);

  useEffect(() => {
    return () => {
      dropGeo.dispose();
      crossGeo.dispose();
    };
  }, [dropGeo, crossGeo]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.35;
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#EAF2FF" />
      {/* Soft blue point light requested for glossy physical glass reflections */}
      <pointLight position={[-2.2, 2.4, 3.0]} intensity={24} distance={12} color="#60A5FA" />
      <pointLight position={[2.6, -1.6, 2.6]} intensity={14} distance={12} color="#15AFA8" />
      <directionalLight position={[1.5, 3.5, 4.0]} intensity={1.6} color="#FFFFFF" />

      {/* Soft refractive backdrop orbs inside scene for physical transmission richness */}
      <mesh position={[-1.15, 0.35, -2.0]}>
        <sphereGeometry args={[0.75, 24, 24]} />
        <meshBasicMaterial color="#1D6FD8" transparent opacity={0.35} />
      </mesh>
      <mesh position={[1.1, -0.55, -2.2]}>
        <sphereGeometry args={[0.62, 24, 24]} />
        <meshBasicMaterial color="#15AFA8" transparent opacity={0.32} />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.42}>
        <group ref={groupRef} position={[0, -0.05, 0]}>
          {/* Glossy translucent blood drop */}
          <mesh geometry={dropGeo} position={[-0.12, 0.08, 0]}>
            <meshPhysicalMaterial
              color="#C8102E"
              emissive="#C8102E"
              emissiveIntensity={0.22}
              transmission={0.78}
              roughness={0.12}
              clearcoat={1}
              clearcoatRoughness={0.06}
              thickness={0.9}
              ior={1.45}
              reflectivity={0.9}
            />
          </mesh>

          {/* Glossy teal glass care cross */}
          <mesh geometry={crossGeo} position={[0.46, -0.32, 0.45]}>
            <meshPhysicalMaterial
              color="#15AFA8"
              emissive="#15AFA8"
              emissiveIntensity={0.22}
              transmission={0.8}
              roughness={0.12}
              clearcoat={1}
              clearcoatRoughness={0.06}
              thickness={0.85}
              ior={1.45}
            />
          </mesh>

          {/* Orbiting glass halo ring */}
          <mesh rotation={[Math.PI / 3.2, 0.3, -0.25]}>
            <torusGeometry args={[1.18, 0.026, 16, 64]} />
            <meshPhysicalMaterial
              color="#1D6FD8"
              emissive="#1D6FD8"
              emissiveIntensity={0.25}
              transmission={0.75}
              roughness={0.12}
              clearcoat={1}
              ior={1.45}
            />
          </mesh>

          {/* Accent floating micro-spheres */}
          <mesh position={[-0.95, 0.55, 0.25]}>
            <sphereGeometry args={[0.075, 20, 20]} />
            <meshPhysicalMaterial color="#15AFA8" emissive="#15AFA8" emissiveIntensity={0.3} roughness={0.15} clearcoat={1} />
          </mesh>
          <mesh position={[0.92, 0.42, -0.2]}>
            <sphereGeometry args={[0.055, 20, 20]} />
            <meshPhysicalMaterial color="#1D6FD8" emissive="#1D6FD8" emissiveIntensity={0.3} roughness={0.15} clearcoat={1} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export function Hero3DCanvas({ className }: Hero3DCanvasProps) {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    setEnable3D(canUseInteractive3D());

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setEnable3D(canUseInteractive3D());
    motionQuery.addEventListener('change', onChange);
    return () => motionQuery.removeEventListener('change', onChange);
  }, []);

  if (!enable3D) {
    return <HeroStaticFallback className={className} />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroStaticFallback className={className} />}>
      <div className={cn('relative h-full w-full min-h-[280px] sm:min-h-[340px]', className)}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.1, 4.1], fov: 40 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        >
          <GlossyDropAndCross />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

export default Hero3DCanvas;
