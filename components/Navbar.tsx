"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HashLink } from "@/components/HashLink";
import { productPath, projects } from "@/lib/projects";
import { navLinks, site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const productsActive = pathname === "/" || pathname.startsWith("/products/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!productsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProductsOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (productsRef.current?.contains(target)) return;
      setProductsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [productsOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md transition-colors duration-300 ${
        scrolled || open ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        <Link
          href="/"
          className="font-serif text-2xl tracking-tight text-ink"
          onClick={() => setOpen(false)}
        >
          yngrid&apos;s products
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <div className="relative" ref={productsRef}>
            <button
              type="button"
              className={`inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] transition-colors hover:text-ink ${
                productsActive ? "text-ink" : "text-muted"
              }`}
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={() => setProductsOpen((value) => !value)}
            >
              Products
              <span aria-hidden="true" className={`text-[0.6rem] transition-transform ${productsOpen ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>
            {productsOpen && (
              <div className="absolute top-full right-0 z-50 w-64 pt-4">
                <ul id="products-menu" className="border border-line bg-paper py-2 shadow-sm">
                  <li>
                    <Link
                      href="/"
                      className="block px-4 py-2 text-[0.72rem] uppercase tracking-[0.18em] text-muted hover:text-ink"
                      onClick={() => setProductsOpen(false)}
                    >
                      All products
                    </Link>
                  </li>
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={productPath(project.slug)}
                        aria-current={pathname === productPath(project.slug) ? "page" : undefined}
                        className="block px-4 py-2 font-serif text-lg tracking-tight text-ink hover:text-clay"
                        onClick={() => setProductsOpen(false)}
                      >
                        {project.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {navLinks
            .filter((link) => link.href !== "/")
            .map((link) => {
              const active = pathname === link.href;
              return (
                <HashLink
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.72rem] uppercase tracking-[0.22em] transition-colors hover:text-ink ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {link.label}
                </HashLink>
              );
            })}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="flex min-h-[calc(100svh-4rem)] flex-col justify-between border-t border-line bg-paper px-5 py-10 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-8">
            <li className="rise">
              <p className="font-serif text-5xl tracking-tight text-ink">Products</p>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <Link href="/" className="text-sm uppercase tracking-[0.18em] text-muted" onClick={() => setOpen(false)}>
                    All products
                  </Link>
                </li>
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={productPath(project.slug)}
                      className="font-serif text-2xl tracking-tight text-ink"
                      onClick={() => setOpen(false)}
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {navLinks
              .filter((link) => link.href !== "/")
              .map((link, index) => (
                <li key={link.href} className="rise" style={{ animationDelay: `${(index + 1) * 70}ms` }}>
                  <HashLink
                    href={link.href}
                    className="font-serif text-5xl tracking-tight text-ink"
                    onNavigate={() => setOpen(false)}
                  >
                    {link.label}
                  </HashLink>
                </li>
              ))}
          </ul>
          <p className="text-sm text-muted">
            {site.location}
            <span className="mx-2 text-line">/</span>
            Est. {site.established}
          </p>
        </nav>
      )}
    </header>
  );
}
