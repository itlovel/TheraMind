"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";

type ArticleRow = {
  id: string;
  title: string;
  excerpt: string | null;
  hashtag: string | null;
  image_url: string | null;
  updated_at: string | null;
  content: string | null;
};

type ArticleDetailScreenProps = {
  articleId: string;
};

export function ArticleDetailScreen({ articleId }: ArticleDetailScreenProps) {
  const router = useRouter();
  const [article, setArticle] = useState<ArticleRow | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data, error } = await supabase
        .from("articles")
        .select(
          "id, title, excerpt, hashtag, image_url, updated_at, content"
        )
        .eq("id", articleId)
        .single();

      if (cancelled) return;

      if (error) {
        console.error("Error fetching article detail:", error);
        setArticle(null);
      } else {
        setArticle(data as ArticleRow);
      }
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [articleId]);

  if (loading) {
    return (
      <section className="mt-10 md:mt-14">
        <p className="text-sm text-[#8B8B8B]">Memuat detail artikel...</p>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="mt-10 md:mt-14">
        <p className="text-sm text-red-600">Artikel tidak ditemukan.</p>
      </section>
    );
  }

  const updatedLabel = article.updated_at
    ? new Date(article.updated_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <section className="mt-8 md:mt-10">
      {/* Tombol kembali – sejajar dengan navbar (karena sudah di dalam max-w-10xl) */}
      <button
        type="button"
        onClick={() => router.back()}
        className="inline-flex items-center gap-3 text-[20px] font-medium text-[#000000] md:text-[24px]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#696FC7]">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-4 w-4"
            fill="none"
            stroke="white"
            strokeWidth={2}
          >
            <path
              d="M12.5 4.5 7 10l5.5 5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span>Kembali</span>
      </button>

      {/* Wrapper konten utama */}
      <div className="mt-8 flex flex-col items-center">
        {/* Judul */}
        <h1 className="max-w-3xl text-center text-[28px] font-medium text-[#000000] md:text-[40px] lg:text-[48px]">
          {article.title}
        </h1>

        {/* Gambar hero */}
        <div className="mt-8 w-full max-w-[720px]">
          <div className="relative h-[260px] w-full overflow-hidden rounded-[24px] md:h-[320px]">
            {article.image_url && (
              <Image
                src={article.image_url}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            )}
          </div>
        </div>

        {/* Konten di bawah gambar – dibuat lebih lebar dan ada gap dari gambar */}
        <div className="mt-10 w-full max-w-[900px]">
          {/* Baris hashtag + terakhir diupdate */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            {article.hashtag && (
              <span className="inline-flex rounded-[9999px] bg-[#F2AEBB]/50 px-4 py-1 text-[16px] font-medium text-[#000000] md:text-[20px]">
                {article.hashtag}
              </span>
            )}

            {updatedLabel && (
              <p className="text-[16px] font-medium text-[#6A6A6A] md:text-[20px]">
                Terakhir diperbarui: {updatedLabel}
              </p>
            )}
          </div>

          {/* Isi artikel */}
          <div className="space-y-4 text-[16px] font-normal leading-relaxed text-[#000000] md:text-[20px]">
            {(article.content ?? "").split("\n").map((paragraph, idx) =>
              paragraph.trim().length ? (
                <p key={idx}>{paragraph}</p>
              ) : (
                <p key={idx}>&nbsp;</p>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}