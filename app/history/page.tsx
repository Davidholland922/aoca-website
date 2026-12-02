import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { timeline, companyImages } from "@/lib/site";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/history" },
  title: "Our History: Engineering since 1996",
  description:
    "Three decades of AOCA — from a one-engineer practice in Portlaoise to a multidisciplinary consultancy across Ireland, the UK and Europe.",
};

export default function HistoryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "History", path: "/history" }])} />
      <PageHero
        eyebrow="Our history"
        title="Reeling in the years."
        lead="From a drawing board in Portlaoise in 1996 to 7,000 projects across Ireland, the UK and Europe — the milestones that made AOCA."
        image={companyImages.hero}
        imageAlt="The AOCA team"
        compact
      />

      <section className="section bg-white">
        <div className="container-site">
          <div className="relative mx-auto max-w-5xl">
            {/* spine */}
            <span
              className="absolute left-5 top-0 hidden h-full w-px bg-navy-100 md:left-1/2 md:block"
              aria-hidden
            />
            <div className="space-y-16 md:space-y-24">
              {timeline.map((t, i) => (
                <Reveal key={`${t.year}-${t.title}`}>
                  <div
                    className={`relative grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
                      i % 2 ? "md:text-left" : ""
                    }`}
                  >
                    {/* year node on the spine — the A mark itself */}
                    <span
                      className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 border border-navy-100 bg-white p-1.5 md:block"
                      aria-hidden
                    >
                      <Image
                        src="/a-mark.png"
                        alt=""
                        width={151}
                        height={150}
                        className="h-6 w-auto"
                      />
                    </span>
                    <div className={`relative ${i % 2 ? "md:order-2" : ""}`}>
                      <div className="relative aspect-[16/10] overflow-hidden bg-navy-50">
                        {t.image ? (
                          <Image
                            src={t.image}
                            alt={t.title}
                            fill
                            className={
                              t.image.endsWith(".png")
                                ? "object-contain p-10"
                                : "object-cover"
                            }
                            sizes="(min-width: 768px) 32rem, 100vw"
                            loading={i < 2 ? "eager" : "lazy"}
                          />
                        ) : (
                          /* milestone added via /admin without a photo yet */
                          <div className="blueprint flex h-full items-center justify-center bg-navy-950">
                            <Image
                              src="/a-mark-light.png"
                              alt=""
                              width={146}
                              height={151}
                              className="h-16 w-auto opacity-40"
                              aria-hidden
                            />
                          </div>
                        )}
                      </div>
                      {"clipping" in t && t.clipping && (
                        /* floating press cutting */
                        <div className="absolute -bottom-8 -left-3 w-28 -rotate-6 border-4 border-white bg-white shadow-xl shadow-navy-950/25 transition-transform duration-300 hover:rotate-0 sm:w-36 md:-left-6">
                          <Image
                            src={t.clipping}
                            alt="Leinster Express front page featuring AOCA"
                            width={500}
                            height={625}
                            className="w-full"
                          />
                        </div>
                      )}
                    </div>
                    <div className={i % 2 ? "md:order-1 md:pr-16" : "md:pl-16"}>
                      <p className="font-heading text-5xl font-semibold text-brand">
                        {t.year}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold text-navy-900">
                        {t.title}
                      </h2>
                      <div className="rule" />
                      <p className="mt-4 leading-relaxed text-navy-600">
                        {t.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="mt-20 flex flex-wrap justify-center gap-4 border-t border-navy-100 pt-12">
              <Link href="/company" className="btn-outline-dark">
                About the company
              </Link>
              <Link href="/culture" className="btn-outline-dark">
                Our culture
              </Link>
              <Link href="/projects" className="btn-primary">
                The work itself
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Be part of the next chapter."
        body="Whether as a client or a colleague — the story is still being written."
      />
    </>
  );
}
