"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { rooms, type Room } from "@/content/rooms";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";
import { Arrow } from "@/components/ui/Icons";
import { RoomDialog } from "./RoomDialog";

export function Rooms() {
  const [active, setActive] = useState<Room | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const open = (room: Room, el: HTMLElement) => {
    lastTrigger.current = el;
    setActive(room);
  };
  const close = () => {
    setActive(null);
    lastTrigger.current?.focus();
  };

  // Let the reservation form know which room was picked.
  const reserve = (room: Room) => {
    window.dispatchEvent(new CustomEvent("reserve:room", { detail: room.name }));
  };

  useEffect(() => {
    if (!active) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="stay" className="section-pad bg-cream">
      <div className="wrap">
        <header className="mb-20 grid gap-8 md:mb-28 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-7">Stay</p>
            <TextReveal
              className="display h-lg"
              lines={["Rooms & suites,", <em key="a">each its own mood.</em>]}
            />
          </div>
          <p className="lede md:col-span-4 md:col-start-9">
            Four ways to stay, one shared sensibility: warm materials, generous light and a view that earns its place.
          </p>
        </header>

        <div className="space-y-24 md:space-y-36">
          {rooms.map((room, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={room.slug}
                className="group grid items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <Mask
                  direction={flip ? "right" : "left"}
                  parallax={4}
                  className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}
                >
                  <Photo
                    photo={room.photo}
                    ratio="4/3"
                    zoom
                    sizes="(min-width:768px) 58vw, 100vw"
                  />
                </Mask>

                <Stagger
                  className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-2" : "md:col-start-9"}`}
                >
                  <p className="eyebrow mb-5">{String(i + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}</p>
                  <h3 className="display h-md text-forest">{room.name}</h3>
                  <p className="lede mt-5 text-ink">{room.blurb}</p>
                  <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem] uppercase tracking-[0.16em] text-stone">
                    {room.details.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="h-px w-3 bg-champagne-deep" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <button
                      type="button"
                      className="link-u text-forest"
                      onClick={(e) => open(room, e.currentTarget)}
                      aria-haspopup="dialog"
                    >
                      View details <Arrow />
                    </button>
                    <Link
                      href="/#reserve"
                      onClick={() => reserve(room)}
                      className="btn btn--ghost-dark"
                    >
                      Reserve
                    </Link>
                  </div>
                </Stagger>
              </article>
            );
          })}
        </div>
      </div>

      {active && <RoomDialog room={active} onClose={close} onReserve={() => reserve(active)} />}
    </section>
  );
}
