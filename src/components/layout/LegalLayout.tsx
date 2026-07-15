import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function LegalLayout({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    <Container className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-ink-soft">Derniere mise a jour : {updatedAt}</p>
        <div className="mt-10 space-y-8 text-ink-soft [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_h2]:mt-2 [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_a]:text-ink [&_a]:underline">
          {children}
        </div>
      </div>
    </Container>
  );
}
