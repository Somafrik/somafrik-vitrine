import Link from "next/link";
import { Section, SectionTitle } from "@/components/ui/Section";
import { Hero } from "@/components/sections/Hero";
import { ModulesGrid } from "@/components/sections/ModulesGrid";
import { BenefitsGrid } from "@/components/sections/BenefitsGrid";
import { RolesGrid } from "@/components/sections/RolesGrid";
import { Steps } from "@/components/sections/Steps";
import { Trust } from "@/components/sections/Trust";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { faq } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section id="modules">
        <SectionTitle
          eyebrow="Modules essentiels"
          title="Un socle MVP pret pour l'exploitation scolaire"
          description="Six modules complementaires pour couvrir l'ensemble de la vie de l'etablissement, du pilotage global jusqu'a la classe."
          center
        />
        <ModulesGrid />
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Benefices"
          title="Ce que Somafrik change au quotidien"
          center
        />
        <BenefitsGrid />
      </Section>

      <Section>
        <SectionTitle
          eyebrow="Acces par responsabilite"
          title="Chaque acteur voit son tableau de bord metier"
          description="Du Superadmin a l'eleve, chacun accede uniquement au perimetre qui le concerne."
          center
        />
        <RolesGrid />
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Comment ca marche"
          title="De la creation de l'etablissement au pilotage quotidien"
          center
        />
        <Steps />
      </Section>

      <Trust />

      <Section>
        <SectionTitle eyebrow="Questions frequentes" title="Vous vous demandez peut-etre..." center />
        <div className="mx-auto max-w-3xl">
          <FaqList items={faq.slice(0, 4)} />
          <p className="mt-6 text-center text-sm text-ink-soft">
            Vous avez d&apos;autres questions ?{" "}
            <Link href="/faq" className="link-underline text-ink">
              Consultez la FAQ complete
            </Link>
            .
          </p>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
