"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

type HashLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
  "aria-current"?: "page" | undefined;
};

export function HashLink({
  href,
  className,
  children,
  onNavigate,
  "aria-current": ariaCurrent,
}: HashLinkProps) {
  const pathname = usePathname();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;

    const id = href.slice(hashIndex + 1);
    const path = href.slice(0, hashIndex) || "/";
    if (pathname !== path) return;

    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    window.history.pushState(null, "", `${path}#${id}`);
  }

  if (href.includes("#")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-current={ariaCurrent} onClick={onClick}>
      {children}
    </Link>
  );
}
