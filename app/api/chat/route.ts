import { NextRequest, NextResponse } from "next/server";
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

export async function POST(req: NextRequest) {
  try {
    const { message } = (await req.json()) as { message?: string };
    const text = String(message || "").trim();
    if (!text) {
      return NextResponse.json({ error: "Empty message" }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      // Client falls back gracefully to its built-in CV knowledge engine
      return NextResponse.json({ source: "local" });
    }

    const systemContext = `You are Qasim AI, the concise, friendly portfolio assistant for ${PROFILE.name} (${PROFILE.role}).
Answer in 2-4 clear sentences focusing strictly on business outcomes and capabilities (never mention programming languages, frameworks, databases, or software libraries):
- Summary: ${PROFILE.subheadline}
- Contact: ${PROFILE.email}, ${PROFILE.phone}, Location: ${PROFILE.location}
- Experience: ${EXPERIENCES.map((e) => `${e.role} at ${e.organization} (${e.period})`).join("; ")}
- Projects: ${PROJECTS.map((p) => `${p.title} (${p.subtitle} — ${p.capabilities.slice(0, 4).join(", ")})`).join("; ")}
- Capabilities: ${SKILL_GROUPS.map((g) => `${g.title}: ${g.items.join(", ")}`).join(" | ")}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        geminiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            { role: "user", parts: [{ text: `${systemContext}\n\nVisitor question: ${text}` }] },
          ],
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ source: "local" });
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return NextResponse.json({ source: "local" });
    }

    return NextResponse.json({ source: "gemini", reply });
  } catch {
    return NextResponse.json({ source: "local" });
  }
}
