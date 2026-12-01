"use client";

import { HeroScene } from "@/components/three/Scenes";
import { collection } from "@/lib/collection";

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[520px] overflow-hidden">
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />

      {/* Giant type sits behind the 3D frame. */}
      <h1 className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[17vw] leading-[0.8] text-white/[0.06]">
        DECON
        <br />
        STRUCT
      </h1>

      <div className="absolute inset-0">
        <HeroScene piece={collection[4]} />
      </div>

      <div className="mono pointer-events-none absolute inset-x-5 bottom-6 grid grid-cols-2 gap-6 text-[11px] uppercase tracking-[0.16em] text-white/60 md:inset-x-8 md:grid-cols-4">
        <p>
          Fourth collaboration
          <br />
          <span className="text-white">Deconstruction</span>
        </p>
        <p>
          68 pieces
          <br />
          <span className="text-white">43 sun / 25 optical</span>
        </p>
        <p className="hidden md:block">
          Signature
          <br />
          <span className="stitches mt-2" aria-label="four white stitches">
            <i />
            <i />
            <i />
            <i />
          </span>
        </p>
        <p className="hidden text-right md:block">
          Drag · Scroll
          <br />
          <span className="text-white">↓</span>
        </p>
      </div>

      <p className="mono pointer-events-none absolute left-5 top-20 max-w-[16rem] text-[11px] uppercase leading-relaxed tracking-[0.14em] text-white/50 md:left-8">
        Familiar silhouettes, crushed and rebuilt. A real-time study in volume, leather and stitch.
      </p>
    </section>
  );
}
