import Link from "next/link";
import { nav, site } from "@/content/site";
import { Wordmark, Arrow } from "@/components/ui/Icons";
import { Stagger } from "@/components/motion/Stagger";

export function Footer() {
  const { email, phone, address } = site.contact;
  const social = site.social.filter((s) => s.href);

  return (
    <footer id="contact" className="on-dark bg-forest-deep text-ivory">
      <div className="wrap pb-10 pt-24 md:pt-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow mb-6">Contact</p>
            <p className="display h-md max-w-[16ch]">
              We would love to <em>host you.</em>
            </p>
            <Link href="/#reserve" className="btn btn--solid mt-10">
              Reserve a stay <Arrow />
            </Link>
          </div>

          <Stagger className="grid grid-cols-2 gap-10 md:col-span-6 md:pl-10" items="div">
            <div>
              <h2 className="eyebrow mb-5">Explore</h2>
              <ul className="space-y-3 text-sm">
                {nav.map((n) => (
                  <li key={n.label}>
                    <Link href={n.href} className="nav-link !tracking-[0.12em]">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow mb-5">Get in touch</h2>
              <ul className="space-y-3 text-sm text-ivory/80">
                {address && <li>{address}</li>}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-champagne">{phone}</a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="hover:text-champagne">{email}</a>
                  </li>
                )}
                {!address && !phone && !email && (
                  <li>Reach us through the reservation form and we will reply with all the details.</li>
                )}
              </ul>
              {social.length > 0 && (
                <ul className="mt-6 flex gap-5 text-xs uppercase tracking-[0.18em]">
                  {social.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Stagger>
        </div>

        <div className="mt-24 border-t hairline pt-10 md:mt-32">
          <p
            aria-hidden="true"
            className="display select-none text-center text-[clamp(3.5rem,17vw,16rem)] leading-[0.85] tracking-[0.12em] text-ivory/[0.07]"
          >
            LUNÉRA
          </p>
          <div className="mt-10 flex flex-col justify-between gap-4 text-xs text-ivory/55 md:flex-row">
            <Wordmark className="scale-75 origin-left text-ivory" />
            <p>© 2026 {site.name}. Photography from Unsplash — replace with property imagery before launch.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
