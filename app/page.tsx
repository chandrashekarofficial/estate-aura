import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PropertyCard from "@/components/PropertyCard";
import AnimatedCounter from "@/components/AnimatedCounter";
import Footer from "@/components/Footer";

import { featuredProperties } from "@/data/properties";

const neighborhoods = [
  {
    name: "Bengaluru",
    label: "The Garden City",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1600&q=85",
  },
  {
    name: "Goa",
    label: "Coastal living",
    image:
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=85",
  },
  {
    name: "Mumbai",
    label: "City energy",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1600&q=85",
  },
];

const values = [
  {
    number: "01",
    title: "Curated, not crowded.",
    body: "We choose fewer properties and know them deeply. Every listing earns its place in our collection.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "02",
    title: "Design is a filter.",
    body: "Architecture, material and atmosphere matter. We look beyond square footage to the feeling a place creates.",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-brand-cream">
      <Navbar />

      {/* HERO */}
      <section className="grain relative flex min-h-screen items-end bg-brand-navy text-brand-cream">
        <Image
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90"
          alt="Modern luxury home"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />

        <div className="absolute inset-0 bg-brand-navy/55" />

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-10 pt-40 md:px-8 md:pb-14">
          <div className="max-w-[1250px]">
            <MotionHero />
          </div>

          <div className="mt-14 flex items-end justify-between border-t border-brand-cream/20 pt-5">
            <p className="max-w-sm text-sm leading-6 text-brand-cream/60">
              Exceptional homes, carefully selected for people who care about
              where they live.
            </p>

            <a
              href="#properties"
              className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] md:flex"
            >
              Scroll to explore
              <ArrowDownRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section
        id="properties"
        className="px-5 py-24 md:px-8 md:py-36"
      >
        <div className="mx-auto max-w-[1500px]">
          <SectionHeading
            eyebrow="01 — Selected residences"
            title="Places with a point of view."
            description="A considered collection of residences chosen for architecture, atmosphere and the way they make everyday life feel."
          />

          <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-8">
            {featuredProperties.slice(0, 4).map((property, index) => (
              <Reveal
                key={property.id}
                delay={index * 0.06}
                className={index % 2 === 1 ? "md:mt-24" : ""}
              >
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-brand-navy px-5 py-20 text-brand-cream md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-4">
          {[
            ["120", "+", "Homes sold"],
            ["12", "", "Years of experience"],
            ["05", "", "Cities"],
            ["98", "%", "Client satisfaction"],
          ].map(([value, suffix, label], index) => (
            <Reveal key={label} delay={index * 0.05}>
              <div className="border-t border-brand-cream/20 pt-5">
                <p className="text-6xl font-extrabold tracking-tightest md:text-7xl">
                  <AnimatedCounter
                    value={Number(value)}
                    suffix={suffix}
                  />
                </p>

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-cream/50">
                  {label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* OUR APPROACH */}
      <section
        id="approach"
        className="px-5 py-24 md:px-8 md:py-36"
      >
        <div className="mx-auto max-w-[1500px]">
          <SectionHeading
            eyebrow="02 — Our approach"
            title="Less noise. Better spaces."
          />

          <div className="mt-20 space-y-24 md:space-y-40">
            {values.map((value, index) => (
              <div
                key={value.number}
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-20 ${
                  index % 2 === 1
                    ? "md:[&>*:first-child]:order-2"
                    : ""
                }`}
              >
                <Reveal>
                  <div className="relative aspect-[4/5] overflow-hidden bg-brand-tan">
                    <Image
                      src={value.image}
                      alt={value.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="max-w-xl">
                    <span className="text-sm font-bold text-brand-brown">
                      {value.number}
                    </span>

                    <h3 className="mt-5 text-4xl font-extrabold leading-none tracking-tightest md:text-6xl">
                      {value.title}
                    </h3>

                    <p className="mt-7 text-base leading-7 text-brand-navy/60 md:text-lg">
                      {value.body}
                    </p>

                    <a
                      href="#contact"
                      className="group mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.15em]"
                    >
                      Our philosophy

                      <ArrowUpRight
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        size={18}
                      />
                    </a>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEIGHBORHOODS */}
      <section
        id="locations"
        className="bg-brand-brown px-5 py-24 text-brand-cream md:px-8 md:py-32"
      >
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <h2 className="max-w-4xl text-5xl font-extrabold leading-[0.9] tracking-tightest md:text-8xl">
                Neighborhoods
                <br />
                worth knowing.
              </h2>

              <p className="max-w-sm text-sm leading-6 text-brand-cream/65">
                From city apartments to coastal retreats, we follow the places
                where design and lifestyle meet.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {neighborhoods.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.06}>
                <a
                  href="#"
                  className={`group relative block overflow-hidden ${
                    index === 1 ? "md:mt-24" : ""
                  }`}
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-brand-navy/20 transition-colors group-hover:bg-brand-navy/40" />

                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.15em] text-brand-cream/60">
                          {item.label}
                        </p>

                        <h3 className="mt-1 text-3xl font-extrabold">
                          {item.name}
                        </h3>
                      </div>

                      <span className="grid size-11 place-items-center border border-brand-cream/30">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-[1500px]">
          <SectionHeading
            eyebrow="03 — Words from clients"
            title="The right space changes everything."
          />

          <Reveal className="mt-16">
            <blockquote className="border-y border-brand-navy/15 py-12 md:py-20">
              <p className="max-w-6xl text-3xl font-semibold leading-tight tracking-tight md:text-6xl">
                “AURA understood what we were looking for before we could
                articulate it. They didn't just find us a house — they found us
                the right life.”
              </p>

              <footer className="mt-10 flex items-center gap-4 text-sm">
                <span className="h-px w-10 bg-brand-brown" />

                <span className="font-semibold">
                  Ananya & Rohan
                </span>

                <span className="text-brand-navy/45">
                  — Indiranagar
                </span>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-blue px-5 py-24 text-brand-cream md:px-8 md:py-40">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-cream/55">
              04 — Start here
            </p>

            <h2 className="mt-8 max-w-6xl text-6xl font-extrabold leading-[0.88] tracking-tightest md:text-[9rem]">
              Your next
              <br />
              address.
            </h2>

            <div className="mt-12 flex flex-wrap gap-4">
              <Button
                href="mailto:hello@aura.example"
                variant="light"
              >
                Schedule a viewing
              </Button>

              <Button
                href="mailto:hello@aura.example"
                variant="dark"
              >
                Talk to us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}

/**
 * Animated hero heading.
 *
 * IMPORTANT:
 * The component name starts with a capital "M".
 * This is required when using it as <MotionHero /> in JSX.
 */
function MotionHero() {
  return (
    <div>
      <div className="overflow-hidden">
        <div className="animate-[heroUp_0.9s_cubic-bezier(.22,1,.36,1)_both] text-7xl font-extrabold leading-[0.83] tracking-tightest sm:text-8xl md:text-[10rem] lg:text-[12rem]">
          FIND
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="animate-[heroUp_0.9s_0.08s_cubic-bezier(.22,1,.36,1)_both] text-7xl font-extrabold leading-[0.83] tracking-tightest sm:text-8xl md:text-[10rem] lg:text-[12rem]">
          SPACE
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="animate-[heroUp_0.9s_0.16s_cubic-bezier(.22,1,.36,1)_both] text-7xl font-extrabold leading-[0.83] tracking-tightest sm:text-8xl md:text-[10rem] lg:text-[12rem]">
          WORTH
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="animate-[heroUp_0.9s_0.24s_cubic-bezier(.22,1,.36,1)_both] text-7xl font-extrabold leading-[0.83] tracking-tightest sm:text-8xl md:text-[10rem] lg:text-[12rem]">
          LIVING IN.
        </div>
      </div>
    </div>
  );
}