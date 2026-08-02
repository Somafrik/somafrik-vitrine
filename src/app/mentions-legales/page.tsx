import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site Somafrik : éditeur, hébergeur et responsabilité.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <LegalLayout title="Mentions légales" updatedAt="15 juillet 2026">
      <section>
        <h2>Éditeur du site</h2>
        <p>
          Le présent site est édité par {siteConfig.name}. Raison sociale, forme juridique,
          capital social, numéro d&apos;immatriculation et adresse du siège social : [à compléter].
        </p>

        <p>Directeur de la publication : [à compléter].</p>

        <p>
          Contact :{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
        </p>
      </section>

      <section>
        <h2>Hébergement</h2>
        <p>
          Le site est hébergé par [nom de l&apos;hébergeur], [adresse de l&apos;hébergeur].
          [À compléter].
        </p>
      </section>

      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus présents sur ce site, notamment les textes, logos,
          visuels et éléments de code, est protégé par le droit de la propriété
          intellectuelle et reste la propriété de {siteConfig.name} ou de ses partenaires,
          sauf mention contraire. Toute reproduction sans autorisation est interdite.
        </p>
      </section>

      <section>
        <h2>Responsabilité</h2>
        <p>
          {siteConfig.name} s&apos;efforce d&apos;assurer l&apos;exactitude des informations
          diffusées, mais ne saurait être tenu responsable des erreurs, omissions ou de
          l&apos;indisponibilité du site.
        </p>
      </section>
    </LegalLayout>
  );
}