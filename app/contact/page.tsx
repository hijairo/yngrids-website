import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Yngrids about a commission, a collaboration, or a visit to the studio.",
};

const details = [
  {
    label: "Email",
    links: [{ label: site.email, href: `mailto:${site.email}` }],
  },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-8" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main id="content" className="px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            Write to Us.
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Interested in our products? Send us a message below.
          </p>

          <dl className="mt-12 space-y-8 border-t border-line pt-8">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">{item.label}</dt>
                <dd className="mt-2 space-y-1">
                  {item.links.map((link) =>
                    link.href ? (
                      <a
                        key={link.label}
                        className="block text-lg text-ink transition-colors hover:text-clay"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <span key={link.label} className="block text-lg text-ink">
                        {link.label}
                      </span>
                    ),
                  )}
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Social Media</dt>
              <dd className="mt-3 flex items-center gap-4">
                {site.instagram ? (
                  <a
                    className="text-ink transition-colors hover:text-clay"
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <InstagramIcon />
                  </a>
                ) : (
                  <span className="text-ink" role="img" aria-label="Instagram">
                    <InstagramIcon />
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
