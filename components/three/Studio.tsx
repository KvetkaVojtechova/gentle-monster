"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

/**
 * Local, procedural studio lighting (no HDR download): long strip lights give
 * the hard, futuristic reflections on lenses and polished acetate.
 */
export function Studio({ shadows = true, cool = false }: { shadows?: boolean; cool?: boolean }) {
  return (
    <>
      <Environment resolution={512} frames={1}>
        <color attach="background" args={["#050506"]} />
        <Lightformer form="rect" intensity={5} position={[0, 6, 0]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={3} position={[-6, 1.5, 1]} scale={[0.35, 14, 1]} />
        <Lightformer form="rect" intensity={3} position={[6, 1.5, 1]} scale={[0.35, 14, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[0, 0.4, 6]} scale={[14, 0.18, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[0, -0.6, 6]} scale={[14, 0.08, 1]} />
        <Lightformer form="ring" intensity={2} position={[2.5, 2, 5]} scale={1.4} />
        <Lightformer
          form="rect"
          intensity={cool ? 2.5 : 1.2}
          color={cool ? "#9cc7ff" : "#ffe9d6"}
          position={[-3, -3, 3]}
          scale={[6, 1, 1]}
        />
      </Environment>
      <ambientLight intensity={0.15} />
      {shadows && (
        <ContactShadows position={[0, -0.55, 0]} opacity={0.7} scale={5} blur={2.6} far={1.2} resolution={512} color="#000" />
      )}
    </>
  );
}
