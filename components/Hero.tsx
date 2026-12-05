import Image from "next/image";

const productSetFade = {
  maskImage:
    "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "destination-in",
} as const;

export function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden px-5 pt-28 md:min-h-[72svh] md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <div className="rise flex justify-end text-[0.68rem] uppercase tracking-[0.24em] text-muted">
          <p>Based in New Jersey</p>
        </div>

        <div className="grid grid-cols-1 items-end gap-6 pt-10 md:h-full md:flex-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-1 md:items-stretch md:gap-8 md:pt-16">
          <div className="min-w-0 @container">
            <p className="rise font-script text-[1.6875rem] text-clay" style={{ animationDelay: "80ms" }}>
              With great love
            </p>
            <h1
              className="rise mt-5 font-serif text-[clamp(3.4rem,11vw,8.6rem)] leading-[0.88] tracking-[-0.035em] text-ink md:text-[20cqi]"
              style={{ animationDelay: "140ms" }}
            >
              <span className="hero-plate">
                Natural, homemade<br />hair care.
              </span>
            </h1>
          </div>
          <div className="min-h-0 min-w-0 w-full overflow-hidden md:h-full">
            <Image
              src="/products/product-set-2.png"
              alt="Yngrid hair product set"
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 768px) 60vw, 90vw"
              style={productSetFade}
              className="h-auto w-full object-contain md:h-full"
            />
          </div>
        </div>

        <div
          className="rise mt-12 border-t border-line pt-8 pb-8 md:mt-16"
          style={{ animationDelay: "260ms" }}
        >
          <p className="mx-auto max-w-xl text-center text-base leading-relaxed text-muted md:text-lg">
            Yngrid&apos;s healthy alternative hair care products for simple quality hair support.
          </p>
        </div>
      </div>
    </section>
  );
}
