// src/app/api/chat-ai/route.ts
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GOOGLE_API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Helper untuk ubah jawaban Gemini -> format teks final
function formatReply(raw: string) {
  const codeMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const jsonCandidate = codeMatch ? codeMatch[1].trim() : raw.trim();

  try {
    const parsed = JSON.parse(jsonCandidate);
    const respons =
      typeof parsed.respons === "string" ? parsed.respons.trim() : "";
    const moodRaw =
      typeof parsed.mood === "string" ? parsed.mood.trim() : "";

    const allowedMoods = ["happy", "calm", "dizzy", "angry", "sad"] as const;
    const mood = allowedMoods.includes(moodRaw as any)
      ? moodRaw
      : "tidak diketahui";

    // Format:
    // Respons:
    //
    // <isi respons>
    //
    // Mood yang terdeteksi ...
    return (
      `Respons:\n\n` +
      `${respons || "-"}\n\n` +
      `Mood yang terdeteksi (analisis ini bisa jadi tidak akurat): ${mood}`
    );
  } catch {
    return (
      `Respons:\n\n` +
      `${raw.trim() || "-"}\n\n` +
      `Mood yang terdeteksi (analisis ini bisa jadi tidak akurat): tidak diketahui`
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!ai) {
      console.error("GOOGLE_API_KEY belum diset");
      return NextResponse.json(
        { error: "Server AI belum dikonfigurasi." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Teks curhatan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const systemPrompt = `
Kamu adalah asisten empatik berbahasa Indonesia.

Tugasmu:
1. Tanggapi curhatan pengguna secara singkat (3–6 kalimat), fokus pada validasi emosi dan saran ringan.
2. Deteksi emosi utama pengguna dan pilih SATU label mood dari:
   - happy
   - calm
   - dizzy
   - angry
   - sad

⚠ SANGAT PENTING:
- Balas HANYA dengan sebuah objek JSON.
- TANPA penjelasan tambahan, TANPA backtick, TANPA blok kode markdown.
- Format PASTI seperti ini:

{"respons": "<respons empatikmu>", "mood": "<happy/calm/dizzy/angry/sad>"}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text:
                systemPrompt +
                `\n\nCurhatan pengguna:\n"""${message}"""`,
            },
          ],
        },
      ],
    });

    // library @google/genai biasanya punya helper text()
    const rawText =
      typeof (response as any).text === "function"
        ? await (response as any).text()
        : ((response as any).text as string | undefined) ??
          "Maaf, aku tidak bisa menjawab saat ini.";

    const formatted = formatReply(rawText);

    return NextResponse.json({ reply: formatted });
  } catch (err: any) {
    console.error("Gemini error:", err);
    return NextResponse.json(
      { error: "Gagal memproses permintaan AI." },
      { status: 500 }
    );
  }
}
