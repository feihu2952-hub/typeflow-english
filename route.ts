// src/app/api/generate/route.ts
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { Sentence } from "@/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { topic, difficulty, count = 6 } = await req.json();

    if (!topic?.trim()) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: `Generate ${count} natural English sentences for the topic: "${topic}".
${difficulty ? `Target difficulty: ${difficulty}.` : "Vary difficulty from beginner to advanced."}

Requirements:
- Each sentence must sound natural to native speakers, NOT textbook-like
- Include practical, real-world expressions
- Vary sentence length and complexity

Return ONLY a valid JSON array with NO markdown, NO explanation:
[
  {
    "en": "Full English sentence.",
    "zh": "中文翻译",
    "level": "BEGINNER|ELEMENTARY|INTERMEDIATE|UPPER_INTERMEDIATE|ADVANCED|EXPERT",
    "category": "${topic}",
    "source": null,
    "tags": ["tag1", "tag2"]
  }
]`,
        },
      ],
    });

    const raw = message.content
      .filter((b) => b.type === "text")
      .map((b) => (b as any).text)
      .join("");

    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed: Omit<Sentence, "id" | "isPublic">[] = JSON.parse(clean);

    const sentences: Sentence[] = parsed.map((s, i) => ({
      ...s,
      id: `ai-${Date.now()}-${i}`,
      isPublic: false,
    }));

    return NextResponse.json({ sentences });
  } catch (err: any) {
    console.error("[/api/generate]", err);
    return NextResponse.json({ error: err.message ?? "Internal error" }, { status: 500 });
  }
}
