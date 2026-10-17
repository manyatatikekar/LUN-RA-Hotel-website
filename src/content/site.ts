/**
 * Single source of truth for the property's identity.
 *
 * Anything set to `null` / empty is deliberately unverified — the UI hides or
 * softens those pieces instead of inventing facts. Fill them in with real data.
 */
export const site = {
  name: "Lunéra",
  descriptor: "Hotel & Residences",
  tagline: "Some places stay with you",
  description:
    "A luxury hotel experience built around a slower rhythm, thoughtful hospitality and moments worth remembering.",

  /** Verified contact details. Leave `null` until confirmed. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },

  /** Only rendered when an href is provided. */
  social: [
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
    { label: "LinkedIn", href: "" },
  ],

  /**
   * Set `mapEmbedUrl` (e.g. a Google Maps / OpenStreetMap embed URL) once the
   * real address is verified. Until then the location section shows no map.
   */
  location: {
    mapEmbedUrl: null as string | null,
  },

  /**
   * Reservation backend. When `null` the booking form is a front-end
   * prototype and says so. To go live, point this at your booking engine
   * (e.g. a hosted booking URL) or wire `submitReservation` in
   * src/components/booking/ReservationForm.tsx to your API.
   */
  bookingUrl: null as string | null,
} as const;

export const nav = [
  { label: "Stay", href: "/#stay" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Dining", href: "/#dining" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/#contact" },
] as const;
