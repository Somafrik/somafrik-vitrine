import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { ModulesGrid } from "@/components/sections/ModulesGrid";
import { RolesGrid } from "@/components/sections/RolesGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Fonctionnalités",
  description:
    "Découvrez les modules de Somafrik : gestion multi-établissements, utilisateurs et rôles, scolarité, finance, communication et rapports.",
  path: "/fonctionnalites",
});

export default function FonctionnalitesPage() {
  return (
    <>
      <Section>
        <SectionTitle
          eyebrow="Fonctionnalités"
          title="Tout ce qu’il faut pour piloter un établissement"
          description="Somafrik réunit six modules complémentaires, pensés pour un usage multi-pays et multi-établissements, avec des droits ajustables par rôle."
        />
        <ModulesGrid />
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Rôles et permissions"
          title="Une matrice de droits configurable"
          description="Le Superadmin ou l’administrateur d’établissement définit précisément qui peut créer, consulter, modifier ou supprimer, rôle par rôle."
        />
        <RolesGrid />
      </Section>

      <CtaBanner
        title="Envie de voir les modules en action ?"
        description="Créez un compte ou demandez une démonstration adaptée à votre réseau scolaire."
      />
    </>
  );
}