import Link from "next/link";
import { getAllPosts } from "@/lib/journal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";
import { Arrow } from "@/components/ui/Icons";
import { PostCard } from "./PostCard";

export async function JournalPreview() {
  const [lead, ...rest] = (await getAllPosts()).slice(0, 3);
  return (
    <section id="journal" className="section-pad bg-cream">
      <div className="wrap">
        <header className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-7">Journal</p>
            <TextReveal
              className="display h-lg"
              lines={["Notes from", <em key="j">the property.</em>]}
            />
          </div>
          <Link href="/journal" className="link-u text-forest">
            All journal entries <Arrow />
          </Link>
        </header>

        <Stagger className="grid gap-x-10 gap-y-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <PostCard post={lead} size="lead" sizes="(min-width:768px) 58vw, 100vw" />
          </div>
          <div className="flex flex-col gap-14 md:col-span-5">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} sizes="(min-width:768px) 40vw, 100vw" />
            ))}
          </div>
        </Stagger>
      </div>
    </section>
  );
}
