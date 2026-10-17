import { img, type Photo } from "./images";

/**
 * JOURNAL CONTENT STRUCTURE
 *
 * The journal is typed static data so it deploys with no backend, and every
 * consumer (cards, index, article page) reads through `getAllPosts()` /
 * `getPost()` in src/lib/journal.ts — never this array directly.
 *
 * Connecting a CMS later (Sanity, Contentful, Payload, Strapi, Notion…):
 *   1. Map the CMS entry to the `Post` type below.
 *   2. Re-implement `getAllPosts()` / `getPost()` in src/lib/journal.ts to
 *      fetch from the CMS. No component needs to change.
 *   3. Keep `generateStaticParams` + revalidation (or a webhook) so new
 *      articles appear without a redeploy.
 *
 * NOTE: the entries below are SAMPLE editorial copy to demonstrate layout.
 * They make no claims about real events, openings or offers — replace them.
 */
export type PostCategory = "Journal" | "Seasonal" | "Design" | "Events";

export type Post = {
  slug: string;
  title: string;
  category: PostCategory;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  excerpt: string;
  cover: Photo;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "the-case-for-a-slower-morning",
    title: "The case for a slower morning",
    category: "Journal",
    date: "2026-09-12",
    excerpt:
      "What changes when the first hour of the day has nowhere to be — and how to design a stay around it.",
    cover: img.roomSun,
    body: [
      "Most travel is planned from the outside in: the sights, the bookings, the schedule. A slower morning reverses that. You begin with a window, a cup of something warm and no obligation at all.",
      "It sounds small. In practice it is the difference between a trip you remember in lists and one you remember in feelings. Light moving across a floor. The sound of water from a garden you haven’t yet explored.",
      "If you take one habit from a stay with us, let it be this: leave the first hour empty, and see what fills it.",
    ],
  },
  {
    slug: "materials-light-and-quiet",
    title: "Materials, light and quiet",
    category: "Design",
    date: "2026-08-28",
    excerpt:
      "Timber, stone and soft layered light: the thinking behind interiors that are meant to be felt rather than photographed.",
    cover: img.lounge,
    body: [
      "Good hospitality design is mostly restraint. A limited palette of natural materials, repeated with care, does more for a room than any amount of decoration.",
      "Warm timber grounds a space. Stone cools it. Light — preferably low, preferably layered — decides how it feels at six in the evening, which is when most rooms are really judged.",
      "We think of each space as a sequence rather than a picture: how you arrive, where you pause, what you see when you turn around.",
    ],
  },
  {
    slug: "a-table-at-dusk",
    title: "A table at dusk",
    category: "Seasonal",
    date: "2026-08-04",
    excerpt:
      "On the particular pleasure of eating late, outdoors, as the day cools — and why we set the table for it.",
    cover: img.dish,
    body: [
      "There is a short window, just after sunset, when the air softens and conversation slows. Dinner served into that window tastes different.",
      "We like food that is unhurried and seasonal, served on a table that has been given room to breathe. Candles instead of overhead light. Fewer plates, better chosen.",
      "It is the simplest idea in hospitality, and the hardest to do well: make people feel they have all the time in the world.",
    ],
  },
  {
    slug: "water-as-architecture",
    title: "Water as architecture",
    category: "Design",
    date: "2026-07-15",
    excerpt:
      "Pools, reflecting channels and still surfaces — how water quietly shapes the way a property is experienced.",
    cover: img.duskPool,
    body: [
      "Still water doubles a building. It also doubles the sky, the planting and the light, which is why a well-placed pool can make a modest courtyard feel grand.",
      "We treat water as part of the architecture rather than an amenity: something to walk beside, look across and hear from a distance.",
    ],
  },
];
