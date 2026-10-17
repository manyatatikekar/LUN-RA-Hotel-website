import type { Metadata } from "next";
import { Nav } from "@/components/nav/Nav";
import { MotionBoot } from "@/components/motion/MotionBoot";
import { Footer } from "@/components/sections/Footer";
import { PostCard } from "@/components/sections/PostCard";
import { TextReveal } from "@/components/motion/TextReveal";
import { getAllPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes, seasonal thoughts and design stories from the property.",
};

export default async function JournalIndex() {
  const posts = await getAllPosts();
  return (
    <>
      <MotionBoot />
      <Nav />
      <main className="pt-[calc(var(--nav-h)+5rem)]">
        <div className="wrap pb-28">
          <p className="eyebrow mb-7">Journal</p>
          <TextReveal
            as="h1"
            immediate
            className="display h-xl max-w-[12ch]"
            lines={["Notes from", <em key="j">the property.</em>]}
          />
          <div className="mt-20 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
