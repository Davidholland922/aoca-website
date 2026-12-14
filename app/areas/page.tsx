import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { site, offices, companyImages } from "@/lib/site";
import { LANDING_LIVE, countyLandings, projectsForCounty } from "@/lib/landing";
import { officePlaces, breadcrumbJsonLd } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";

/** Index of the county pages, so each is one click from every page's footer. */
export const metadata: Metadata = {
  title: "Areas We Cover: Laois, Kildare, Dublin & the Midlands",
  description:
    "Structural and civil engineers covering Laois, Kildare, Carlow, Kilkenny, Tipperary, Offaly, Westmeath, Wicklow, Wexford and Dublin from Portlaoise and Clondalkin.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  if (!LANDING_LIVE) notFound();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Areas", path: "/areas" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Areas covered by AOCA Engineering Consultants",
            itemListElement: countyLandings.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `Engineers in ${c.county}`,
              url: `${site.url}/areas/${c.slug}`,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Areas"
        title="Areas we cover."
        lead="Engineers on site across Leinster and the Midlands from the head office in Portlaoise and the Dublin office in Clondalkin, and across the UK from Manchester."
        image={companyImages.office[0]}
        imageAlt="AOCA head office, Lismard House, Portlaoise"
        compact
      />

      <section className="section bg-white">
        <div className="container-site">
          <Reveal>
            <h2 className="text-2xl font-semibold text-navy-900 sm:text-3xl">By county</h2>
            <div className="rule" />
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {countyLandings.map((c) => {
              const count = projectsForCounty(c, 50).length;
              return (
                <li key={c.slug}>
                  <Reveal>
                    <Link
                      href={`/areas/${c.slug}`}
                      className="group block h-full overflow-hidden border border-navy-100 transition-all duration-200 hover:-translate-y-1 hover:border-navy-800 hover:shadow-lg"
                    >
                      <div className="relative aspect-[16/9]">
                        <Image src={c.image} alt={`AOCA engineers in ${c.county}`} fill className="object-cover" sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" loading="lazy" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-navy-900 group-hover:text-brand">Engineers in {c.county}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy-600">{c.towns.slice(0, 5).join(", ")}</p>
                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand">
                          {count > 0 ? `${count} project${count === 1 ? "" : "s"} nearby` : "View area"}
                          <ArrowRight size={14} aria-hidden />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal>
            <h2 className="mt-16 text-2xl font-semibold text-navy-900 sm:text-3xl">Our offices</h2>
            <div className="rule" />
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {offices.map((o, i) =>
                officePlaces[i] ? (
                  <li key={o.name}>
                    <Link href={`/offices/${officePlaces[i].slug}`} className="group flex h-full items-start gap-3 border border-navy-100 p-6 transition-colors hover:border-navy-800">
                      <MapPin size={18} className="mt-1 shrink-0 text-brand" aria-hidden />
                      <span>
                        <span className="block font-semibold text-navy-900 group-hover:text-brand">Consulting engineers in {officePlaces[i].city}</span>
                        <span className="mt-1 block text-sm text-navy-600">{o.address.join(", ")}</span>
                      </span>
                    </Link>
                  </li>
                ) : null
              )}
            </ul>
            <p className="mt-6 text-sm text-navy-600">
              In the capital, see{" "}
              <Link href="/expertise/structural-engineers-dublin" className="font-medium text-brand underline-offset-2 hover:underline">structural engineers in Dublin</Link>{" "}
              and{" "}
              <Link href="/expertise/fire-safety-consultants-dublin" className="font-medium text-brand underline-offset-2 hover:underline">fire safety consultants in Dublin</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
