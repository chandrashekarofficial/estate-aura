import PropertyCard from "@/components/PropertyCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties } from "@/data/properties";

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-cream px-5 pb-24 pt-36 md:px-8 md:pt-44">
        <div className="mx-auto max-w-[1500px]">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-brown">Collection</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-extrabold leading-[0.9] tracking-tightest md:text-[9rem]">
            Properties.
          </h1>

          <div className="mt-20 grid gap-10 md:grid-cols-2">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
