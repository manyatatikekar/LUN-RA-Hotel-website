import Link from "next/link";
import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";
import { Arrow } from "@/components/ui/Icons";

/**
 * Dining is shown through atmosphere only. No restaurant names, menus or
 * opening hours are stated — add them here once they are real.
 */
export function Dining() {
  return (
    <section id="dining" className="on-dark relative overflow-hidden bg-forest text-ivory">
      <div className="section-pad wrap">
        <div className="grid gap-y-16 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5 md:py-10">
            <p className="eyebrow mb-7">Dining</p>
            <TextReveal
              className="display h-lg"
              lines={["Dinner, at", <em key="d">an unhurried pace.</em>]}
            />
            <Stagger className="mt-9 space-y-6" items="p">
              <p className="lede">
                A room lit for conversation, a table with space to breathe, and food that takes its time.
              </p>
              <p className="lede">
                We think of dining as part of the architecture of a stay — the moment the day comes together.
              </p>
            </Stagger>
            <Link href="/#contact" className="link-u mt-12 text-champagne">
              Enquire about dining <Arrow />
            </Link>
          </div>

          <div className="relative md:col-span-7">
            <Mask direction="right" parallax={5}>
              <Photo photo={img.restaurant} ratio="4/3" sizes="(min-width:768px) 58vw, 100vw" />
            </Mask>
            <div className="mt-4 grid grid-cols-2 gap-4 md:-mt-14 md:ml-[-18%] md:w-[72%]">
              <Mask direction="up" delay={0.15}>
                <Photo photo={img.dish} ratio="1/1" sizes="(min-width:768px) 20vw, 50vw" />
              </Mask>
              <Mask direction="up" delay={0.3} className="mt-10">
                <Photo photo={img.diningTop} ratio="4/5" sizes="(min-width:768px) 20vw, 50vw" />
              </Mask>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
