// Suivi d'evenements respectueux de la vie privee via Plausible (optionnel).
// Ne fait rien si Plausible n'est pas configure.

type EventName =
  | "cta_creer_compte"
  | "cta_se_connecter"
  | "cta_app"
  | "formulaire_envoye"
  | "liste_attente"
  | "consultation_fonctionnalites";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

export function trackEvent(name: EventName, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.plausible?.(name, props ? { props } : undefined);
}
