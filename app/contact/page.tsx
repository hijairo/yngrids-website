import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SectionLabel } from "@/components/SectionLabel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Yngrids about a commission, a collaboration, or a visit to the studio.",
};

const details = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Telephone", value: site.phone, href: site.phoneHref },
];

export default function ContactPage() {
  return (
    <main id="content" className="px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionLabel index="04">Correspondence</SectionLabel>
          <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            Write to the studio.
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Commissions and collaborations. The note below stays on this page. For a reply, write to the studio.
          </p>

          <dl className="mt-12 space-y-8 border-t border-line pt-8">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">{item.label}</dt>
                <dd className="mt-2">
                  <a className="text-lg text-ink transition-colors hover:text-clay" href={item.href}>
                    {item.value}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Studio</dt>
              <dd className="mt-2 text-lg leading-relaxed">
                {site.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Visits</dt>
              <dd className="mt-2 text-lg">{site.hours}</dd>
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
