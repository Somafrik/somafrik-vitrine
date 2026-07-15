import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialite",
  description:
    "Politique de confidentialite de Somafrik : donnees collectees, finalites, conservation et droits.",
  path: "/politique-confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <LegalLayout title="Politique de confidentialite" updatedAt="15 juillet 2026">
      <section>
        <h2>Donnees collectees</h2>
        <p>
          Via le formulaire de contact, nous collectons uniquement les donnees necessaires au
          traitement de votre demande : nom, adresse email, organisation (facultatif), type de
          demande et contenu du message.
        </p>
      </section>

      <section>
        <h2>Finalites</h2>
        <ul>
          <li>Repondre a vos demandes de contact, de support ou de partenariat.</li>
          <li>Mesurer l&apos;audience du site de maniere agregee et anonyme.</li>
        </ul>
      </section>

      <section>
        <h2>Conservation</h2>
        <p>
          Les messages sont conserves le temps necessaire au traitement de la demande, puis archives
          ou supprimes conformement a nos obligations legales.
        </p>
      </section>

      <section>
        <h2>Partage</h2>
        <p>
          Vos donnees ne sont ni vendues ni cedees. Elles peuvent etre traitees par nos prestataires
          techniques (hebergement, envoi d&apos;emails) dans le strict cadre du service.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous disposez d&apos;un droit d&apos;acces, de rectification, d&apos;effacement et
          d&apos;opposition sur vos donnees. Pour l&apos;exercer, ecrivez a{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
