"use client";

import { useEffect, useRef, useState } from "react";
import { AnatomyScene } from "@/components/three/Scenes";
import { collection } from "@/lib/collection";

const steps = [
  {
    no: "01",
    title: "The crush",
    body: "Each front starts as a familiar shape, then is compressed on its outer edge and set again. The deformation is kept, not corrected.",
  },
  {
    no: "02",
    title: "Volume",
    body: "Rims are cut thick so the frame reaches past the face and widens the edge of sight.",
  },
  {
    no: "03",
    title: "Lens",
    body: "A curved lens catches the light like a lit window. Dark lenses read as mirrors; clear ones barely exist.",
  },
  {
    no: "04",
    title: "Four stitches",
    body: "The house signature: four white stitches on every temple. On slimmer frames they leave the temple and drift along the rim.",
  },
];

export function Anatomy() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = section.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = Math.min(Math.max(-r.top / total, 0), 1);
        progress.current = p;
        setActive(Math.min(steps.length - 1, Math.floor(p * steps.length)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="anatomy" ref={section} className="relative h-[400vh] border-t border-white/10">
      <div className="sticky top-0 grid h-[100svh] grid-rows-[1fr_auto] overflow-hidden md:grid-cols-[1.4fr_1fr] md:grid-rows-1">
        <div className="relative">
          <div className="grid-lines absolute inset-0 opacity-40" aria-hidden />
          <p className="mono absolute left-5 top-20 text-[11px] uppercase tracking-[0.16em] text-white/50 md:left-8">
            Anatomy / exploded view
          </p>
          <AnatomyScene piece={collection[0]} progress={progress} />
        </div>

        <div className="flex flex-col justify-center gap-2 px-5 pb-10 md:px-10 md:pb-0">
          {steps.map((s, i) => (
            <div
              key={s.no}
              className={`border-t border-white/10 py-4 transition-all duration-700 md:py-6 ${
                i === active ? "opacity-100" : "opacity-25"
              }`}
            >
              <div className="mono mb-2 flex items-center gap-3 text-[11px] tracking-[0.16em] text-white/50">
                <span>{s.no}</span>
                <span className="h-px flex-1 bg-white/10">
                  <span
                    className="block h-px bg-white transition-[width] duration-700"
                    style={{ width: i === active ? "100%" : i < active ? "100%" : "0%" }}
                  />
                </span>
              </div>
              <h3 className="display text-2xl md:text-4xl">{s.title}</h3>
              <p
                className={`mt-2 max-w-md text-sm leading-relaxed text-white/70 transition-all duration-700 ${
                  i === active ? "max-h-40" : "max-h-0 overflow-hidden md:max-h-40"
                }`}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
