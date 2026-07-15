"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { contactCategories } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1 block w-full rounded-lg border border-brand-200 bg-white px-3 py-2 text-ink shadow-sm placeholder:text-ink-soft/60 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error ?? "Une erreur est survenue.");
      }

      trackEvent("formulaire_envoye", { categorie: String(data.category ?? "") });
      setStatus("success");
      setMessage("Merci ! Votre message a bien ete envoye. Nous vous repondrons rapidement.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer le message. Reessayez plus tard.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Champ piege anti-spam (honeypot), masque aux utilisateurs */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Ne pas remplir</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Nom complet <span className="text-accent-600">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email <span className="text-accent-600">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="organization" className="text-sm font-medium text-ink">
            Etablissement / organisation
          </label>
          <input id="organization" name="organization" type="text" className={inputClass} />
        </div>
        <div>
          <label htmlFor="category" className="text-sm font-medium text-ink">
            Type de demande <span className="text-accent-600">*</span>
          </label>
          <select id="category" name="category" required defaultValue="support" className={inputClass}>
            {contactCategories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          Message <span className="text-accent-600">*</span>
        </label>
        <textarea id="message" name="message" required rows={5} className={inputClass} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Envoi en cours..." : "Envoyer le message"}
        </Button>

        {message ? (
          <p
            role="status"
            className={`text-sm ${status === "error" ? "text-red-600" : "text-brand-700"}`}
          >
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
