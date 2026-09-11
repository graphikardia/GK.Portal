"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";

/* ── theme ─────────────────────────────────────────────────────────── */
function readThemeColors() {
  if (typeof document === "undefined") {
    return { accent: "#c2410c", brass: "#a97f2f", bg: "#f7f5f2" };
  }
  const cs = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) =>
    cs.getPropertyValue(name).trim() || fallback;
  return {
    accent: get("--accent", "#c2410c"),
    brass: get("--brass", "#a97f2f"),
    bg: get("--bg", "#f7f5f2"),
  };
}

function useThemeColors() {
  const [colors, setColors] = useState(readThemeColors);
  useEffect(() => {
    const update = () => setColors(readThemeColors());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);
  return colors;
}

/* ── particles (data dots) ─────────────────────────────────────────── */
function seededRandom(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ color, count = 40 }: { color: string; count?: number }) {
  const mesh = useMemo(() => {
    const rand = seededRandom(count * 7919);
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 12;
      pos[i * 3 + 1] = (rand() - 0.5) * 8;
      pos[i * 3 + 2] = (rand() - 0.5) * 8;
      sizes[i] = rand() * 0.06 + 0.02;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.12;
    ref.current.rotation.x = Math.cos(clock.elapsedTime * 0.06) * 0.06;
  });

  return (
    <points ref={ref} geometry={mesh}>
      <pointsMaterial
        size={0.06}
        color={color}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── social feed card ──────────────────────────────────────────────── */
function SocialCard({
  position,
  rotation,
  color,
  brass,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  brass: string;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z =
      rotation[2] + Math.sin(clock.elapsedTime * 0.4) * 0.03;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.4}>
      <group ref={ref} position={position} rotation={rotation}>
        {/* Card body */}
        <RoundedBox args={[2.6, 1.8, 0.06]} radius={0.12} smoothness={4}>
          <meshPhysicalMaterial
            color={color}
            transparent
            opacity={0.18}
            roughness={0.15}
            metalness={0.05}
            transmission={0.6}
            thickness={0.3}
          />
        </RoundedBox>

        {/* Text lines (engagement metrics) */}
        {[0.55, 0.25, -0.05].map((y, i) => (
          <mesh key={i} position={[-0.3, y, 0.04]}>
            <planeGeometry args={[1.8 - i * 0.4, 0.08]} />
            <meshBasicMaterial color={brass} transparent opacity={0.35 + i * 0.1} />
          </mesh>
        ))}

        {/* Like / comment icons */}
        <mesh position={[-0.7, -0.6, 0.04]}>
          <circleGeometry args={[0.1, 24]} />
          <meshBasicMaterial color={color} transparent opacity={0.5} />
        </mesh>
        <mesh position={[0.7, -0.6, 0.04]}>
          <circleGeometry args={[0.1, 24]} />
          <meshBasicMaterial color={brass} transparent opacity={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── wireframe grid ────────────────────────────────────────────────── */
function WireframeGrid({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = -Math.PI / 2 + Math.sin(clock.elapsedTime * 0.1) * 0.04;
  });

  return (
    <group ref={ref} position={[0, -2.2, 0]}>
      <gridHelper args={[16, 24, color, color]} />
    </group>
  );
}

/* ── lens / camera ring ────────────────────────────────────────────── */
function CameraLens({
  position,
  color,
  brass,
}: {
  position: [number, number, number];
  color: string;
  brass: string;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.elapsedTime * 0.25;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.5}>
      <group ref={ref} position={position}>
        {/* Outer ring */}
        <mesh>
          <torusGeometry args={[0.55, 0.035, 16, 64]} />
          <meshStandardMaterial color={brass} roughness={0.2} metalness={0.6} />
        </mesh>
        {/* Inner ring */}
        <mesh>
          <torusGeometry args={[0.35, 0.02, 12, 48]} />
          <meshPhysicalMaterial
            color={color}
            transparent
            opacity={0.7}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>
        {/* Lens glass */}
        <mesh>
          <circleGeometry args={[0.32, 48]} />
          <meshPhysicalMaterial
            color={color}
            transparent
            opacity={0.25}
            roughness={0.05}
            metalness={0.1}
            transmission={0.8}
            thickness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

/* ── code bracket / wireframe accent ───────────────────────────────── */
function CodeAccent({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2;
    ref.current.rotation.y = clock.elapsedTime * 0.15;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.8} floatIntensity={0.6}>
      <mesh ref={ref} position={position} rotation={[0.3, 0.5, 0]}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.35} />
      </mesh>
    </Float>
  );
}

/* ── central distorted sphere (brand core) ─────────────────────────── */
function BrandCore({
  color,
  brass,
}: {
  color: string;
  brass: string;
}) {
  return (
    <Float speed={1.0} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh>
        <sphereGeometry args={[1.4, 96, 96]} />
        <MeshDistortMaterial
          color={color}
          distort={0.38}
          speed={1.4}
          roughness={0.1}
          metalness={0.08}
          transparent
          opacity={0.88}
        />
      </mesh>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2.1, 0, 0]}>
        <torusGeometry args={[2.2, 0.012, 12, 180]} />
        <meshBasicMaterial color={brass} transparent opacity={0.65} />
      </mesh>
    </Float>
  );
}

/* ── scene ─────────────────────────────────────────────────────────── */
function DigitalStudioScene() {
  const colors = useThemeColors();

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 4, 5]} intensity={140} color={colors.accent} />
      <pointLight position={[-5, -3, 3]} intensity={80} color={colors.brass} />
      <pointLight position={[0, 2, -4]} intensity={40} color="#ffffff" />

      {/* Brand core */}
      <BrandCore color={colors.accent} brass={colors.brass} />

      {/* Social feed cards */}
      <SocialCard
        position={[3.2, 1.2, -1.5]}
        rotation={[0.1, -0.3, 0.05]}
        color={colors.accent}
        brass={colors.brass}
      />
      <SocialCard
        position={[-3.0, -0.8, -2.0]}
        rotation={[0.05, 0.4, -0.08]}
        color={colors.brass}
        brass={colors.accent}
      />

      {/* Camera lens */}
      <CameraLens
        position={[-3.5, 2.0, -1.0]}
        color={colors.accent}
        brass={colors.brass}
      />

      {/* Code wireframe accents */}
      <CodeAccent position={[2.8, -1.5, -0.8]} color={colors.brass} />
      <CodeAccent position={[-1.5, 2.8, -1.5]} color={colors.accent} />

      {/* Wireframe grid floor */}
      <WireframeGrid color={colors.brass} />

      {/* Particles */}
      <Particles color={colors.accent} count={50} />
      <Particles color={colors.brass} count={25} />
    </>
  );
}

/* ── static fallback (SSR / no WebGL / reduced motion) ─────────────── */
function StaticFallback() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div
        className="absolute left-1/2 top-1/2 size-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 55%, #ffffff), var(--accent) 70%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,.3), 0 40px 80px -30px color-mix(in srgb, var(--accent) 45%, transparent)",
        }}
      />
      <div className="absolute left-1/2 top-1/2 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass/40" />
      <div className="absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20" />
    </div>
  );
}

/* ── exported component ────────────────────────────────────────────── */
export default function SceneHero3D() {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanRender(desktop.matches && !reduced.matches);
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  if (!canRender) return <StaticFallback />;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <DigitalStudioScene />
    </Canvas>
  );
}