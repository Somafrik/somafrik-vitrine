import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui/Section";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { faq, siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FAQ",
  description:
    "Questions frequentes sur Somafrik : qu'est-ce que la plateforme, a qui elle s'adresse, la securite des donnees, le support et les partenariats.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Section>
        <SectionTitle
          eyebrow="FAQ"
          title="Questions frequentes"
          description={`Vous ne trouvez pas votre reponse ? Ecrivez-nous a ${siteConfig.contactEmail}.`}
        />
        <div className="mx-auto max-w-3xl">
          <FaqList items={faq} />
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
