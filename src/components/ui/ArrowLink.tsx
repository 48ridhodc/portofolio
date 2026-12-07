import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { localeHref } from "@/i18n/config";
import type { Locale } from "@/types";

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "text";
  external?: boolean;
  /** nama file → browser langsung mengunduh file, bukan membukanya */
  download?: string;
  lang?: Locale;
  className?: string;
}

const base = "group inline-flex items-center gap-2 font-display text-sm font-medium tracking-tight transition-colors";
const styles = {
  solid: "bg-lime text-ink px-6 py-3.5 hover:bg-cream",
  outline: "border border-current px-6 py-3.5 hover:bg-cream hover:text-ink hover:border-cream",
  text: "underline underline-offset-[6px] decoration-1 hover:decoration-2",
};

export function ArrowLink({ href, children, variant = "solid", external, download, lang, className = "" }: Props) {
  const cls = `${base} ${styles[variant]} ${className}`;
  const icon = <ArrowUpRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />;

  if (download)
    return (
      <a href={href} download={download} className={cls}>
        {children}
        <Download size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5" />
      </a>
    );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}{icon}</a>
  ) : (
    <Link href={lang ? localeHref(lang, href) : href} className={cls}>{children}{icon}</Link>
  );
}