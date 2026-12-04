export function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden px-5 pt-28 md:min-h-[72svh] md:px-10">
      <div className="pointer-events-none absolute top-32 right-8 hidden text-clay/80 md:block" aria-hidden="true">
        <svg viewBox="0 0 220 260" className="h-44 w-40 md:h-64 md:w-56" fill="none">
          <path d="M112 150c18 28 16 62-2 92" stroke="currentColor" strokeWidth="1.2" />
          <path d="M110 188c22 6 38 22 42 40" stroke="currentColor" strokeWidth="1" />
          <path d="M148 214c-8 8-6 16 2 22 10-8 16-8 22-2-8-12-14-18-24-20Z" fill="#f3c2d0" />
          <g transform="translate(108 108)">
            <ellipse cx="0" cy="-34" rx="16" ry="28" fill="#f6d5df" transform="rotate(0)" />
            <ellipse cx="0" cy="-34" rx="16" ry="28" fill="#f3c5d2" transform="rotate(60)" />
            <ellipse cx="0" cy="-34" rx="16" ry="28" fill="#f6d5df" transform="rotate(120)" />
            <ellipse cx="0" cy="-34" rx="16" ry="28" fill="#efb7c8" transform="rotate(180)" />
            <ellipse cx="0" cy="-34" rx="16" ry="28" fill="#f6d5df" transform="rotate(240)" />
            <ellipse cx="0" cy="-34" rx="16" ry="28" fill="#f3c5d2" transform="rotate(300)" />
            <circle r="10" fill="#c45c78" />
          </g>
          <g transform="translate(168 72) scale(0.55)">
            <ellipse cx="0" cy="-28" rx="12" ry="22" fill="#f8e0e8" />
            <ellipse cx="0" cy="-28" rx="12" ry="22" fill="#f4d0dc" transform="rotate(72)" />
            <ellipse cx="0" cy="-28" rx="12" ry="22" fill="#f8e0e8" transform="rotate(144)" />
            <ellipse cx="0" cy="-28" rx="12" ry="22" fill="#f0c4d2" transform="rotate(216)" />
            <ellipse cx="0" cy="-28" rx="12" ry="22" fill="#f8e0e8" transform="rotate(288)" />
            <circle r="7" fill="#d9899f" />
          </g>
        </svg>
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <div className="rise flex justify-end text-[0.68rem] uppercase tracking-[0.24em] text-muted">
          <p>Based in New Jersey</p>
        </div>

        <div className="flex flex-col justify-end pt-10 md:flex-1 md:pt-16">
          <p className="rise font-script text-4xl text-clay" style={{ animationDelay: "80ms" }}>
            With great love
          </p>
          <h1
            className="rise mt-5 max-w-5xl font-serif text-[clamp(3.4rem,11vw,8.6rem)] leading-[0.88] tracking-[-0.035em] text-ink"
            style={{ animationDelay: "140ms" }}
          >
            <span className="hero-plate">
              Natural, homemade<br />hair care.
            </span>
          </h1>
        </div>

        <div
          className="rise mt-12 border-t border-line pt-8 pb-8 md:mt-16"
          style={{ animationDelay: "260ms" }}
        >
          <p className="mx-auto max-w-xl text-center text-base leading-relaxed text-muted md:text-lg">
            Yngrid&apos;s natural homemade hair care products made for people who take great care of their hair.
          </p>
        </div>
      </div>
    </section>
  );
}
