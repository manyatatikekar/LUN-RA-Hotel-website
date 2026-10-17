import { site } from "@/content/site";
import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";

/**
 * Location is shown without invented landmarks or distances. A map is
 * rendered only once `site.location.mapEmbedUrl` is set to a verified embed.
 */
export function Location() {
  const { address, email, phone } = site.contact;
  const rows: [string, string][] = [];
  if (address) rows.push(["Address", address]);
  if (phone) rows.push(["Telephone", phone]);
  if (email) rows.push(["Email", email]);

  return (
    <section id="location" className="section-pad">
      <div className="wrap grid items-center gap-y-14 md:grid-cols-12 md:gap-x-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-7">Location</p>
          <TextReveal
            className="display h-lg"
            lines={["Find your", <em key="w">way here.</em>]}
          />
          <Stagger className="mt-9" items="p, dl">
            <p className="lede text-ink">
              Arrival is part of the stay. Directions, transfers and local guidance are shared when you enquire and with every confirmation.
            </p>
            {rows.length > 0 && (
              <dl className="mt-10 divide-y hairline border-y hairline">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-4 text-sm">
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Stagger>
        </div>

        <Mask direction="center" className="md:col-span-7">
          {site.location.mapEmbedUrl ? (
            <iframe
              title="Map showing the hotel location"
              src={site.location.mapEmbedUrl}
              loading="lazy"
              className="aspect-[4/3] w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <Photo photo={img.courtyard} ratio="4/3" sizes="(min-width:768px) 58vw, 100vw" />
          )}
        </Mask>
      </div>
    </section>
  );
}
