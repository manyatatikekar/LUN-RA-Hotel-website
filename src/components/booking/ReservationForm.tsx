"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { rooms } from "@/content/rooms";
import { Arrow } from "@/components/ui/Icons";

type Status =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "prototype" };


/**
 * Reservation entry point.
 *
 * No booking backend is connected, so this is a FRONT-END PROTOTYPE: it
 * validates the request and says plainly that nothing was sent or booked.
 * To go live either:
 *   - set `site.bookingUrl` (the user is sent there with the dates as query
 *     params), or
 *   - replace the "prototype" branch in `onSubmit` with a POST to your API /
 *     booking engine (Mews, Cloudbeds, SiteMinder, Little Hotelier, a custom
 *     route handler, …) and show its real confirmation.
 */
export function ReservationForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [room, setRoom] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>();

  useEffect(() => setMinDate(new Date().toISOString().slice(0, 10)), []);

  useEffect(() => {
    const onRoom = (e: Event) => setRoom((e as CustomEvent<string>).detail);
    window.addEventListener("reserve:room", onRoom);
    return () => window.removeEventListener("reserve:room", onRoom);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const inD = String(f.get("checkin"));
    const outD = String(f.get("checkout"));
    if (!inD || !outD) return setStatus({ kind: "error", message: "Please choose both a check-in and a check-out date." });
    if (outD <= inD) return setStatus({ kind: "error", message: "Check-out must be after check-in." });

    if (site.bookingUrl) {
      const url = new URL(site.bookingUrl);
      url.searchParams.set("checkin", inD);
      url.searchParams.set("checkout", outD);
      url.searchParams.set("guests", String(f.get("guests")));
      window.location.assign(url.toString());
      return;
    }
    setStatus({ kind: "prototype" });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="on-dark" aria-describedby="reserve-status">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        <div className="field">
          <label htmlFor="checkin">Check-in</label>
          <input id="checkin" name="checkin" type="date" min={minDate} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="checkout">Check-out</label>
          <input id="checkout" name="checkout" type="date" min={checkIn || minDate} required />
        </div>
        <div className="field">
          <label htmlFor="guests">Guests</label>
          <select id="guests" name="guests" defaultValue="2">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="room">Room</label>
          <select id="room" name="room" value={room} onChange={(e) => setRoom(e.target.value)}>
            <option value="">Any room</option>
            {rooms.map((r) => (
              <option key={r.slug} value={r.name}>{r.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn--solid">
          Check availability <Arrow />
        </button>
        <div id="reserve-status" role="status" aria-live="polite" className="text-sm leading-relaxed">
          {status.kind === "error" && <p className="text-[#e9b8a6]">{status.message}</p>}
          {status.kind === "prototype" && (
            <p className="max-w-xl border-l border-champagne pl-4 text-ivory/85">
              <strong className="font-semibold text-champagne">Prototype only.</strong>{" "}
              No booking system is connected yet, so nothing has been sent, held or confirmed.
              Once a booking engine is configured, this button will check live availability.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
