import Image from "next/image";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import Button from "@/components/Button";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export default async function PropertyPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) notFound();

  return (
    <main className="min-h-screen bg-brand-cream text-brand-navy">
      <div className="relative h-[70vh] min-h-[520px]">
        <Image src={property.images[0]} alt={property.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-brand-navy/35" />
        <div className="absolute inset-x-5 bottom-8 mx-auto max-w-[1500px] text-brand-cream md:inset-x-8">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-cream/65">{property.type}</p>
          <h1 className="mt-3 text-5xl font-extrabold tracking-tight md:text-8xl">{property.title}</h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-16 md:grid-cols-[1fr_380px] md:px-8 md:py-24">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-brand-brown">{property.location}</p>
          <p className="mt-8 max-w-3xl text-2xl leading-relaxed md:text-4xl">{property.description}</p>

          <div className="mt-12 grid grid-cols-2 gap-5 border-y border-brand-navy/15 py-8 md:grid-cols-4">
            <Spec label="Price" value={property.price} />
            <Spec label="Bedrooms" value={`${property.bedrooms}`} />
            <Spec label="Bathrooms" value={`${property.bathrooms}`} />
            <Spec label="Area" value={`${property.sqft} sq ft`} />
          </div>
        </div>

        <aside className="h-fit bg-brand-navy p-7 text-brand-cream md:sticky md:top-8">
          <p className="text-xs uppercase tracking-[0.18em] text-brand-cream/50">Private viewing</p>
          <h2 className="mt-5 text-3xl font-bold">See it in person.</h2>
          <p className="mt-4 text-sm leading-6 text-brand-cream/60">
            Tell us when you're available and our team will arrange a private viewing.
          </p>
          <div className="mt-7">
            <Button href="/#contact" variant="light">Request a viewing</Button>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-brand-navy/45">{label}</p>
      <p className="mt-2 font-semibold">{value}</p>
    </div>
  );
}
