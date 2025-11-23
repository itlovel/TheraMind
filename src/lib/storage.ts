// src/lib/storage.ts
import { supabase } from "./supabaseClient";

const BUCKET_NAME = "journal-images";

export async function uploadJournalImage(userId: string, file: File) {
  // nama file unik
  const ext = file.name.split(".").pop() || "jpg";
  const fileName = `${Date.now()}.${ext}`;
  const filePath = `${userId}/${fileName}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("uploadJournalImage error:", error);
    throw error;
  }

  // kalau bucket dibuat public → pakai publicUrl
  const { data: publicData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath);

  return {
    path: filePath,
    url: publicData.publicUrl,
  };
}