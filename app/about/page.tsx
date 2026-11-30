import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "About",
  description: "About Yngrid, the maker behind Yngrid's Products in Perth Amboy, New Jersey.",
};

export default function AboutPage() {
  return (
    <main id="content" className="px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionLabel index="02">About me</SectionLabel>
          <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            I make quiet things, meant to be kept.
          </h1>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <div className="max-w-xl space-y-6 text-base leading-relaxed text-muted md:text-lg">
            <p>
              I&apos;m Yngrid. Yngrid&apos;s Products is my small practice in Perth Amboy, New Jersey.
            </p>
            <p>
              Each piece starts with a use, then a material, then as little else as it needs. The palette stays soft on purpose: blush, rose, and the kind of quiet that belongs in a room you live in.
            </p>
            <p>
              The home page is the current collection. If something there is for you, write to me from the contact page.
            </p>
          </div>

          <dl className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Place</dt>
              <dd className="mt-2 text-lg text-ink">Perth Amboy, New Jersey</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Practice</dt>
              <dd className="mt-2 text-lg text-ink">Objects for everyday use</dd>
            </div>
          </dl>

          <div className="mt-10 flex gap-8 text-[0.72rem] uppercase tracking-[0.22em]">
            <Link href="/" className="text-ink hover:text-clay">
              Products
            </Link>
            <Link href="/contact" className="text-ink hover:text-clay">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
