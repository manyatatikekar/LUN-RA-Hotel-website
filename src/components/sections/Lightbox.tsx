"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Photo } from "@/content/images";

type Props = {
  photos: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

/** Accessible lightbox: native dialog, arrow-key + swipe navigation, caption. */
export function Lightbox({ photos, index, onIndex, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const n = photos.length;
  const go = (d: number) => onIndex((index + d + n) % n);
  const photo = photos[index];

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <dialog
      ref={ref}
      aria-label="Photo gallery"
      onClose={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="on-dark fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-forest-deep p-0 text-ivory"
    >
      <div className="relative h-full w-full">
        <div className="absolute inset-x-0 top-0 bottom-24 sm:bottom-20">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            className="object-contain p-3 sm:p-10"
            priority
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 pb-5 sm:px-10">
          <p className="max-w-[60%] text-xs leading-snug text-ivory/75 sm:text-sm">{photo.alt}</p>
          <div className="flex items-center gap-1">
            <span className="mr-3 text-xs tracking-[0.2em] text-ivory/60" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className="grid h-12 w-12 place-items-center border border-ivory/25 transition-colors hover:bg-ivory hover:text-forest-deep">
              <svg width="16" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true"><path d="M18 5H2M6 1L2 5l4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photograph" className="grid h-12 w-12 place-items-center border border-ivory/25 transition-colors hover:bg-ivory hover:text-forest-deep">
              <svg width="16" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close gallery"
          className="absolute right-3 top-3 grid h-12 w-12 place-items-center"
        >
          <span className="absolute h-px w-6 rotate-45 bg-current" />
          <span className="absolute h-px w-6 -rotate-45 bg-current" />
        </button>
      </div>
    </dialog>
  );
}
