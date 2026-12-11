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

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-8" aria-hidden="true">
      <path
        fill="currentColor"
        transform="translate(2.4 2.4) scale(0.8)"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"
      />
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
                <a
                  className="text-ink transition-colors hover:text-clay"
                  href="https://wa.me/19083381272"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon />
                </a>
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
