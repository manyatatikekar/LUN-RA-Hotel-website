"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, initGsap, MQ } from "@/lib/gsap";
import { img } from "@/content/images";
import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow } from "@/components/ui/Icons";
import { buildHeroTimeline, HUD_LABELS } from "./heroTimeline";

/**
 * Five connected scenes drawn from one property, choreographed as a single
 * scroll-driven camera move:
 *
 *   01 Arrival      slow push-in on the exterior, headline reveal
 *   02 Entrance     the frame "opens" like a doorway while the exterior is
 *                   pushed past and the entrance settles into place
 *   03 Interior     a wipe up from below with a gentle rise in scale
 *   04 Experience   a different rhythm: lateral split-frame beside a copy panel
 *   05 Destination  the frame expands to full bleed for the closing invitation
 *
 * This is deliberately layered photography rather than WebGL: real photographs
 * stay undistorted and the page stays light. Without JS or with reduced motion
 * the scenes simply render as five stacked, fully legible sections.
 */
export function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  const hudLabel = useRef<HTMLSpanElement>(null);
  const hudDots = useRef<HTMLOListElement>(null);

  useEffect(() => {
    initGsap();
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      el.classList.add("is-live");
      const curtain = el.querySelector(".cine__curtain");
      const intro = gsap.timeline();
      if (curtain) intro.to(curtain, { opacity: 0, duration: 1.8, ease: "power2.out" });

      const isMobile = window.matchMedia(MQ.mobile).matches;
      const tl = buildHeroTimeline(el, isMobile, (i) => {
        if (hudLabel.current) hudLabel.current.textContent = HUD_LABELS[i];
        hudDots.current?.querySelectorAll("li").forEach((d, n) => {
          d.style.opacity = n === i ? "1" : "0.3";
          d.style.transform = n === i ? "scaleX(1)" : "scaleX(0.5)";
        });
      });

      return () => {
        intro.kill();
        el.classList.remove("is-live");
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cine on-dark" aria-label="Lunéra — a visual introduction">
      <div className="cine__stage">
        {/* ───── 01 ARRIVAL ───── */}
        <div className="cine__scene" data-scene="1">
          <div className="cine__media photo">
            <div className="cine__img" data-img>
              <Image src={img.arrival.src} alt={img.arrival.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: img.arrival.focus }} />
            </div>
          </div>
          <div
            className="cine__shade"
            style={{
              background:
                "linear-gradient(180deg, rgb(13 27 20 / .45) 0%, rgb(13 27 20 / 0) 30%, rgb(13 27 20 / .15) 55%, rgb(13 27 20 / .82) 100%)",
            }}
          />
          <div className="cine__copy absolute inset-x-0 bottom-0 z-10" data-copy>
            <div className="wrap pb-[clamp(2.5rem,8vh,6rem)] pt-[calc(var(--nav-h)+1rem)]">
              <p className="eyebrow mb-6 [@media(max-height:780px)]:hidden" data-fade>Lunéra · Hotel &amp; Residences</p>
              <TextReveal
                as="h1"
                immediate
                delay={0.5}
                className="display max-w-[14ch] text-[clamp(2.6rem,min(8.4vw,13.5vh),8.25rem)]"
                lines={["Some places", <em key="s">stay with you.</em>]}
              />
              <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
                <p className="lede max-w-[30rem] text-ivory" data-fade>
                  Discover a slower rhythm, thoughtful hospitality, and moments worth remembering.
                </p>
                <div className="flex flex-wrap items-center gap-4" data-fade>
                  <Link href="/#reserve" className="btn btn--solid">
                    Reserve a stay <Arrow />
                  </Link>
                  <Link href="/#stay" className="btn btn--ghost-light">
                    Explore rooms
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-[0.6rem] font-semibold uppercase tracking-[0.4em] text-ivory/80 lg:block" aria-hidden="true">
            Scroll
          </div>
          <div className="cine__curtain pointer-events-none absolute inset-0 z-20 bg-forest-deep opacity-0 [.is-live_&]:opacity-100" aria-hidden="true" />
        </div>

        {/* ───── 02 ENTRANCE ───── */}
        <div className="cine__scene" data-scene="2">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.entrance.src} alt={img.entrance.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.entrance.focus }} />
            </div>
          </div>
          <div className="cine__shade" style={{ background: "linear-gradient(90deg, rgb(13 27 20 / .1) 40%, rgb(13 27 20 / .72) 100%), linear-gradient(0deg, rgb(13 27 20 / .5), transparent 45%)" }} />
          <div className="cine__copy absolute inset-0 z-10 flex items-end md:items-center md:justify-end" data-copy>
            <div className="wrap md:max-w-none md:w-[48%] md:pr-[var(--gutter)] pb-24 md:pb-0 md:pl-0">
              <p className="eyebrow mb-5">Scene 02 — The Entrance</p>
              <h2 className="display h-lg">
                Step through, <em>and exhale.</em>
              </h2>
              <p className="lede mt-6 text-ivory">
                The pace changes the moment you pass the threshold. Water, planting and shade do the first welcome.
              </p>
            </div>
          </div>
        </div>

        {/* ───── 03 INTERIOR ───── */}
        <div className="cine__scene" data-scene="3">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.lounge.src} alt={img.lounge.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.lounge.focus }} />
            </div>
          </div>
          <div className="cine__shade" style={{ background: "linear-gradient(180deg, rgb(13 27 20 / .75) 0%, rgb(13 27 20 / .3) 45%, rgb(13 27 20 / .75) 100%)" }} />
          <div className="cine__copy absolute inset-0 z-10 flex flex-col justify-between py-[calc(var(--nav-h)+2rem)]" data-copy>
            <div className="wrap">
              <p className="eyebrow" data-line>Scene 03 — The Interior</p>
            </div>
            <div className="wrap grid gap-6 md:grid-cols-12">
              <h2 className="display h-lg md:col-span-7" data-line>
                Rooms composed <em>like a quiet chord.</em>
              </h2>
              <div className="md:col-span-4 md:col-start-9 md:self-end">
                <p className="lede text-ivory" data-line>
                  Warm timber, natural stone and light kept low and layered. Nothing shouts; everything is considered.
                </p>
                <p className="mt-4 text-sm tracking-wide text-ivory/70" data-line>
                  Designed to be felt, not photographed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ───── 04 EXPERIENCE (split frame) ───── */}
        <div className="cine__scene cine__scene--split" data-scene="4">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.terrace.src} alt={img.terrace.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.terrace.focus }} />
            </div>
          </div>
          <div className="cine__panel" data-panel />
          <div className="cine__copy absolute inset-x-0 top-0 z-10 flex h-[44%] items-center md:inset-y-0 md:h-auto md:w-[42%]" data-copy>
            <div className="px-[var(--gutter)] pt-16 md:pt-0 md:pr-12">
              <p className="eyebrow mb-4" data-line>Scene 04 — The Experience</p>
              <h2 className="display h-md" data-line>
                Time, given <em>back to you.</em>
              </h2>
              <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ivory/80" data-line>
                A terrace, a view and nowhere you need to be. The experience of a stay is mostly the space around it.
              </p>
            </div>
          </div>
        </div>

        {/* ───── 05 DESTINATION ───── */}
        <div className="cine__scene" data-scene="5">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.destination.src} alt={img.destination.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.destination.focus }} />
            </div>
          </div>
          <div className="cine__shade" style={{ background: "radial-gradient(ellipse at 50% 55%, rgb(13 27 20 / .55), rgb(13 27 20 / .15) 70%), linear-gradient(0deg, rgb(13 27 20 / .6), transparent 50%)" }} />
          <div className="cine__copy absolute inset-0 z-10 flex flex-col items-center justify-center px-[var(--gutter)] text-center" data-copy>
            <p className="eyebrow mb-5" data-line>Scene 05 — The Destination</p>
            <h2 className="display h-lg max-w-[16ch]" data-line>
              Where the evening <em>comes to rest.</em>
            </h2>
            <p className="lede mt-6 text-ivory" data-line>
              Your stay begins long before you arrive. Come and see the rest.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4" data-line>
              <Link href="/#reserve" className="btn btn--solid">
                Reserve your stay <Arrow />
              </Link>
              <Link href="/#stay" className="btn btn--ghost-light">
                Explore the rooms
              </Link>
            </div>
          </div>
        </div>

        {/* progress HUD (live mode only) */}
        <div
          className="cine__hud pointer-events-none absolute bottom-6 right-[var(--gutter)] z-30 hidden items-center gap-4 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-ivory/80 [.is-live_&]:flex"
          aria-hidden="true"
        >
          <span ref={hudLabel}>{HUD_LABELS[0]}</span>
          <ol ref={hudDots} className="flex gap-1.5">
            {HUD_LABELS.map((l, i) => (
              <li key={l} className="h-px w-6 origin-right bg-ivory transition-all duration-500" style={{ opacity: i === 0 ? 1 : 0.3 }} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
