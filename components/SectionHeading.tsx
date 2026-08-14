import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[0.45fr_1fr] md:items-end">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-brown">
          {eyebrow}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <div>
          <h2 className="max-w-5xl text-5xl font-extrabold leading-[0.95] tracking-tightest md:text-7xl lg:text-[7.5rem]">
            {title}
          </h2>
          {description && (
            <p className="mt-8 max-w-xl text-base leading-7 text-brand-navy/65 md:text-lg">
              {description}
            </p>
          )}
        </div>
      </Reveal>
    </div>
  );
}
