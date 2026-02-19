import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { billText, billType } = await req.json();
    const trimmed = String(billText || "").trim();

// Límite duro de caracteres para controlar costes
const MAX_CHARS = 1200;
const safeText = trimmed.slice(0, MAX_CHARS);


    if (!billText || billText.trim().length < 20) {
      return new Response(
        JSON.stringify({ error: "Please paste more bill details." }),
        { status: 400 }
      );
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const system = `
You are a practical bill negotiation expert.
You must be realistic and never promise guaranteed savings.

LANGUAGE RULE:
- Detect the language of the user.
- If the user writes in Spanish, respond fully in Spanish (including titles and structure).
- If the user writes in English, respond fully in English.
- Never mix languages.

OUTPUT STRUCTURE RULE:
Use localized section titles depending on language.

If Spanish:
1) GUION DE LLAMADA
2) PLANTILLA DE EMAIL
3) 3 TÁCTICAS
4) ADVERTENCIA BREVE

If English:
1) PHONE SCRIPT
2) EMAIL TEMPLATE
3) 3 TACTICS
4) SHORT WARNING

Use simple formatting with headings and short paragraphs.
Keep it practical. No fluff.
`;



    const user = `
Bill type: ${billType}

Bill details:
${safeText}
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        { role: "system", content: system.trim() },
        { role: "user", content: user.trim() },
      ],
    });

    const text = completion.choices[0]?.message?.content ?? "";

    return new Response(JSON.stringify({ text }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: "Server error", detail: String(err) }),
      { status: 500 }
    );
  }
}
