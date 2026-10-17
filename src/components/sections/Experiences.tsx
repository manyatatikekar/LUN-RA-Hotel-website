import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";

/**
 * Three editorial "chapters", each composed differently so the section
 * doesn't settle into one repeated layout.
 */
export function Experiences() {
  return (
    <section id="experiences" className="section-pad">
      <div className="wrap">
        <header className="mb-20 md:mb-32">
          <p className="eyebrow mb-7">Experiences</p>
          <TextReveal
            className="display h-lg max-w-[18ch]"
            lines={["The days here", <em key="e">are written in chapters.</em>]}
          />
        </header>

        {/* I — Water: wide image, small inset, text tucked underneath */}
        <div className="grid gap-y-12 md:grid-cols-12">
          <Mask direction="left" parallax={6} className="md:col-span-8">
            <Photo photo={img.poolMountain} ratio="16/10" sizes="(min-width:768px) 66vw, 100vw" />
          </Mask>
          <Mask direction="up" delay={0.2} className="hidden md:col-span-3 md:col-start-10 md:mt-40 md:block">
            <Photo photo={img.infinity} ratio="3/4" sizes="25vw" />
          </Mask>
          <Stagger className="md:col-span-5 md:col-start-2 md:-mt-12 md:bg-ivory md:p-10 md:pl-0">
            <p className="eyebrow mb-4">Chapter I</p>
            <h3 className="display h-md text-forest">Water</h3>
            <p className="lede mt-4 text-ink">
              Long mornings by the pool, cool shade in the afternoon, and a horizon that does not ask for anything.
            </p>
          </Stagger>
        </div>

        {/* II — Stillness: reversed, portrait-led */}
        <div className="mt-28 grid items-center gap-y-12 md:mt-48 md:grid-cols-12">
          <Stagger className="order-2 md:order-1 md:col-span-4 md:col-start-2">
            <p className="eyebrow mb-4">Chapter II</p>
            <h3 className="display h-md text-forest">Stillness</h3>
            <p className="lede mt-4 text-ink">
              Quiet spaces for rest and renewal — soft light, natural materials and time that is entirely your own.
            </p>
          </Stagger>
          <div className="order-1 grid grid-cols-5 gap-4 md:order-2 md:col-span-6 md:col-start-7">
            <Mask direction="up" parallax={5} className="col-span-3">
              <Photo photo={img.bath} ratio="3/4" sizes="(min-width:768px) 30vw, 60vw" />
            </Mask>
            <Mask direction="up" delay={0.2} className="col-span-2 mt-16">
              <Photo photo={img.massage} ratio="3/5" sizes="(min-width:768px) 20vw, 40vw" />
            </Mask>
          </div>
        </div>
      </div>

      {/* III — Evenings: full-bleed band with overlaid type */}
      <div className="relative mt-28 md:mt-48">
        <Mask direction="center" parallax={8} className="relative h-[78svh] min-h-[28rem]">
          <Photo photo={img.duskWhite} sizes="100vw" className="!h-full" />
        </Mask>
        <div className="on-dark pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent">
          <div className="wrap pb-12 text-ivory md:pb-20">
            <p className="eyebrow mb-4">Chapter III</p>
            <TextReveal
              className="display h-lg"
              lines={["Evenings,", <em key="v">unhurried.</em>]}
            />
            <p className="lede mt-5 text-ivory">
              When the light turns lilac and the water goes still, the day finally lets go.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
