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
          title="Une plateforme complète pour la gestion scolaire"
          description="Six domaines complémentaires couvrent le pilotage des établissements, la scolarité, les finances, la communication et le suivi des données."
          center
        />
        <ModulesGrid />
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Bénéfices"
          title="Ce que Somafrik change au quotidien"
          center
        />
        <BenefitsGrid />
      </Section>

      <Section>
        <SectionTitle
          eyebrow="Accès par responsabilité"
          title="Chaque acteur dispose de son espace métier"
          description="Du Superadmin à l’élève, chacun accède uniquement aux fonctions et aux données qui correspondent à son rôle."
          center
        />
        <RolesGrid />
      </Section>

      <Section className="bg-brand-50/40">
        <SectionTitle
          eyebrow="Comment ça marche"
          title="De la création de l’établissement au pilotage quotidien"
          center
        />
        <Steps />
      </Section>

      <Trust />

      <Section>
        <SectionTitle
          eyebrow="Questions fréquentes"
          title="Vous vous demandez peut-être…"
          center
        />

        <div className="mx-auto max-w-3xl">
          <FaqList items={faq.slice(0, 4)} />

          <p className="mt-6 text-center text-sm text-ink-soft">
            Vous avez d&apos;autres questions ?{" "}
            <Link href="/faq" className="link-underline text-ink">
              Consultez la FAQ complète
            </Link>
            .
          </p>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}