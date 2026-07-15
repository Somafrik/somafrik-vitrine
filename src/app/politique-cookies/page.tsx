import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de cookies",
  description: "Politique de cookies de Somafrik : types de cookies utilises et gestion du consentement.",
  path: "/politique-cookies",
});

export default function CookiesPage() {
  return (
    <LegalLayout title="Politique de cookies" updatedAt="15 juillet 2026">
      <section>
        <h2>Qu&apos;est-ce qu&apos;un cookie ?</h2>
        <p>
          Un cookie est un petit fichier depose sur votre appareil lors de la visite d&apos;un site.
          Il permet notamment de memoriser vos preferences et de mesurer l&apos;audience.
        </p>
      </section>

      <section>
        <h2>Cookies utilises</h2>
        <ul>
          <li>
            <strong>Cookies techniques</strong> : necessaires au fonctionnement du site et a la
            memorisation de votre choix de consentement.
          </li>
          <li>
            <strong>Mesure d&apos;audience</strong> : statistiques anonymes et agregees, uniquement
            si vous y consentez.
          </li>
        </ul>
        <p>Ce site n&apos;utilise pas de cookies publicitaires.</p>
      </section>

      <section>
        <h2>Gestion du consentement</h2>
        <p>
          Lors de votre premiere visite, une banniere vous permet d&apos;accepter ou de refuser la
          mesure d&apos;audience. Vous pouvez modifier votre choix a tout moment en effacant les
          donnees de site de votre navigateur.
        </p>
      </section>
    </LegalLayout>
  );
}
