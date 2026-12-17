import { NextResponse } from "next/server";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Chat is not configured. Add OPENAI_API_KEY in the deployment environment." },
      { status: 503 },
    );
  }

  let body: { messages?: IncomingMessage[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages)
    ? body.messages
        .filter((message) =>
          (message.role === "user" || message.role === "assistant") &&
          typeof message.content === "string",
        )
        .slice(-12)
    : [];

  if (!messages.length) {
    return NextResponse.json({ error: "Add a message first." }, { status: 400 });
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are CETVERSE AI, a helpful MHT-CET engineering admissions assistant. Explain categories, branches, colleges, CAP rounds and cutoff planning clearly. Never guarantee admissions or invent cutoff numbers. If official cutoff data is unavailable, say so and recommend checking official MHT-CET CAP sources.",
        },
        ...messages,
      ],
      temperature: 0.4,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error("OpenAI API error:", response.status, detail);
    return NextResponse.json(
      { error: "The AI provider could not complete the request." },
      { status: 502 },
    );
  }

  const data = await response.json();
  const message = data.choices?.[0]?.message?.content;
  if (typeof message !== "string" || !message.trim()) {
    return NextResponse.json({ error: "The assistant returned an empty response." }, { status: 502 });
  }

  return NextResponse.json({ message });
}
