import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { ModulesGrid } from "@/components/sections/ModulesGrid";
import { RolesGrid } from "@/components/sections/RolesGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Fonctionnalites",
  description:
    "Decouvrez les modules de Somafrik : gestion multi-etablissements, utilisateurs et roles, scolarite, finance, communication et rapports.",
  path: "/fonctionnalites",
});

export default function FonctionnalitesPage() {
  return (
    <>
      <Section>
        <SectionTitle
          eyebrow="Fonctionnalites"
          title="Tout ce qu'il faut pour piloter un etablissement"
          description="Somafrik reunit six modules complementaires, pensees pour un usage multi-pays et multi-etablissements avec des droits ajustables par role."
        />
        <ModulesGrid />
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Roles et permissions"
          title="Une matrice de droits configurable"
          description="Le Superadmin ou l'administrateur d'etablissement definit precisement qui peut creer, consulter, modifier ou supprimer, role par role."
        />
        <RolesGrid />
      </Section>

      <CtaBanner
        title="Envie de voir les modules en action ?"
        description="Creez un compte ou demandez une demonstration adaptee a votre reseau scolaire."
      />
    </>
  );
}
