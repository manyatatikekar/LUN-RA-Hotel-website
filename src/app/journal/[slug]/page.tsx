import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav/Nav";
import { MotionBoot } from "@/components/motion/MotionBoot";
import { Footer } from "@/components/sections/Footer";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow } from "@/components/ui/Icons";
import { formatDate, getAllPosts, getPost } from "@/lib/journal";

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function Article({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <MotionBoot />
      <Nav />
      <main className="pt-[calc(var(--nav-h)+4rem)]">
        <article>
          <header className="wrap max-w-5xl">
            <div className="flex items-center gap-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-stone">
              <span className="text-champagne-deep">{post.category}</span>
              <span className="h-px w-6 bg-current opacity-40" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>
            <TextReveal as="h1" immediate className="display h-xl mt-6" lines={[post.title]} />
          </header>

          <div className="wrap mt-14 max-w-7xl">
            <Mask direction="up" parallax={4}>
              <Photo photo={post.cover} ratio="16/9" sizes="100vw" priority />
            </Mask>
          </div>

          <div className="wrap mt-16 max-w-3xl space-y-7 pb-24 text-[1.12rem] leading-[1.85] text-ink/90">
            <p className="font-serif text-2xl leading-snug text-forest">{post.excerpt}</p>
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <Link href="/journal" className="link-u mt-8 text-forest">
              <span className="rotate-180"><Arrow /></span> Back to the journal
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
