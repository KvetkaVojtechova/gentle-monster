"use client";

import * as THREE from "three";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Colorway, Finish, FrameShape } from "@/lib/collection";

type Side = 1 | -1;

/** Superellipse outline for one lens opening, deformed to look crushed / upswept. */
function outline(s: FrameShape, a: number, b: number, side: Side, segs = 140) {
  const cx = side * (s.bridge + s.a);
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    const c = Math.cos(t);
    const sn = Math.sin(t);
    const x = a * Math.sign(c) * Math.pow(Math.abs(c), 2 / s.n);
    let y = b * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / s.n);
    const u = (side * (x / s.a) + 1) / 2; // 0 = nose side, 1 = outer side
    y *= y > 0 ? 1 - s.crush * u * 0.6 : 1 - s.crush * u * 0.25;
    y += s.lift * s.b * u * u;
    pts.push(new THREE.Vector2(cx + x, y));
  }
  return pts;
}

function eyeGeometry(s: FrameShape, side: Side) {
  const shape = new THREE.Shape(outline(s, s.a, s.b, side));
  shape.holes.push(new THREE.Path(outline(s, s.a - s.rim, s.b - s.rim, side)));
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: s.depth,
    bevelEnabled: true,
    bevelThickness: Math.min(0.014, s.depth * 0.3),
    bevelSize: Math.min(0.011, s.rim * 0.32),
    bevelSegments: 5,
    steps: 1,
  });
  g.translate(0, 0, -s.depth / 2);
  g.computeVertexNormals();
  return g;
}

function lensGeometry(s: FrameShape, side: Side) {
  const inset = s.rim * 0.6;
  const g = new THREE.ShapeGeometry(new THREE.Shape(outline(s, s.a - inset, s.b - inset, side, 90)));
  // Slight spherical bulge so reflections bend like a real lens.
  const cx = side * (s.bridge + s.a);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const dx = pos.getX(i) - cx;
    const dy = pos.getY(i);
    pos.setZ(i, -(dx * dx + dy * dy) * 0.35);
  }
  g.computeVertexNormals();
  return g;
}

let leatherTex: THREE.Texture | null = null;
function leatherGrain() {
  if (leatherTex || typeof document === "undefined") return leatherTex;
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    // Pebbled grain: coarse cells + fine noise.
    const x = i % size;
    const y = (i / size) | 0;
    const cell = Math.sin(x * 0.9) * Math.sin(y * 0.9) * 40;
    const v = 128 + cell + (Math.random() - 0.5) * 90;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  leatherTex = new THREE.CanvasTexture(c);
  leatherTex.wrapS = leatherTex.wrapT = THREE.RepeatWrapping;
  leatherTex.repeat.set(6, 6);
  return leatherTex;
}

function frameMaterial(finish: Finish, color: string) {
  if (finish === "metal") {
    return new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: 0.16, envMapIntensity: 1.4 });
  }
  if (finish === "leather") {
    const grain = leatherGrain();
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.62,
      bumpMap: grain ?? undefined,
      bumpScale: 2.5,
      roughnessMap: grain ?? undefined,
      sheen: 1,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color(color).lerp(new THREE.Color("#ffffff"), 0.35),
      clearcoat: 0.15,
      clearcoatRoughness: 0.4,
    });
  }
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.2,
  });
}

function lensMaterial(color: string, lite: boolean) {
  const light = new THREE.Color(color).getHSL({ h: 0, s: 0, l: 0 }).l > 0.6;
  // Transmission samples the (transparent) canvas background and turns clear
  // lenses milky, so clear lenses use thin reflective glass instead.
  if (lite || light) {
    return new THREE.MeshPhysicalMaterial({
      color,
      transparent: true,
      opacity: light ? 0.18 : 0.88,
      roughness: 0.02,
      metalness: 0.1,
      clearcoat: 1,
      envMapIntensity: 2,
      side: THREE.DoubleSide,
    });
  }
  return new THREE.MeshPhysicalMaterial({
    color: light ? "#ffffff" : color,
    transmission: light ? 1 : 0.35,
    thickness: 0.04,
    ior: 1.55,
    roughness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0,
    envMapIntensity: 2.2,
    attenuationColor: new THREE.Color(color),
    attenuationDistance: light ? 2 : 0.08,
    side: THREE.DoubleSide,
  });
}

const stitchMat = new THREE.MeshStandardMaterial({ color: "#f6f3ec", roughness: 0.9 });

type Props = {
  shape: FrameShape;
  colorway: Colorway;
  /** 0 = assembled, 1 = fully exploded. Read every frame. */
  explode?: RefObject<number>;
  rimStitch?: boolean;
  /** Cheaper lens material for small/multiple canvases. */
  lite?: boolean;
} & Omit<React.JSX.IntrinsicElements["group"], "ref">;

