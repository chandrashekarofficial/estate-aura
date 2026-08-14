"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "./Button";

const links = [
  ["Properties", "#properties"],
  ["Approach", "#approach"],
  ["Locations", "#locations"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-brand-navy py-4 shadow-lg shadow-brand-navy/10" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-8">
          <a href="#" className="text-xl font-extrabold tracking-[-0.04em] text-brand-cream">
            AURA<span className="text-brand-tan">.</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="group relative text-sm font-medium text-brand-cream/90"
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-tan transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Button href="#contact" variant="light">
              Book a viewing
            </Button>
          </nav>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center border border-brand-cream/20 text-brand-cream lg:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-brand-navy px-6 pb-10 pt-32 lg:hidden"
          >
            <div className="flex h-full flex-col justify-between">
              <nav className="space-y-3">
                {links.map(([label, href], index) => (
                  <motion.a
                    key={label}
                    href={href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07 }}
                    className="block text-5xl font-extrabold tracking-tight text-brand-cream"
                  >
                    {label}
                  </motion.a>
                ))}
              </nav>

              <div className="flex items-end justify-between gap-8">
                <p className="max-w-xs text-sm leading-6 text-brand-cream/50">
                  Curated homes for people who care about where they live.
                </p>
                <a href="#contact" onClick={() => setOpen(false)} className="text-sm font-bold uppercase tracking-widest text-brand-tan">
                  Start a conversation →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
