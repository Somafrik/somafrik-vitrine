import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Icon } from "@/components/ui/Icon";
import { about } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "La vision, la mission, l’origine et les valeurs de Somafrik, la plateforme de gestion des établissements scolaires africains.",
  path: "/a-propos",
});

export default function AProposPage() {
  return (
    <>
      <Section>
        <SectionTitle
          eyebrow="À propos"
          title="Notre raison d’être"
          description={about.origin}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-brand-100 bg-brand-50/50 p-8">
            <h2 className="text-xl font-semibold text-brand-800">
              Notre vision
            </h2>
            <p className="mt-3 text-ink-soft">{about.vision}</p>
          </article>

          <article className="rounded-2xl border border-brand-100 bg-brand-50/50 p-8">
            <h2 className="text-xl font-semibold text-brand-800">
              Notre mission
            </h2>
            <p className="mt-3 text-ink-soft">{about.mission}</p>
          </article>
        </div>
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Nos valeurs"
          title="Ce qui guide chaque décision"
          center
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((value) => (
            <article
              key={value.title}
              className="rounded-2xl border border-brand-100 bg-white p-6"
            >
              <h3 className="text-base font-semibold text-ink">
                {value.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{value.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle
          eyebrow="Objectifs"
          title="Où nous allons"
        />

        <ul className="mt-8 space-y-4">
          {about.goals.map((goal) => (
            <li key={goal} className="flex gap-3">
              <span className="mt-0.5 inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                <Icon name="check" className="h-4 w-4" />
              </span>

              <span className="text-ink-soft">{goal}</span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}