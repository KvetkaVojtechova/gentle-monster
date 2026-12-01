"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { Glasses } from "./Glasses";
import { Studio } from "./Studio";
import type { Colorway, Piece } from "@/lib/collection";

function useInView<T extends Element>(ref: RefObject<T | null>, margin = "200px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
}

/** Shrinks its children on narrow canvases so the frame never overflows the sides. */
function Fit({ width, children }: { width: number; children: React.ReactNode }) {
  const vw = useThree((s) => s.viewport.width);
  return <group scale={Math.min(1, vw / width)}>{children}</group>;
}

/* ---------------- Hero ---------------- */

function HeroRig({ piece, colorway }: { piece: Piece; colorway: Colorway }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const p = Math.min(window.scrollY / window.innerHeight, 1.2);
    const t = state.clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.current.x * 0.45 + p * 1.6 + Math.sin(t * 0.3) * 0.08, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.18 + p * 0.25, 4, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, p * 0.9, 5, dt);
    const sc = 1 - p * 0.25;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, sc, 5, dt));
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <Glasses shape={piece.shape} colorway={colorway} rimStitch={piece.slug === "floating-stitch"} />
      </Float>
    </group>
  );
}

export function HeroScene({ piece }: { piece: Piece }) {
  return (
    <Canvas camera={{ position: [0, 0.1, 3.6], fov: 32 }} dpr={[1, 2]} gl={{ antialias: true }}>
      <Suspense fallback={null}>
        <Studio cool />
        <Fit width={2}>
          <HeroRig piece={piece} colorway={piece.colorways[0]} />
        </Fit>
      </Suspense>
    </Canvas>
  );
}

/* ---------------- Anatomy (exploded view) ---------------- */

function AnatomyRig({ piece, progress }: { piece: Piece; progress: RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const explode = useRef(0);
  useFrame((state, dt) => {
    const p = progress.current ?? 0;
    // Explode during the first half, hold, then reassemble at the end.
    explode.current = p < 0.15 ? 0 : p < 0.55 ? (p - 0.15) / 0.4 : p < 0.8 ? 1 : 1 - (p - 0.8) / 0.2;
    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.6 + p * 1.2, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.25 - p * 0.15, 4, dt);
    g.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
  });
  return (
    <group ref={group}>
      <Glasses shape={piece.shape} colorway={piece.colorways[1]} explode={explode} />
    </group>
  );
}

export function AnatomyScene({ piece, progress }: { piece: Piece; progress: RefObject<number> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap);
  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.35, 4.2], fov: 32 }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Studio shadows={false} />
          <Fit width={3.4}>
            <AnatomyRig piece={piece} progress={progress} />
          </Fit>
        </Suspense>
      </Canvas>
    </div>
  );
}

/* ---------------- Grid card ---------------- */

function CardRig({ piece, hover }: { piece: Piece; hover: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!g.current) return;
    g.current.rotation.y += dt * (hover ? 1.1 : 0.25);
    const tilt = hover ? 0.12 : 0.05;
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, tilt, 4, dt);
  });
  return (
    <group ref={g} rotation={[0.05, -0.5, 0]}>
      <Glasses shape={piece.shape} colorway={piece.colorways[0]} lite rimStitch={piece.slug === "floating-stitch"} />
    </group>
  );
}

export function CardScene({ piece, hover }: { piece: Piece; hover: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, "0px");
  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas frameloop={inView ? "always" : "never"} camera={{ position: [0, 0.25, 3.7], fov: 30 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <Studio />
          <Fit width={1.9}>
            <CardRig piece={piece} hover={hover} />
          </Fit>
        </Suspense>
      </Canvas>
    </div>
  );
}

/* ---------------- Product viewer ---------------- */

export function ProductScene({ piece, colorway }: { piece: Piece; colorway: Colorway }) {
  return (
    <Canvas camera={{ position: [1.6, 0.5, 3.1], fov: 30 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <Studio cool />
        <Fit width={2.1}>
          <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.2}>
          <Glasses shape={piece.shape} colorway={colorway} rimStitch={piece.slug === "floating-stitch"} />
        </Float>
        </Fit>
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.6}
          enablePan={false}
          minDistance={2.2}
          maxDistance={5.5}
          minPolarAngle={Math.PI * 0.25}
          maxPolarAngle={Math.PI * 0.62}
          target={[0, 0, -0.35]}
        />
      </Suspense>
    </Canvas>
  );
}
