"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type Article = {
  id: string;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  hashtag: string | null;
  updated_at: string | null;
};

export function ArticleScreen() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setLoadError(null);

      const { data, error } = await supabase
        .from("articles")
        .select("id, title, excerpt, image_url, hashtag, updated_at")
        .order("updated_at", { ascending: false });

      if (error) {
        console.error(
          "Error fetching articles:",
          error.message,
          error
        );
        setLoadError(error.message || "Gagal memuat artikel");
        setArticles([]);
      } else {
        setArticles(data ?? []);
      }

      setLoading(false);
    };

    load();
  }, []);

  if (loading) {
    return (
      <section className="mt-10 md:mt-14 mx-auto max-w-10xl">
        <p className="text-center text-[16px] text-ruangpulih-grey">
          Memuat artikel...
        </p>
      </section>
    );
  }

  if (loadError) {
    return (
      <section className="mt-10 md:mt-14 mx-auto max-w-10xl">
        <p className="text-center text-[16px] text-red-600">
          {loadError}
        </p>
      </section>
    );
  }

  return (
    <section className="mt-10 md:mt-14 mx-auto max-w-10xl">
      <h1 className="mb-10 text-center text-[32px] font-semibold text-ruangpulih-text md:text-[40px] lg:text-[48px]">
        Artikel Edukasi
      </h1>

      <div className="grid gap-y-10 gap-x-8 md:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="flex h-full flex-col overflow-hidden rounded-[24px] border border-ruangpulih-stroke bg-ruangpulih-white shadow-[0_4px_16px_rgba(0,0,0,0.07)]"
          >
            <div className="relative h-[190px] w-full overflow-hidden">
              {article.image_url ? (
                <Image
                  src={article.image_url}
                  alt={article.title}
                  width={400}
                  height={260}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-ruangpulih-grey text-sm text-ruangpulih-text">
                  Tidak ada gambar
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
              <h2 className="text-[18px] font-medium leading-snug text-ruangpulih-text md:text-[20px] lg:text-[22px]">
                {article.title}
              </h2>

              <p className="mt-3 text-[14px] font-normal leading-relaxed text-ruangpulih-text-desc">
                {article.excerpt || ""}
              </p>

              <div className="mt-auto pt-4 pb-2">
                <button
                  type="button"
                  onClick={() => router.push(`/artikel/${article.id}`)}
                  className="inline-flex items-center gap-2 text-[16px] font-medium text-ruangpulih-primary"
                >
                  <span>Baca Selengkapnya</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ruangpulih-primary">
                    <Image
                      src="/images/icons/arrow-up.png"
                      alt="Baca selengkapnya"
                      width={10}
                      height={10}
                      className="h-[10px] w-[10px]"
                    />
                  </span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}