"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Room } from "@/content/rooms";
import { Photo } from "@/components/ui/Photo";

type Props = { room: Room; onClose: () => void; onReserve: () => void };

/** Native <dialog>: focus trap, Escape and inert background come for free. */
export function RoomDialog({ room, onClose, onReserve }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="room-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className="m-auto w-[min(70rem,94vw)] max-w-none overflow-hidden bg-ivory p-0 text-ink backdrop:bg-forest-deep/80 backdrop:backdrop-blur-sm"
    >
      <div className="grid md:grid-cols-2">
        <Photo photo={room.photo} ratio="4/3" sizes="(min-width:768px) 35vw, 94vw" className="md:!aspect-auto md:min-h-[32rem]" />
        <div className="relative flex flex-col justify-center p-8 md:p-14">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-12 w-12 place-items-center text-forest"
          >
            <span className="absolute h-px w-6 rotate-45 bg-current" />
            <span className="absolute h-px w-6 -rotate-45 bg-current" />
          </button>
          <p className="eyebrow mb-4">Room details</p>
          <h3 id="room-dialog-title" className="display h-md text-forest">{room.name}</h3>
          <p className="mt-5 text-ink/80">{room.blurb}</p>
          <ul className="mt-7 divide-y hairline border-y hairline text-sm">
            {room.details.map((d) => (
              <li key={d} className="py-3">{d}</li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-stone">
            Room sizes, rates and availability are confirmed at the time of enquiry.
          </p>
          <Link
            href="/#reserve"
            onClick={() => {
              onReserve();
              ref.current?.close();
            }}
            className="btn btn--solid mt-8 self-start"
          >
            Reserve this room
          </Link>
        </div>
      </div>
    </dialog>
  );
}
