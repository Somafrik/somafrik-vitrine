import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_CATEGORIES = ["support", "partenariat", "presse", "investissement", "autre"];

function sanitize(value: unknown, max = 5000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Requete invalide." }, { status: 400 });
  }

  // Anti-spam : si le honeypot est rempli, on ignore silencieusement.
  if (sanitize(payload.company)) {
    return NextResponse.json({ ok: true });
  }

  const name = sanitize(payload.name, 120);
  const email = sanitize(payload.email, 200);
  const organization = sanitize(payload.organization, 200);
  const category = sanitize(payload.category, 40);
  const message = sanitize(payload.message, 5000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Merci de renseigner votre nom, votre email et votre message." },
      { status: 400 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
  }
  if (category && !VALID_CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Type de demande invalide." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  // Si l'email n'est pas encore configure, on journalise sans donnees sensibles
  // et on renvoie un succes pour ne pas bloquer l'integration.
  if (!apiKey || !toEmail || !fromEmail) {
    console.info(
      `[contact] Nouveau message recu (categorie=${category || "n/a"}). ` +
        "Service email non configure : definissez RESEND_API_KEY, CONTACT_TO_EMAIL et CONTACT_FROM_EMAIL.",
    );
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Somafrik] ${category || "contact"} - ${name}`,
        text: [
          `Nom : ${name}`,
          `Email : ${email}`,
          `Organisation : ${organization || "-"}`,
          `Categorie : ${category || "-"}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend a repondu ${res.status}`);
    }
  } catch (err) {
    console.error("[contact] Echec de l'envoi email :", err instanceof Error ? err.message : "inconnu");
    return NextResponse.json(
      { error: "L'envoi a echoue. Reessayez plus tard ou ecrivez-nous directement." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
