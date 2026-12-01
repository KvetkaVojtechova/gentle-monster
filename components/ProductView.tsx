"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductScene } from "@/components/three/Scenes";
import type { Piece } from "@/lib/collection";

export function ProductView({ piece, prev, next }: { piece: Piece; prev: Piece; next: Piece }) {
  const [cw, setCw] = useState(piece.colorways[0]);

  return (
    <main className="min-h-[100svh]">
      <section className="relative grid min-h-[100svh] lg:grid-cols-[1.6fr_1fr]">
        <div className="relative h-[62svh] lg:h-auto">
          <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
          <p
            className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[14vw] leading-none text-white/[0.05] lg:text-[10vw]"
            aria-hidden
          >
            {piece.code}
          </p>
          <div className="absolute inset-0">
            <ProductScene piece={piece} colorway={cw} />
          </div>
          <p className="mono pointer-events-none absolute bottom-5 left-5 text-[11px] uppercase tracking-[0.16em] text-white/45 md:left-8">
            Drag to rotate · Scroll to zoom
          </p>
        </div>

        <aside className="flex flex-col justify-center gap-8 border-white/10 px-5 py-10 md:px-10 lg:border-l lg:pt-24">
          <div>
            <Link href="/#collection" className="mono text-[11px] uppercase tracking-[0.16em] text-white/50 hover:text-white">
              ← Collection
            </Link>
            <p className="mono mt-8 text-[11px] uppercase tracking-[0.16em] text-white/50">
              {piece.code} · {piece.kind}
            </p>
            <h1 className="display mt-2 text-4xl leading-[0.95] md:text-6xl">{piece.name}</h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{piece.description}</p>
          </div>

          <div>
            <p className="mono mb-3 text-[11px] uppercase tracking-[0.16em] text-white/50">
              Finish — <span className="text-white">{cw.name}</span>
            </p>
            <div className="flex gap-3">
              {piece.colorways.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCw(c)}
                  aria-label={c.name}
                  aria-pressed={c.id === cw.id}
                  className={`relative h-10 w-10 rounded-full border transition ${
                    c.id === cw.id ? "border-white ring-1 ring-white ring-offset-4 ring-offset-[#08080a]" : "border-white/25 hover:border-white/60"
                  }`}
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${c.lens} 0 30%, ${c.frame} 31%)`,
                  }}
                />
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-2 border-t border-white/10">
            {piece.specs.map((s) => (
              <div key={s.label} className="border-b border-white/10 py-3 pr-4">
                <dt className="mono text-[10px] uppercase tracking-[0.16em] text-white/45">{s.label}</dt>
                <dd className="mt-1 text-sm">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center gap-4">
            <span className="stitches" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/50">Concept study · not for sale</span>
          </div>
        </aside>
      </section>

      <nav className="grid grid-cols-2 border-t border-white/10">
        <Link href={`/collection/${prev.slug}`} className="group border-r border-white/10 px-5 py-8 md:px-8">
          <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/45">← Previous</span>
          <span className="display mt-1 block text-xl transition-transform group-hover:-translate-x-1 md:text-3xl">{prev.name}</span>
        </Link>
        <Link href={`/collection/${next.slug}`} className="group px-5 py-8 text-right md:px-8">
          <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/45">Next →</span>
          <span className="display mt-1 block text-xl transition-transform group-hover:translate-x-1 md:text-3xl">{next.name}</span>
        </Link>
      </nav>
    </main>
  );
}
