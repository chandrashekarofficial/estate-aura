import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "dark" | "light";
};

export default function Button({
  children,
  href = "#",
  variant = "dark",
}: ButtonProps) {
  const styles =
    variant === "dark"
      ? "bg-brand-navy text-brand-cream hover:bg-brand-blue"
      : "bg-brand-cream text-brand-navy hover:bg-brand-tan";

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-5 px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${styles}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  );
}
