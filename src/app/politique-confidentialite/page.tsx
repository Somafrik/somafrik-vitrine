import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de Somafrik : données collectées, finalités, conservation et droits.",
  path: "/politique-confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <LegalLayout title="Politique de confidentialité" updatedAt="15 juillet 2026">
      <section>
        <h2>Données collectées</h2>
        <p>
          Via le formulaire de contact, nous collectons uniquement les données nécessaires au
          traitement de votre demande : nom, adresse e-mail, organisation (facultatif), type de
          demande et contenu du message.
        </p>
      </section>

      <section>
        <h2>Finalités</h2>
        <ul>
          <li>Répondre à vos demandes de contact, de support ou de partenariat.</li>
          <li>Mesurer l&apos;audience du site de manière agrégée et anonyme.</li>
        </ul>
      </section>

      <section>
        <h2>Conservation</h2>
        <p>
          Les messages sont conservés le temps nécessaire au traitement de la demande, puis archivés
          ou supprimés conformément à nos obligations légales.
        </p>
      </section>

      <section>
        <h2>Partage</h2>
        <p>
          Vos données ne sont ni vendues ni cédées. Elles peuvent être traitées par nos prestataires
          techniques (hébergement, envoi d&apos;e-mails) dans le strict cadre du service.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement et
          d&apos;opposition sur vos données. Pour l&apos;exercer, écrivez à{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      </section>
    </LegalLayout>
  );
}