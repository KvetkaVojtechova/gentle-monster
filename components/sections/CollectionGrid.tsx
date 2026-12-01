"use client";

import Link from "next/link";
import { useState } from "react";
import { CardScene } from "@/components/three/Scenes";
import { collection, type Piece } from "@/lib/collection";

function Card({ piece, index }: { piece: Piece; index: number }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      href={`/collection/${piece.slug}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="reveal group relative flex flex-col border-white/10 md:border-l"
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <div className="mono flex items-center justify-between px-5 pt-5 text-[11px] uppercase tracking-[0.16em] text-white/50">
        <span>{piece.code}</span>
        <span>{piece.kind}</span>
      </div>
      <div className="relative aspect-[4/3] w-full">
        <CardScene piece={piece} hover={hover} />
      </div>
      <div className="flex items-end justify-between gap-4 px-5 pb-6">
        <div>
          <h3 className="display text-xl md:text-2xl">{piece.name}</h3>
          <p className="mt-1 text-sm text-white/55">{piece.tagline}</p>
        </div>
        <div className="flex shrink-0 gap-1.5 pb-1">
          {piece.colorways.map((c) => (
            <span
              key={c.id}
              title={c.name}
              className="h-3 w-3 rounded-full border border-white/25"
              style={{ background: c.frame }}
            />
          ))}
        </div>
      </div>
      <span className="pointer-events-none absolute inset-0 bg-white/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </Link>
  );
}

export function CollectionGrid() {
  return (
    <section id="collection" className="border-t border-white/10">
      <div className="flex flex-col justify-between gap-6 px-5 py-16 md:flex-row md:items-end md:px-8 md:py-24">
        <h2 className="display reveal text-5xl leading-[0.9] md:text-8xl">
          The
          <br />
          Collection
        </h2>
        <p className="reveal max-w-sm text-sm leading-relaxed text-white/60">
          Six studies from the deconstruction line, built in real time. Open one to turn it in your hand and switch
          finishes.
        </p>
      </div>
      <div className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3 [&>*]:border-b">
        {collection.map((p, i) => (
          <Card key={p.slug} piece={p} index={i} />
        ))}
      </div>
    </section>
  );
}
