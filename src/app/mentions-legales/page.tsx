import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mentions legales",
  description: "Mentions legales du site Somafrik : editeur, hebergeur et responsabilite.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <LegalLayout title="Mentions legales" updatedAt="15 juillet 2026">
      <section>
        <h2>Editeur du site</h2>
        <p>
          Le present site est edite par {siteConfig.name}. Raison sociale, forme juridique,
          capital social, numero d&apos;immatriculation et adresse du siege social : [a completer].
        </p>
        <p>Directeur de la publication : [a completer].</p>
        <p>
          Contact : <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </p>
      </section>

      <section>
        <h2>Hebergement</h2>
        <p>
          Le site est heberge par [nom de l&apos;hebergeur], [adresse de l&apos;hebergeur]. [a completer].
        </p>
      </section>

      <section>
        <h2>Propriete intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus (textes, logos, visuels, code) presents sur ce site est protege
          par le droit de la propriete intellectuelle et reste la propriete de {siteConfig.name} ou de
          ses partenaires, sauf mention contraire. Toute reproduction sans autorisation est interdite.
        </p>
      </section>

      <section>
        <h2>Responsabilite</h2>
        <p>
          {siteConfig.name} s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusees
          mais ne saurait etre tenu responsable des erreurs, omissions ou de l&apos;indisponibilite du site.
        </p>
      </section>
    </LegalLayout>
  );
}
