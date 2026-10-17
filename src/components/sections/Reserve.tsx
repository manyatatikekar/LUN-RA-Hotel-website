import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { ReservationForm } from "@/components/booking/ReservationForm";

export function Reserve() {
  return (
    <section id="reserve" className="on-dark relative overflow-hidden bg-forest-deep text-ivory">
      <div className="absolute inset-0 opacity-30">
        <Photo photo={img.destination} sizes="100vw" className="!h-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep via-forest-deep/75 to-forest-deep" />
      <div className="section-pad wrap relative">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-7">Reservations</p>
            <TextReveal
              className="display h-lg"
              lines={["Begin your", <em key="r">stay.</em>]}
            />
            <p className="lede mt-8">
              Choose your dates and we will take it from there.
            </p>
          </div>
          <div className="md:col-span-7 md:pt-6">
            <Mask direction="up" className="border hairline bg-forest/60 p-7 backdrop-blur-[2px] sm:p-12">
              <ReservationForm />
            </Mask>
          </div>
        </div>
      </div>
    </section>
  );
}
