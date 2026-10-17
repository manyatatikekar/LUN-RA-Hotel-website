import { img, type Photo } from "./images";

/**
 * Room categories. Copy describes only what is visible in the photography.
 * No sizes, rates or availability are stated — add those from the property's
 * real data (or a booking engine) once confirmed.
 */
export type Room = {
  slug: string;
  name: string;
  blurb: string;
  details: string[];
  photo: Photo;
};

export const rooms: Room[] = [
  {
    slug: "timber-room",
    name: "The Timber Room",
    blurb:
      "Warm wood, low light and a bed set close to the floor. A quiet room made for early nights and late mornings.",
    details: ["Timber interiors", "Garden-facing windows", "Low-set bed"],
    photo: img.roomWood,
  },
  {
    slug: "terrace-room",
    name: "The Terrace Room",
    blurb:
      "A room that opens onto its own timber deck, with the landscape doing most of the talking.",
    details: ["Private deck", "Open landscape views", "Daybed seating"],
    photo: img.terrace,
  },
  {
    slug: "glass-suite",
    name: "The Glass Suite",
    blurb:
      "Our most open space — a floating bed, a glass-walled bathroom and light from every direction.",
    details: ["Glass-walled bathroom", "Floor-to-ceiling views", "Separate lounge"],
    photo: img.suite,
  },
  {
    slug: "evening-room",
    name: "The Evening Room",
    blurb:
      "Deep timber panelling and soft, layered lighting give this room a hushed, after-dark character.",
    details: ["Panelled walls", "Layered lighting", "Writing nook"],
    photo: img.roomDark,
  },
];
