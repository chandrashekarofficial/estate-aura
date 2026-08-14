import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-navy px-5 py-16 text-brand-cream md:px-8 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-12 border-b border-brand-cream/15 pb-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">
          <div>
            <p className="text-3xl font-extrabold tracking-tight">
              AURA<span className="text-brand-tan">.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-6 text-brand-cream/55">
              Curated homes, considered living. We connect people with spaces that feel unmistakably theirs.
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-brand-tan">Explore</p>
            <div className="space-y-3 text-sm text-brand-cream/70">
              <a className="block hover:text-brand-cream" href="#properties">Properties</a>
              <a className="block hover:text-brand-cream" href="#approach">Our approach</a>
              <a className="block hover:text-brand-cream" href="#locations">Locations</a>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-brand-tan">Social</p>
            <div className="space-y-3 text-sm text-brand-cream/70">
              <a className="block hover:text-brand-cream" href="#">Instagram</a>
              <a className="block hover:text-brand-cream" href="#">LinkedIn</a>
              <a className="block hover:text-brand-cream" href="#">Pinterest</a>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-brand-tan">Newsletter</p>
            <form className="flex border-b border-brand-cream/30 pb-3">
              <input
                aria-label="Email address"
                type="email"
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-brand-cream/35"
              />
              <button aria-label="Subscribe" type="submit">
                <ArrowUpRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-brand-cream/35 md:flex-row">
          <p>© {new Date().getFullYear()} AURA Estates. All rights reserved.</p>
          <p>Built for spaces worth remembering.</p>
        </div>
      </div>
    </footer>
  );
}