export function Glasses({ shape: s, colorway, explode, rimStitch, lite = false, ...group }: Props) {
  const geo = useMemo(() => {
    const eyeL = eyeGeometry(s, -1);
    const eyeR = eyeGeometry(s, 1);
    const lensL = lensGeometry(s, -1);
    const lensR = lensGeometry(s, 1);

    const bridgeR = Math.max(s.rim * 0.42, 0.014);
    const bx = s.bridge + s.rim * 0.5;
    const by = s.b * 0.35;
    const bridge = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-bx, by, 0),
        new THREE.Vector3(0, by + s.b * 0.35 + 0.03, 0),
        new THREE.Vector3(bx, by, 0),
      ),
      32,
      bridgeR,
      12,
      false,
    );

    const thin = s.rim < 0.03;
    const templeR = thin ? 0.017 : 0.03;
    const temple = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -0.55),
        new THREE.Vector3(0, -0.015, -1.0),
        new THREE.Vector3(0, -0.07, -1.25),
        new THREE.Vector3(0, -0.2, -1.42),
      ]),
      80,
      templeR,
      14,
      false,
    );
    const hinge = new THREE.BoxGeometry(templeR * 1.4, templeR * 2.6, 0.09);

    // Hinge sits on the outer top corner of each eye.
    const hingeX = s.bridge + 2 * s.a - s.rim * 0.3;
    const hingeY = s.b * 0.42 + s.lift * s.b * 0.9;

    // Rim stitches: sample the outer outline and place dashes along it.
    const rimPts = rimStitch
      ? ([1, -1] as Side[]).flatMap((side) => {
          const o = outline(s, s.a - s.rim * 0.5, s.b - s.rim * 0.5, side, 44);
          return o.map((p, i) => {
            const n = o[(i + 1) % o.length];
            return { x: p.x, y: p.y, angle: Math.atan2(n.y - p.y, n.x - p.x) };
          });
        })
      : [];

    return { eyeL, eyeR, lensL, lensR, bridge, temple, templeR, hinge, hingeX, hingeY, rimPts };
  }, [s, rimStitch]);

  const mats = useMemo(() => {
    const front = frameMaterial(colorway.finish, colorway.frame);
    const temple = frameMaterial(colorway.templeFinish ?? colorway.finish, colorway.templeColor ?? colorway.frame);
    const lens = lensMaterial(colorway.lens, lite);
    return { front, temple, lens };
  }, [colorway, lite]);

  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => m.dispose());
    },
    [mats],
  );

  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const lensL = useRef<THREE.Mesh>(null);
  const lensR = useRef<THREE.Mesh>(null);
  const bridge = useRef<THREE.Mesh>(null);
  const templeL = useRef<THREE.Group>(null);
  const templeR = useRef<THREE.Group>(null);
  const stitchL = useRef<THREE.Group>(null);
  const stitchR = useRef<THREE.Group>(null);
  const e = useRef(0);

  useFrame((_, dt) => {
    if (!explode) return;
    e.current = THREE.MathUtils.damp(e.current, explode.current ?? 0, 6, dt);
    const k = e.current;
    if (eyeL.current) eyeL.current.position.x = -0.22 * k;
    if (eyeR.current) eyeR.current.position.x = 0.22 * k;
    if (lensL.current) lensL.current.position.set(-0.3 * k, 0, 0.03 + 0.55 * k);
    if (lensR.current) lensR.current.position.set(0.3 * k, 0, 0.03 + 0.55 * k);
    if (bridge.current) bridge.current.position.y = 0.32 * k;
    if (templeL.current) {
      templeL.current.position.x = -geo.hingeX - 0.55 * k;
      templeL.current.rotation.y = 0.07 + 0.35 * k;
    }
    if (templeR.current) {
      templeR.current.position.x = geo.hingeX + 0.55 * k;
      templeR.current.rotation.y = -0.07 - 0.35 * k;
    }
    if (stitchL.current) stitchL.current.position.x = -0.18 * k;
    if (stitchR.current) stitchR.current.position.x = 0.18 * k;
  });

  const templeZ = -s.depth / 2;

  return (
    <group {...group}>
      <mesh ref={eyeL} geometry={geo.eyeL} material={mats.front} castShadow />
      <mesh ref={eyeR} geometry={geo.eyeR} material={mats.front} castShadow />
      <mesh ref={bridge} geometry={geo.bridge} material={mats.front} />
      {/* Lens group pushed slightly forward so the bulge sits inside the rim. */}
      <mesh ref={lensL} geometry={geo.lensL} material={mats.lens} position={[0, 0, 0.03]} renderOrder={2} />
      <mesh ref={lensR} geometry={geo.lensR} material={mats.lens} position={[0, 0, 0.03]} renderOrder={2} />

      {geo.rimPts.map((p, i) =>
        i % 2 === 0 ? (
          <mesh
            key={i}
            material={stitchMat}
            position={[p.x, p.y, s.depth / 2 + 0.006]}
            rotation={[0, 0, p.angle]}
          >
            <boxGeometry args={[0.018, 0.004, 0.004]} />
          </mesh>
        ) : null,
      )}

      {([-1, 1] as Side[]).map((side) => (
        <group
          key={side}
          ref={side === -1 ? templeL : templeR}
          position={[side * geo.hingeX, geo.hingeY, templeZ]}
          rotation={[0, -side * 0.07, 0]}
        >
          <mesh geometry={geo.hinge} material={mats.front} position={[0, 0, -0.03]} />
          <mesh geometry={geo.temple} material={mats.temple} scale={[0.55, 1.35, 1]} castShadow />
          {/* Four white stitches on the outer face of each temple. */}
          <group ref={side === -1 ? stitchL : stitchR}>
            {[0, 1, 2, 3].map((i) => (
              <mesh
                key={i}
                material={stitchMat}
                position={[side * (geo.templeR * 0.55 + 0.002), 0, -0.16 - i * 0.055]}
              >
                <boxGeometry args={[0.004, geo.templeR * 1.5, 0.007]} />
              </mesh>
            ))}
          </group>
        </group>
      ))}
    </group>
  );
}
