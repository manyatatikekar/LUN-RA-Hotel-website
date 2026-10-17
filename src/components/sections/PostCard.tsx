import Link from "next/link";
import type { Post } from "@/content/journal";
import { formatDate } from "@/lib/journal";
import { Photo } from "@/components/ui/Photo";
import { Arrow } from "@/components/ui/Icons";

type Props = { post: Post; size?: "lead" | "default"; sizes: string };

export function PostCard({ post, size = "default", sizes }: Props) {
  const lead = size === "lead";
  return (
    <article className="group relative">
      <Photo photo={post.cover} ratio={lead ? "4/3" : "3/2"} zoom sizes={sizes} />
      <div className="mt-6 flex items-center gap-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-stone">
        <span className="text-champagne-deep">{post.category}</span>
        <span className="h-px w-6 bg-current opacity-40" aria-hidden="true" />
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className={`display mt-3 text-forest ${lead ? "h-md" : "h-sm"}`}>
        <Link href={`/journal/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 max-w-lg text-[0.95rem] text-ink/75">{post.excerpt}</p>
      <span className="link-u mt-5 text-forest" aria-hidden="true">
        Read more <Arrow />
      </span>
    </article>
  );
}
