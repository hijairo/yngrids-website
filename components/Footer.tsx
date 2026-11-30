import { HashLink } from "@/components/HashLink";
import { navLinks } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-serif text-2xl tracking-tight text-ink">yngridsproducts</p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {navLinks.map((link) => (
            <HashLink
              key={link.href}
              href={link.href}
              className="text-[0.72rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </HashLink>
          ))}
        </nav>
        <div className="text-sm leading-relaxed text-muted md:text-right">
          <p>Perth Amboy, NJ 08861</p>
          <a className="text-ink hover:text-clay" href="mailto:yngridsproducts@gmail.com">
            yngridsproducts@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
