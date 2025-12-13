"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string; // ISO string
};

const EXAMPLE_SENTENCES = [
  "Hari ini aku lagi marah banget 😡",
  "Di kampus semua terasa berat dan lelah",
  "Aku habis ikut event buat aku senang 😊",
];

function formatTimestamp(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleString("id-ID", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export function ChatAIScreen() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasExampleUsed, setHasExampleUsed] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const hasAssistantReply = useMemo(
    () => messages.some((m) => m.role === "assistant"),
    [messages]
  );

  const showExamples = !hasExampleUsed && messages.length === 0;

  // ==== LOAD USER + CHAT HISTORY DARI SUPABASE ====
  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const { data } = await supabase.auth.getUser();
        if (!mounted) return;

        const uid = data.user?.id ?? null;
        setUserId(uid);

        if (!uid) {
          // tidak login → tidak ada history dari DB
          setMessages([]);
          setInitialLoading(false);
          return;
        }

        const { data: rows, error } = await supabase
          .from("chat_ai_messages")
          .select("id, role, content, created_at")
          .eq("user_id", uid)
          .order("created_at", { ascending: true });

        if (error) {
          console.error("load chat_ai_messages error:", error);
          setMessages([]);
        } else if (rows) {
          const mapped: ChatMessage[] = rows.map((r: any) => ({
            id: r.id,
            role: r.role,
            content: r.content,
            timestamp: r.created_at,
          }));
          setMessages(mapped);
        }
      } catch (err) {
        console.error("load chat history error:", err);
        setMessages([]);
      } finally {
        if (mounted) setInitialLoading(false);
      }
    }

    load();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const uid = session?.user?.id ?? null;
      setUserId(uid);

      // reload history saat user login/logout
      if (uid) {
        supabase
          .from("chat_ai_messages")
          .select("id, role, content, created_at")
          .eq("user_id", uid)
          .order("created_at", { ascending: true })
          .then(({ data: rows, error }) => {
            if (error || !rows) {
              console.error("reload chat_ai_messages error:", error);
              setMessages([]);
              return;
            }
            const mapped: ChatMessage[] = rows.map((r: any) => ({
              id: r.id,
              role: r.role,
              content: r.content,
              timestamp: r.created_at,
            }));
            setMessages(mapped);
          });
      } else {
        setMessages([]);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // ==== SCROLL OTOMATIS KE BAWAH SAAT PESAN / LOADING BERUBAH ====
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages, loading]);

  async function persistMessage(role: "user" | "assistant", content: string) {
    if (!userId) return; // kalau tidak login, skip simpan ke DB

    const { error } = await supabase.from("chat_ai_messages").insert({
      user_id: userId,
      role,
      content,
    });

    if (error) {
      console.error("insert chat_ai_messages error:", error);
    }
  }

  async function handleSend() {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");
    setError(null);
    setHasExampleUsed(true); // begitu kirim manual, contoh hilang

    const nowIso = new Date().toISOString();

    const userMsg: ChatMessage = {
      id: `user-${nowIso}-${Math.random().toString(36).slice(2, 8)}`,
      role: "user",
      content: userText,
      timestamp: nowIso,
    };

    setMessages((prev) => [...prev, userMsg]);
    void persistMessage("user", userText);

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

      const replyText: string =
        data.reply ??
        "Maaf, AI tidak bisa merespons saat ini. Coba beberapa saat lagi, ya.";

      const aiIso = new Date().toISOString();

      const assistantMsg: ChatMessage = {
        id: `assistant-${aiIso}-${Math.random().toString(36).slice(2, 8)}`,
        role: "assistant",
        content: replyText,
        timestamp: aiIso,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      void persistMessage("assistant", replyText);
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
    setHasExampleUsed(true); // pilih contoh → contoh hilang
  }

  return (
    <section className="mt-10 md:mt-14">
      {/* AREA CHAT + JUDUL */}
      <div className="mx-auto w-full max-w-5xl pb-40">
        {/* JUDUL */}
        <h1 className="text-center text-[32px] font-semibold text-ruangpulih-text md:text-[40px] lg:text-[48px]">
          Gunakan AI untuk mendeteksi emosi
        </h1>

        {/* CHAT LOG */}
        <div className="mt-8 flex flex-col gap-4">
          {initialLoading && (
            <p className="text-sm text-ruangpulih-grey">Memuat riwayat chat...</p>
          )}

          {!initialLoading && messages.length === 0 && (
            <div className="rounded-[18px] bg-[#F5F5F5] px-5 py-4 text-[15px] text-[#37474F] md:text-[16px]">
              Coba tuliskan apa pun yang kamu rasakan. AI akan merespons
              secara empatik dan mencoba mendeteksi mood-mu.
            </div>
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${
                m.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-full rounded-[18px] px-5 py-3 text-[16px] md:text-[18px] ${
                  m.role === "user"
                    ? "bg-[#F2F3FF] text-ruangpulih-text"
                    : "bg-[#F5F5F5] text-ruangpulih-text"
                }`}
              >
                <p className="whitespace-pre-line">{m.content}</p>
              </div>
              <span className="mt-1 text-xs text-ruangpulih-grey">
                {formatTimestamp(m.timestamp)}
              </span>
            </div>
          ))}

          {loading && (
            <p className="text-sm text-ruangpulih-grey">
              AI sedang menganalisis perasaanmu...
            </p>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}

          {/* spacer kecil di atas input supaya tidak terlalu mepet */}
          <div className="h-4" />
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* BAR INPUT FIXED DI BAWAH */}
      <div className="fixed inset-x-0 bottom-0 z-20 bg-white/95 backdrop-blur">
        <div className="mx-auto w-full max-w-5xl px-4 pb-4 pt-3">
          {/* Contoh kalimat – hilang setelah dipilih ATAU setelah user kirim pesan apa pun */}
          {!initialLoading && showExamples && (
            <div className="mb-2 flex flex-wrap gap-2">
              {EXAMPLE_SENTENCES.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => handleExampleClick(text)}
                  className="flex items-center gap-2 rounded-[9999px] border border-[#A6A6A6] bg-[#FFF1EB] px-4 py-1.5 text-left text-[13px] font-normal text-[#6A6A6A] md:text-[14px]"
                >
                  <span>{text}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#A6A6A6]">
                    <span className="text-[11px]">{">"}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Input textarea */}
          <div className="relative rounded-[24px] bg-ruangpulih-mint px-5 py-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Coba tuliskan apa yang kamu rasakan pada AI"
              rows={3}
              className="max-h-40 min-h-[72px] w-full resize-none border-none bg-transparent pr-12 text-[15px] font-normal text-[#4A4A4A] outline-none placeholder:text-[15px] placeholder:text-[#37474F] md:text-[17px]"
            />

            <button
              type="button"
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="absolute bottom-3 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#696FC7] text-black shadow-[0_3px_8px_rgba(0,0,0,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 md:h-10 md:w-10"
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
      </div>
    </section>
  );
}