"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { supabase } from "@/lib/supabaseClient";

type Entry = {
  id: string;
  title: string | null;
  content: string | null;
  note: string | null;
  entry_date: string;
};

const ICON_SIZE = 24;

const COLOR_OPTIONS = [
  "#000000",
  "#7AA2E3",
  "#9EC6F3",
  "#FFF1CB",
  "#C9E9D2",
  "#333333",
];

const EMOJI_OPTIONS = ["😊", "😔", "😡", "😰", "🤯", "😭", "😴", "😅"];

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function JournalDetailScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const entryIdParam = searchParams.get("entryId");

  const [userId, setUserId] = useState<string | null>(null);
  const [currentEntryId, setCurrentEntryId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [initialHtml, setInitialHtml] = useState(""); // <- isi jurnal yang di-load
  const [textColor, setTextColor] = useState("#000000");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const [isEditorEmpty, setIsEditorEmpty] = useState(true);

  const editorRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // ================== LOAD ENTRY DARI SUPABASE ==================
  useEffect(() => {
    (async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error(error);
      }

      if (!user) {
        router.push("/auth/signin");
        return;
      }

      setUserId(user.id);

      let entry: Entry | null = null;

      // 1) Kalau ada ?entryId= pakai itu
      if (entryIdParam) {
        const { data, error } = await supabase
          .from("mood_entries")
          .select("id, title, content, note, entry_date")
          .eq("id", entryIdParam)
          .eq("user_id", user.id)
          .maybeSingle();

        if (!error && data) {
          entry = data as Entry;
        }
      }

      // 2) Kalau tidak ada / tidak ketemu → pakai entri hari ini (kalau ada)
      if (!entry) {
        const { data: existing, error: exErr } = await supabase
          .from("mood_entries")
          .select("id, title, content, note, entry_date")
          .eq("user_id", user.id)
          .eq("entry_date", todayISO())
          .maybeSingle();

        if (!exErr && existing) {
          entry = existing as Entry;
        } else {
          // 3) Kalau belum ada sama sekali → buat entri kosong hari ini
          const { data: inserted, error: insErr } = await supabase
            .from("mood_entries")
            .insert({
              user_id: user.id,
              entry_date: todayISO(),
            })
            .select("id, title, content, note, entry_date")
            .single();

          if (!insErr && inserted) {
            entry = inserted as Entry;
          }
        }
      }

      if (entry) {
        setCurrentEntryId(entry.id);
        setTitle(entry.title || "");
        // simpan HTML awal, nanti baru dimasukkan ke editor setelah editor muncul
        const html = entry.content || entry.note || "";
        setInitialHtml(html);
      } else {
        setInitialHtml("");
      }

      setLoading(false);
    })();
  }, [entryIdParam, router]);

  // ================== INJEKSI ISI KE EDITOR ==================
  useEffect(() => {
    if (!loading && editorRef.current) {
      editorRef.current.innerHTML = initialHtml || "";
      const txt = editorRef.current.innerText.trim();
      setIsEditorEmpty(txt.length === 0);
    }
  }, [loading, initialHtml]);

  // ================== TOOLBAR ACTIONS ==================
  function exec(command: string, value?: string) {
    if (typeof document === "undefined") return;
    document.execCommand(command, false, value);
  }

  async function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    if (!userId || !currentEntryId || !editorRef.current) return;

    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSaving(true);

      const filePath = `${userId}/${currentEntryId}/${Date.now()}-${file.name}`;

      const { data, error } = await supabase.storage
        .from("journal-images")
        .upload(filePath, file);

      if (error) throw error;

      const { data: publicData } = supabase.storage
        .from("journal-images")
        .getPublicUrl(data.path);

      const url = publicData.publicUrl;

      editorRef.current.focus();
      document.execCommand("insertImage", false, url);
    } catch (err: any) {
      alert(`Gagal upload gambar: ${err.message || "unknown error"}`);
    } finally {
      setSaving(false);
      e.target.value = "";
    }
  }

  function applyColor(color: string) {
  setTextColor(color); // menyimpan warna terakhir

  if (!editorRef.current) return;
  // fokuskan editor supaya selection aktif
  editorRef.current.focus();

  if (typeof document !== "undefined") {
    // hanya teks yang diblok/di-select yang berubah warna
    document.execCommand("foreColor", false, color);
  }
  setShowColorPalette(false);
}

  // ================== SAVE / CANCEL ==================
  async function handleSave() {
    if (!userId || !currentEntryId || !editorRef.current) return;

    const htmlContent = editorRef.current.innerHTML;
    const plainText = editorRef.current.innerText || "";

    setSaving(true);
    try {
      const { error } = await supabase
        .from("mood_entries")
        .update({
          title: title || null,
          content: htmlContent || null,       // <-- isi jurnal utama (HTML)
          note: plainText.slice(0, 160) || null, // <-- ringkasan yg dipakai di card
        })
        .eq("id", currentEntryId)
        .eq("user_id", userId);

      if (error) throw error;

      // setelah simpan, semua tempat yang baca dari mood_entries akan melihat isi terbaru
      router.push("/mood");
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
        <p className="text-sm text-ruangpulih-muted">Memuat jurnal...</p>
      </section>
    );
  }

  // ================== UI ==================
  return (
    <section className="mt-10 md:mt-14">
      <div className="mx-auto max-w-10xl">
        {/* JUDUL */}
        <div className="rounded-[20px] border border-[#C7C7C7] bg-[#FEF9F2] px-6 py-5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul"
            className="w-full border-none bg-transparent text-[32px] font-normal text-ruangpulih-text outline-none placeholder:text-[32px] placeholder:text-ruangpulih-grey"
          />
        </div>

        {/* TOOLBAR */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ruangpulih-text">
          <button
            type="button"
            onClick={() => exec("bold")}
            className="flex h-8 w-8 items-center justify-center text-[20px] font-bold text-ruangpulih-grey"
          >
            B
          </button>
          <button
            type="button"
            onClick={() => exec("italic")}
            className="flex h-8 w-8 items-center justify-center text-[20px] italic text-ruangpulih-grey"
          >
            I
          </button>
          <button
            type="button"
            onClick={() => exec("underline")}
            className="flex h-8 w-8 items-center justify-center text-[20px] text-ruangpulih-grey"
          >
            <span className="underline">U</span>
          </button>
          <button
  type="button"
  onClick={() => {
    const urlInput = prompt("Masukkan URL (misal https://example.com):");
    if (!urlInput) return;

    // normalisasi: jika user lupa tulis http/https
    let url = urlInput.trim();
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    if (editorRef.current) {
      editorRef.current.focus();
    }

    if (typeof document !== "undefined") {
      document.execCommand("createLink", false, url);
    }
  }}
  className="flex h-8 w-8 items-center justify-center"
>
            <img
              src="/images/icons/editor-link.png"
              alt="Link"
              width={ICON_SIZE}
              height={ICON_SIZE}
            />
          </button>
          {/* Emoji */}
<div className="relative flex items-center">
  <button
    type="button"
    onClick={() => setShowEmojiPicker((v) => !v)}
    className="flex h-8 w-8 items-center justify-center"
  >
    <img
      src="/images/icons/editor-emoji.png"
      alt="Emoji"
      width={ICON_SIZE}
      height={ICON_SIZE}
    />
  </button>

  {showEmojiPicker && (
    <div className="absolute left-1/2 top-9 z-20 flex -translate-x-1/2 gap-1 rounded-2xl bg-white px-2 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.18)]">
      {EMOJI_OPTIONS.map((emo) => (
        <button
          key={emo}
          type="button"
          onClick={() => {
            if (!editorRef.current) return;
            editorRef.current.focus();

            if (typeof document !== "undefined") {
              document.execCommand("insertText", false, emo);
            }

            setShowEmojiPicker(false);
          }}
          className="h-7 w-7 rounded-full text-[18px] hover:bg-gray-100"
        >
          {emo}
        </button>
      ))}
    </div>
  )}
</div>
          <button
            type="button"
            onClick={() => exec("insertUnorderedList")}
            className="flex h-8 w-8 items-center justify-center"
          >
            <img
              src="/images/icons/editor-list.png"
              alt="List"
              width={ICON_SIZE}
              height={ICON_SIZE}
            />
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-8 w-8 items-center justify-center"
          >
            <img
              src="/images/icons/editor-image.png"
              alt="Tambah gambar"
              width={ICON_SIZE}
              height={ICON_SIZE}
            />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          {/* Color */}
<div className="relative flex items-center">
  <button
    type="button"
    onClick={() => setShowColorPalette((v) => !v)}
    className="flex h-8 w-8 items-center justify-center"
  >
    <img
      src="/images/icons/editor-color.png"
      alt="Ubah warna teks"
      width={ICON_SIZE}
      height={ICON_SIZE}
    />
  </button>

  {showColorPalette && (
    <div className="absolute left-1/2 top-9 z-20 flex -translate-x-1/2 gap-1 rounded-2xl bg-white px-2 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.18)]">
      {COLOR_OPTIONS.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => applyColor(c)}
          className="h-5 w-5 rounded-full border border-[#E0E0E0]"
          style={{ backgroundColor: c }}
        />
      ))}
    </div>
  )}
