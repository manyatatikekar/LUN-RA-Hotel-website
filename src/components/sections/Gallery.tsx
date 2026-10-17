"use client";

import { useRef, useState } from "react";
import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Lightbox } from "./Lightbox";

/** Curated, hand-placed grid — each cell chosen for rhythm, not auto-flowed. */
const items = [
  { photo: img.arrival, span: "md:col-span-7 md:row-span-2", ratio: "4/3", dir: "left" as const },
  { photo: img.roomWood, span: "md:col-span-5", ratio: "4/3", dir: "right" as const },
  { photo: img.lodgePool, span: "md:col-span-5", ratio: "4/3", dir: "right" as const },
  { photo: img.suite, span: "md:col-span-4", ratio: "4/5", dir: "up" as const },
  { photo: img.duskPool, span: "md:col-span-4", ratio: "1/1", dir: "up" as const },
  { photo: img.palmsDusk, span: "md:col-span-4", ratio: "4/5", dir: "up" as const },
  { photo: img.restaurant, span: "md:col-span-8", ratio: "16/9", dir: "left" as const },
  { photo: img.roomSun, span: "md:col-span-4", ratio: "4/5", dir: "right" as const },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  return (
    <section id="gallery" className="section-pad bg-cream">
      <div className="wrap">
        <header className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-7">Gallery</p>
            <TextReveal
              className="display h-lg"
              lines={["A closer", <em key="g">look.</em>]}
            />
          </div>
          <p className="lede">Select any photograph to view it full screen. Use the arrow keys to move between them.</p>
        </header>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          {items.map((it, i) => (
            <li key={it.photo.src} className={it.span}>
              <Mask direction={it.dir} delay={(i % 3) * 0.1} className="h-full">
                <button
                  type="button"
                  className="group block h-full w-full cursor-zoom-in text-left"
                  aria-label={`Open photograph: ${it.photo.alt}`}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setIndex(i);
                  }}
                >
                  <Photo
                    photo={it.photo}
                    ratio={it.ratio}
                    zoom
                    className="!h-full"
                    sizes="(min-width:768px) 50vw, 100vw"
                  />
                </button>
              </Mask>
            </li>
          ))}
        </ul>
      </div>

      {index !== null && (
        <Lightbox
          photos={items.map((i) => i.photo)}
          index={index}
          onIndex={setIndex}
          onClose={() => {
            setIndex(null);
            trigger.current?.focus();
          }}
        />
      )}
    </section>
  );
}
