import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Yngrid, the maker behind Yngrid's Products in Perth Amboy, New Jersey.",
};

const floralEdgeFade = {
  maskImage:
    "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 8%, black 90%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 8%, black 90%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "destination-in",
} as const;

export default function AboutPage() {
  return (
    <main id="content" className="px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden max-lg:min-h-[44rem] lg:aspect-[3/2]">
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(251,212,222,0.94)_0%,rgba(251,212,222,0.62)_48%,transparent_78%)] lg:bg-none"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src="/products/floral-background.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 80rem, 100vw"
            style={floralEdgeFade}
            className="object-cover object-center mix-blend-darken lg:object-contain"
          />
        </div>

        <div className="absolute left-1/2 top-1/2 z-10 w-[min(17rem,74%)] -translate-x-1/2 -translate-y-1/2 sm:w-[min(20rem,42%)] lg:w-[min(30rem,36%)]">
          <div className="space-y-4 text-sm leading-relaxed text-muted sm:space-y-5 sm:text-base lg:space-y-6 lg:text-lg [text-shadow:0_0_10px_#fbf3f6,0_1px_0_#fbf3f6]">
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
        </div>
      </div>
    </main>
  );
}
