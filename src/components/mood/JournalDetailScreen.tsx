"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type Entry = {
  id: string;
  title: string | null;
  content: string | null;
};

export function JournalDetailScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const entryIdParam = searchParams.get("entryId");
  const from = searchParams.get("from");

  const [userId, setUserId] = useState<string | null>(null);
  const [currentEntryId, setCurrentEntryId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [textColor, setTextColor] = useState("#000000");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const editorRef = useRef<HTMLDivElement | null>(null);

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/signin");
        return;
      }

      setUserId(user.id);

      let entry: Entry | null = null;

      if (entryIdParam) {
        // ambil entry berdasarkan id
        const { data, error } = await supabase
          .from("mood_entries")
          .select("id, title, content")
          .eq("id", entryIdParam)
          .eq("user_id", user.id)
          .maybeSingle();

        if (!error && data) {
          entry = data as Entry;
        }
      }

      if (!entry) {
        // fallback: cari entry hari ini, kalau belum ada → buat
        const today = todayISO();
        const { data: existing, error: exErr } = await supabase
          .from("mood_entries")
          .select("id, title, content")
          .eq("user_id", user.id)
          .eq("entry_date", today)
          .maybeSingle();

        if (!exErr && existing) {
          entry = existing as Entry;
        } else {
          const { data: inserted, error: insErr } = await supabase
            .from("mood_entries")
            .insert({
              user_id: user.id,
              entry_date: today,
            })
            .select("id, title, content")
            .single();

          if (!insErr && inserted) {
            entry = inserted as Entry;
          }
        }
      }

      if (entry) {
        setCurrentEntryId(entry.id);
        setTitle(entry.title || "");
        if (editorRef.current) {
          editorRef.current.innerHTML = entry.content || "";
        }
      }

      setLoading(false);
    })();
  }, [entryIdParam, router]);

  function exec(command: string, value?: string) {
    if (typeof document === "undefined") return;
    document.execCommand(command, false, value);
  }

  async function handleSave() {
    if (!userId || !currentEntryId || !editorRef.current) return;

    const htmlContent = editorRef.current.innerHTML;
    setSaving(true);
    try {
      const { error } = await supabase
        .from("mood_entries")
        .update({
          title: title || null,
          content: htmlContent || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", currentEntryId)
        .eq("user_id", userId);

      if (error) throw error;
      alert("Catatan tersimpan.");
    } catch (err: any) {
      alert(`Gagal menyimpan: ${err.message || "unknown error"}`);
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    router.push("/mood");
  }

  if (loading) {
    return (
      <section className="mt-10 md:mt-14">
        <p className="text-sm text-thera-muted">Memuat jurnal...</p>
      </section>
    );
  }

  return (
    <section className="mt-10 md:mt-14">
      {/* Judul input (pill besar peach) */}
      <div className="rounded-[20px] bg-[#FFEFE4] px-6 py-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Judul"
          className="w-full border-none bg-transparent text-[18px] outline-none placeholder:text-thera-muted"
        />
      </div>

      {/* Toolbar kecil */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-foreground">
        <button
          type="button"
          onClick={() => exec("bold")}
          className="rounded-full bg-white px-3 py-1 shadow-sm"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => exec("italic")}
          className="rounded-full bg-white px-3 py-1 shadow-sm"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => exec("underline")}
          className="rounded-full bg-white px-3 py-1 shadow-sm"
        >
          U
        </button>
        <button
          type="button"
          onClick={() => {
            const url = prompt("Masukkan URL:");
            if (url) exec("createLink", url);
          }}
          className="rounded-full bg-white px-3 py-1 shadow-sm"
        >
          Link
        </button>
        <button
          type="button"
          onClick={() => {
            const emoji = prompt("Masukkan emoji:");
            if (emoji && editorRef.current) {
              editorRef.current.focus();
              exec("insertText", emoji);
            }
          }}
          className="rounded-full bg-white px-3 py-1 shadow-sm"
        >
          😊
        </button>
        <button
          type="button"
          onClick={() => {
            // upload foto (stub, nanti bisa dihubungkan ke Supabase Storage)
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.onchange = () => {
              alert(
                "Untuk sekarang, foto sudah dipilih. Langkah berikutnya bisa kamu sambungkan ke Supabase Storage."
              );
            };
            input.click();
          }}
          className="rounded-full bg-white px-3 py-1 shadow-sm"
        >
          📷
        </button>

        {/* Pilih warna teks */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-thera-muted">Warna</span>
          <input
            type="color"
            value={textColor}
            onChange={(e) => {
              setTextColor(e.target.value);
              exec("foreColor", e.target.value);
            }}
          />
        </div>
      </div>

      {/* Area catatan besar (pink) */}
      <div className="mt-4 rounded-[24px] bg-[#FADCE8] p-6">
        <div
          ref={editorRef}
          contentEditable={true}
          className="min-h-[220px] outline-none text-sm"
        />
      </div>

      {/* Tombol Simpan & Batal di kanan bawah konten */}
      <div className="mt-6 flex justify-end gap-4">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-[9999px] bg-[#A7AAE1] px-6 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-[#9a9fdc] disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="rounded-[9999px] bg-[#696FC7] px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#5a61c0]"
        >
          Batal
        </button>
      </div>

      {/* Wave bawah kiri */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[60vw] min-w-[320px]">
        <svg
          viewBox="0 0 800 200"
          className="h-auto w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,160 C200,210 400,110 800,180 L800,260 L0,260 Z"
            fill="#F5D3C4"
          />
        </svg>
      </div>
    </section>
  );
}
