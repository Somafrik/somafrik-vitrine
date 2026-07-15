import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { Steps } from "@/components/sections/Steps";
import { Trust } from "@/components/sections/Trust";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Comment ca marche",
  description:
    "De la creation de l'etablissement au pilotage quotidien : decouvrez le parcours Somafrik en cinq etapes simples.",
  path: "/comment-ca-marche",
});

export default function CommentCaMarchePage() {
  return (
    <>
      <Section>
        <SectionTitle
          eyebrow="Comment ca marche"
          title="Un demarrage en cinq etapes"
          description="Somafrik s'adapte a l'organisation de votre reseau scolaire, de la mise en place jusqu'au suivi des indicateurs."
        />
        <Steps />
      </Section>

      <Trust />

      <CtaBanner />
    </>
  );
}
