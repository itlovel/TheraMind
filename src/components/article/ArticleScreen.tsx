"use client";

import Image from "next/image";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  imageSrc: string;
};

const ARTICLES: Article[] = [
  {
    id: "1",
    title: "Kapan Anda Harus ke Psikolog?",
    excerpt:
      "Setiap orang berisiko menghadapi masalah kesehatan mental. Lantas kapan harus ke psikolog? Simak tanda-tandanya dalam...",
    imageSrc: "/images/articles/artikel-1.png",
  },
  {
    id: "2",
    title: "5 Bahaya Memendam Emosi, Bisa Bikin Depresi",
    excerpt:
      "Banyak orang memilih memendam emosi demi menghindari konflik, padahal hal ini bisa menimbulkan dampak negatif bagi kese...",
    imageSrc: "/images/articles/artikel-2.png",
  },
  {
    id: "3",
    title: "6 Cara Mengatasi Stress yang Mudah dan Efektif",
    excerpt:
      "Stres bisa dikelola dengan langkah sederhana, mulai dari mengatur napas hingga menata ulang pola aktivitas harian...",
    imageSrc: "/images/articles/artikel-3.png",
  },
  {
    id: "4",
    title: "Self-Compassion, Ketahui Manfaat dan Cara Melakukannya",
    excerpt:
      "Self-compassion dapat diartikan empati, belas kasih, dan penerimaan terhadap diri sendiri. Sikap ini memiliki beragam manf...",
    imageSrc: "/images/articles/artikel-4.png",
  },
  {
    id: "5",
    title: "Manfaat Konsultasi Psikologi untuk Kesehatan Mental",
    excerpt:
      "Konsultasi psikologis merupakan salah satu cara untuk mengatasi masalah atau gangguan mental. Namun, tak sedikit orang...",
    imageSrc: "/images/articles/artikel-5.png",
  },
  {
    id: "6",
    title: "Jangan Anggap Sepele, Ini Bahaya Memendam Emosi",
    excerpt:
      "Banyak orang tidak menyadari bahaya memendam emosi dan memilih untuk menutupinya. Padahal, emosi yang dipendam dapat...",
    imageSrc: "/images/articles/artikel-6.png",
  },
];

export function ArticleScreen() {
  return (
    <section className="mt-10 md:mt-14 mx-auto max-w-10xl">
      {/* Judul halaman – Poppins semibold 48px (responsif) */}
      <h1 className="mb-10 text-center text-[32px] font-semibold text-[#000000] md:text-[40px] lg:text-[48px]">
        Artikel Edukasi
      </h1>

      {/* Grid card */}
      <div className="grid gap-y-17 gap-x-15 md:grid-cols-3">
        {ARTICLES.map((article) => (
          <article
            key={article.id}
            className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DBDBDB] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.07)]"
          >
            {/* Gambar */}
            <div className="relative h-[190px] w-full overflow-hidden">
              <Image
                src={article.imageSrc}
                alt={article.title}
                width={400}
                height={260}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Isi card dengan padding kiri–kanan lebih besar */}
            <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
              {/* Judul artikel – Poppins medium 22px */}
              <h2 className="text-[18px] font-medium leading-snug text-[#222222] md:text-[20px] lg:text-[22px]">
                {article.title}
              </h2>

              {/* Overview isi – Poppins regular 14px, #8B8B8B */}
              <p className="mt-3 text-[14px] font-normal leading-relaxed text-[#8B8B8B]">
                {article.excerpt}
              </p>

              {/* CTA di bagian bawah kiri card, dengan jarak ke bottom */}
              <div className="mt-auto pt-4 pb-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-[16px] font-medium text-[#696FC7]"
                >
                  <span>Baca Selengkapnya</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#696FC7]">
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