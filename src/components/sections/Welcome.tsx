import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";

const principles = [
  ["Considered interiors", "Natural materials, repeated with care."],
  ["Unhurried hospitality", "Attentive, never intrusive."],
  ["Space to rest", "Rooms and grounds designed around quiet."],
];

/** Asymmetric editorial introduction — no centred heading + three cards. */
export function Welcome() {
  return (
    <section id="welcome" className="section-pad relative overflow-hidden">
      <div className="wrap grid items-start gap-y-16 md:grid-cols-12">
        <div className="md:col-span-5 md:pt-24">
          <p className="eyebrow mb-7">Welcome</p>
          <TextReveal
            className="display h-lg"
            lines={["A quieter", <em key="k">kind of luxury.</em>]}
          />
          <Stagger className="mt-10 space-y-6" items="p">
            <p className="lede text-ink">
              Lunéra is built around a simple idea: that the best hotels give you back your time.
              Everything here — the light, the materials, the pace of the day — is arranged to help you slow down.
            </p>
            <p className="lede text-ink">
              Come for a weekend or stay for a season. Either way, we hope some part of it stays with you.
            </p>
          </Stagger>

          <Stagger as="ul" variant="slide" className="mt-14 max-w-md border-t hairline">
            {principles.map(([t, d]) => (
              <li key={t} className="flex items-baseline justify-between gap-6 border-b hairline py-5">
                <span className="font-serif text-2xl text-forest">{t}</span>
                <span className="hidden max-w-[15rem] text-right text-sm text-stone sm:block">{d}</span>
              </li>
            ))}
          </Stagger>
        </div>

        <div className="relative md:col-span-6 md:col-start-7">
          <Mask direction="up" parallax={5} className="relative">
            <Photo photo={img.courtyard} ratio="4/5" sizes="(min-width:768px) 48vw, 100vw" />
          </Mask>
          <Mask
            direction="left"
            delay={0.25}
            className="absolute -bottom-12 -left-6 hidden w-[44%] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] md:block lg:-left-24"
          >
            <Photo photo={img.bath} ratio="4/3" sizes="22vw" />
          </Mask>
          <p className="mt-5 text-xs tracking-wide text-stone md:text-right">
            Courtyards, water and planting, held together by warm materials.
          </p>
        </div>
      </div>
    </section>
  );
}
