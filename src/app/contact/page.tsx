import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig, contactCategories } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez l'equipe Somafrik pour le support, un partenariat, la presse ou un investissement. Reponse rapide par email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionTitle
            eyebrow="Contact"
            title="Parlons de votre projet"
            description="Une question, une demande de demonstration ou un partenariat ? Ecrivez-nous, nous vous repondons rapidement."
          />

          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="font-semibold text-ink">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${siteConfig.contactEmail}`} className="link-underline text-ink-soft">
                  {siteConfig.contactEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Reseaux sociaux</dt>
              <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {siteConfig.socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-ink-soft"
                  >
                    {s.label}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Types de demande</dt>
              <dd className="mt-1 text-ink-soft">
                {contactCategories.map((c) => c.label).join(" - ")}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
