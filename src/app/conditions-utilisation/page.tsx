import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Conditions generales d'utilisation",
  description: "Conditions generales d'utilisation du site vitrine Somafrik.",
  path: "/conditions-utilisation",
});

export default function CguPage() {
  return (
    <LegalLayout title="Conditions generales d'utilisation" updatedAt="15 juillet 2026">
      <section>
        <h2>Objet</h2>
        <p>
          Les presentes conditions encadrent l&apos;utilisation du site vitrine {siteConfig.name}.
          En naviguant sur le site, vous acceptez ces conditions.
        </p>
      </section>

      <section>
        <h2>Acces au site</h2>
        <p>
          Le site est accessible gratuitement. {siteConfig.name} se reserve le droit de le faire
          evoluer, de le suspendre ou d&apos;en interrompre l&apos;acces pour maintenance sans preavis.
        </p>
      </section>

      <section>
        <h2>Utilisation</h2>
        <p>
          L&apos;utilisateur s&apos;engage a ne pas perturber le fonctionnement du site, a ne pas
          tenter d&apos;y acceder de maniere frauduleuse et a respecter la legislation en vigueur.
        </p>
      </section>

      <section>
        <h2>Liens et services externes</h2>
        <p>
          Le site renvoie vers l&apos;application {siteConfig.name}. L&apos;utilisation de
          l&apos;application est regie par ses propres conditions.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Pour toute question relative a ces conditions :{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
