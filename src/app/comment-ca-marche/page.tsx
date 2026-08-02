import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { Steps } from "@/components/sections/Steps";
import { Trust } from "@/components/sections/Trust";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Comment ca marche",
  description:
    "De la creation de l'établissement au pilotage quotidien : decouvrez le parcours Somafrik en cinq étapes simples.",
  path: "/comment-ca-marche",
});

export default function CommentCaMarchePage() {
  return (
    <>
      <Section>
        <SectionTitle
          eyebrow="Comment ca marche"
          title="Un demarrage en cinq étapes"
          description="Somafrik s'adapte à l'organisation de votre réseau scolaire, de la mise en place jusqu'au suivi des indicateurs."
        />
        <Steps />
      </Section>

      <Trust />

      <CtaBanner />
    </>
  );
}
