import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Property } from "@/types/property";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group">
      <a href={`/properties/${property.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-brand-navy">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent opacity-70" />

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-brand-cream">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-brand-cream/65">
                {property.type}
              </p>
              <h3 className="text-2xl font-bold tracking-tight">{property.title}</h3>
              <p className="mt-1 text-sm text-brand-cream/70">{property.location}</p>
            </div>

            <span className="grid size-12 shrink-0 place-items-center border border-brand-cream/30 bg-brand-cream/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-brand-cream group-hover:text-brand-navy">
              <ArrowUpRight size={20} />
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-brand-navy/15 py-4 text-sm">
          <span className="font-semibold">{property.price}</span>
          <span className="text-brand-navy/55">
            {property.bedrooms} bd · {property.bathrooms} ba · {property.sqft} sq ft
          </span>
        </div>
      </a>
    </article>
  );
}
