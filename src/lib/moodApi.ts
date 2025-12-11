// src/lib/moodApi.ts
import { supabase } from "@/lib/supabaseClient";

export type MoodType = "happy" | "calm" | "dizzy" | "angry" | "sad";

export type MoodEntry = {
  id: string;
  user_id: string;
  entry_date: string; // YYYY-MM-DD
  mood: MoodType | null;
  title: string | null;
  note: string | null;
  content: string | null;
};

export const MOOD_COLORS: Record<MoodType, string> = {
  happy: "#F2AEBB",
  calm: "#A7AAE1",
  dizzy: "#F5D3C4",
  angry: "#F2AEBB",
  sad: "#A7AAE1",
};

export function isMood(val: any): val is MoodType {
  return ["happy", "calm", "dizzy", "angry", "sad"].includes(val);
}

// ======== AMBIL DATA ========

export async function fetchTodayEntry(userId: string, dateYMD: string) {
  const { data, error } = await supabase
    .from("mood_entries")
    .select("*")
    .eq("user_id", userId)
    .eq("entry_date", dateYMD)
    .maybeSingle();

  if (error && error.code !== "PGRST116") {
    console.error("fetchTodayEntry error:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
    throw error;
  }

  return (data as MoodEntry | null) ?? null;
}

export async function fetchRecentEntries(userId: string, limit = 3) {
  const { data, error } = await supabase
    .from("mood_entries")
    .select("*")
    .eq("user_id", userId)
    .order("entry_date", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("fetchRecentEntries error:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
    throw error;
  }

  return (data as MoodEntry[]) ?? [];
}

export async function fetchMonthEntries(userId: string, monthStart: string, monthEnd: string) {
  const { data, error } = await supabase
    .from("mood_entries")
    .select("*")
    .eq("user_id", userId)
    .gte("entry_date", monthStart)
    .lte("entry_date", monthEnd)
    .order("entry_date", { ascending: true });

  if (error) {
    console.error("fetchMonthEntries error:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
    throw error;
  }

  return (data as MoodEntry[]) ?? [];
}

// ======== FUNGSI YANG KITA BAHAS: UPSERT HARI INI ========

export async function upsertTodayEntry(params: {
  userId: string;
  dateYMD: string;
  mood: MoodType;
  note: string;
}) {
  const { userId, dateYMD, mood, note } = params;

  try {
    // cek apakah sudah ada baris untuk hari ini
    const { data: existing, error: exErr } = await supabase
      .from("mood_entries")
      .select("id")
      .eq("user_id", userId)
      .eq("entry_date", dateYMD)
      .maybeSingle();

    if (exErr && exErr.code !== "PGRST116") {
      console.error("select mood_entries (today) error:", {
        message: exErr.message,
        details: exErr.details,
        hint: exErr.hint,
        code: exErr.code,
      });
      return { entryId: null as string | null, error: exErr };
    }

    // kalau sudah ada → update
    if (existing) {
      const { error: updErr } = await supabase
        .from("mood_entries")
        .update({
          mood,
          note,
          content: note, 
          updated_at: new Date().toISOString(),
        })
        .eq("id", existing.id);

      if (updErr) {
        console.error("update mood_entries error:", {
          message: updErr.message,
          details: updErr.details,
          hint: updErr.hint,
          code: updErr.code,
        });
        return { entryId: null as string | null, error: updErr };
      }

      return { entryId: existing.id as string, error: null };
    }

    // kalau belum ada → insert
    const { data: inserted, error: insErr } = await supabase
      .from("mood_entries")
      .insert({
        user_id: userId,
        entry_date: dateYMD,
        mood,
        note,
        content: note,
      })
      .select("id")
      .single();

    if (insErr) {
      console.error("insert mood_entries error:", {
        message: insErr.message,
        details: insErr.details,
        hint: insErr.hint,
        code: insErr.code,
      });
      return { entryId: null as string | null, error: insErr };
    }

    return { entryId: (inserted as { id: string }).id, error: null };
  } catch (err: any) {
    console.error("upsertTodayEntry unexpected error:", err);
    return { entryId: null as string | null, error: err };
  }
}