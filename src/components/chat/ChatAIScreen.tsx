"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const EXAMPLE_SENTENCES = [
  "Hari ini aku lagi marah banget 😡",
  "Di kampus semua terasa berat dan lelah",
  "Aku habis ikut event buat aku senang 😊",
];

export function ChatAIScreen() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // true kalau sudah ada jawaban AI -> contoh kalimat disembunyikan
  const hasAssistantReply = useMemo(
    () => messages.some((m) => m.role === "assistant"),
    [messages]
  );

  async function handleSend() {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");
    setError(null);

    const userMsg: ChatMessage = { role: "user", content: userText };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      if (!res.ok) {
        throw new Error("Gagal menghubungi AI.");
      }

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content:
          data.reply ??
          "Maaf, AI tidak bisa merespons saat ini. Coba beberapa saat lagi, ya.",
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setError(
        err?.message || "Terjadi kesalahan saat menghubungi AI. Coba lagi."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleExampleClick(text: string) {
    setInput(text);
  }

  return (
    <section className="mt-10 md:mt-14">
      <div className="mx-auto flex w-full max-w-5xl flex-col">
        {/* JUDUL */}
        <h1 className="text-center text-[32px] font-semibold text-[#000000] md:text-[40px] lg:text-[48px]">
          Gunakan AI untuk mendeteksi emosi
        </h1>

        {/* INPUT CARD – lebih lebar + jarak lebih besar dari judul */}
        <div className="mt-12 w-full">
          <div className="relative w-full rounded-[24px] bg-[#F9D7DD] px-7 py-6 md:px-9 md:py-7">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Coba tuliskan apa yang kamu rasakan pada AI"
              className="block h-[170px] w-full resize-none bg-transparent text-[18px] font-normal text-[#4A4A4A] outline-none placeholder:text-[19px] placeholder:font-normal placeholder:text-[#7A7A7A] md:text-[20px]"
            />

            {/* tombol kirim (panah ke atas) */}
            <button
              type="button"
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="absolute bottom-6 right-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#696FC7] text-white shadow-[0_3px_8px_rgba(0,0,0,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  d="M10 15V5M10 5l-4 4M10 5l4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* CONTOH KALIMAT – sejajar dengan start input, hilang setelah ada jawaban AI */}
        {!hasAssistantReply && (
          <div className="mt-6 w-full">
            <p className="mb-3 text-[18px] font-medium text-[#000000]">
              Contoh kalimat:
            </p>

            <div className="flex flex-wrap gap-3">
              {EXAMPLE_SENTENCES.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => handleExampleClick(text)}
                  className="flex items-center gap-3 rounded-[9999px] border border-[#A6A6A6] bg-[#FFF1EB] px-5 py-2 text-left text-[18px] font-normal text-[#6A6A6A] md:text-[20px]"
                >
                  <span>{text}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#A6A6A6]">
                    <span className="text-[13px]">{">"}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* HASIL / CHAT LOG */}
        <div className="mt-10 flex flex-col gap-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-full rounded-[18px] px-5 py-3 text-[16px] md:text-[18px] ${
                m.role === "user"
                  ? "self-end bg-[#E8E8FF] text-[#1E1E1E]"
                  : "self-start bg-[#F5F5F5] text-[#1E1E1E]"
              }`}
            >
              {m.content}
            </div>
          ))}

          {loading && (
            <p className="text-sm text-[#6A6A6A]">
              AI sedang menganalisis perasaanmu...
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}