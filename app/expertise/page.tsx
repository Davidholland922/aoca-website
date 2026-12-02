import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { services, companyImages } from "@/lib/site";
import ServiceIcon from "@/components/ServiceIcon";
import Reveal from "@/components/Reveal";
import { LANDING_LIVE, serviceLandings } from "@/lib/landing";
import PageHero from "@/components/PageHero";
import SectionVideo from "@/components/SectionVideo";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/expertise" },
  title: "Civil, Structural, Envelope & Forensic Engineering Ireland",
  description:
    "Civil, structural, building envelope, façade, data centre, forensic, fire safety, project management, building surveying and Assigned Certifier services.",
};

export default function ExpertisePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Expertise", path: "/expertise" }])} />
      <PageHero
        eyebrow="Expertise"
        title="Broad expertise. Singular focus."
        lead="Every project brings its own pressures — regulatory complexity, tight budgets, competing priorities and the constant need for clear, reliable advice. The last thing you need is a consultant who only sees part of the picture."
        image={companyImages.expertiseHero}
        imageAlt="Engineering drawings and models"
      />

      <section className="section bg-white">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="max-w-3xl text-lg leading-relaxed text-navy-700">
                  Working across multiple jurisdictions for thirty years has
                  made us genuinely versatile. We&apos;ve encountered
                  challenges that most firms simply haven&apos;t — and that
                  experience means we spot things early, ask the right
                  questions, and bring solutions that actually hold up.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-navy-100 pt-8">
                  {[
                    [`${new Date().getFullYear() - 1996}`, "Years in practice"],
                    ["7,000+", "Projects delivered"],
                    ["3", "Offices"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <dd className="font-heading text-4xl font-bold text-navy-900">
                        {value}
                      </dd>
                      <dt className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-500">
                        {label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Our head office from the air */}
            <Reveal delay={0.1}>
              <SectionVideo
                src="/video/expertise-loop.mp4"
                poster="/images/2026-08-dji-0194.jpg"
              />
            </Reveal>
          </div>

          <div className="mt-16 space-y-8">
            {services.map((s, i) => (
              <Reveal key={s.slug}>
                <Link
                  href={`/expertise/${s.slug}`}
                  className="group grid overflow-hidden border border-navy-100 transition-all duration-200 hover:border-navy-800 hover:shadow-xl lg:grid-cols-5"
                >
                  <div
                    className={`relative aspect-[16/9] lg:col-span-2 lg:aspect-auto lg:min-h-[20rem] ${
                      i % 2 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 30rem, 100vw"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:col-span-3 lg:p-12">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy-950 text-brand-light">
                        <ServiceIcon name={s.icon} size={22} />
                      </span>
                      <h2 className="text-2xl font-semibold text-navy-900 sm:text-3xl">
                        {s.title}
                      </h2>
                    </span>
                    <div className="rule" />
                    <p className="mt-5 max-w-2xl leading-relaxed text-navy-600">
                      {s.short}
                    </p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {s.highlights.slice(0, 4).map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-sm text-navy-600"
                        >
                          <Check size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                          {hl}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand">
                      Explore {s.title}
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIST PAGES — search landing pages that sit beside the nine services */}
      {LANDING_LIVE && (
        <section className="border-t border-navy-100 bg-navy-50/60 py-14">
          <div className="container-site">
            <Reveal>
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy-900">
                Specialist services
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {serviceLandings.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/expertise/${l.slug}`} className="text-navy-700 underline-offset-2 hover:text-brand hover:underline">
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand
        title="Not sure which discipline you need?"
        body="Describe the project — we'll tell you exactly what's required, what isn't, and what it should cost."
      />
    </>
  );
}