</div>
        </div>

        {/* EDITOR */}
        <div className="mt-6 rounded-[24px] bg-ruangpulih-mint p-6">
          <div className="relative">
            {isEditorEmpty && (
              <div className="pointer-events-none absolute inset-x-0 top-0 z-0 px-1 text-[24px] leading-relaxed text-ruangpulih-grey">
                Tulis isi jurnalmu di sini...
              </div>
            )}

            <div
            ref={editorRef}
            contentEditable
            className="min-h-[260px] text-[20px] text-black outline-none"
            style={{ color: "#000000" }}
            onInput={() => {
              if (editorRef.current) {
                const txt = editorRef.current.innerText.trim();
                setIsEditorEmpty(txt.length === 0);
              }
              }}
              />
          </div>
        </div>

        {/* TOMBOL SIMPAN / BATAL */}
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:justify-end sm:gap-6">
          <button
            type="button"
            onClick={handleCancel}
            className="w-full rounded-[9999px] border border-black bg-[#DCEDFF] px-6 py-1.5 text-[24px] font-normal text-black shadow-[0_2px_6px_rgba(0,0,0,0.12)] sm:w-auto sm:min-w-[140px]"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="w-full rounded-[9999px] border border-black bg-ruangpulih-button px-6 py-1.5 text-[24px] font-normal text-ruangpulih-text shadow-[0_2px_6px_rgba(0,0,0,0.12)] disabled:opacity-60 sm:w-auto sm:min-w-[140px]"
          >
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </section>
  );
}
