// src/app/bantuan-profesional/page.tsx
import { Navbar } from "@/components/layout/Navbar";

type Hospital = {
  name: string;
  address: string;
  mapsUrl: string;
};

const HOSPITALS: Hospital[] = [
  {
    name: "RSJ Radjiman Wediodiningrat Lawang",
    address: "Jl. A. Yani, Lawang, Malang",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=RSJ+Radjiman+Wediodiningrat+Lawang",
  },
  {
    name: "RS Universitas Muhammadiyah Malang",
    address: "Jl. Raya Tlogomas No.45",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=RS+Universitas+Muhammadiyah+Malang",
  },
  {
    name: "RSUD Dr. Saiful Anwar",
    address: "Jl. Jaksa Agung Suprapto No.2",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=RSUD+Dr+Saiful+Anwar+Malang",
  },
];

export const metadata = {
  title: "Bantuan Profesional | TheraMind",
};

export default function BantuanProfesionalPage() {
  return (
    <main className="relative min-h-screen bg-white">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none select-none absolute bottom-0 right-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/background/wave-bottom-right.png"
          alt=""
          className="w-[260px] md:w-[380px] lg:w-[460px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-16 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          <section className="mt-10 md:mt-12 lg:mt-14">
            <h1 className="text-center text-[32px] font-semibold text-[#000000] md:text-[40px] lg:text-[48px]">
              Cari Rumah Sakit Rujukan
            </h1>
            <p className="mt-3 text-center text-[16px] text-[#6A6A6A] md:text-[18px] lg:text-[22px]">
              Dapatkan bantuan profesional dari psikolog atau psikiater
            </p>

            {/* Container card dibuat lebih sempit dari navigasi */}
            <div className="mt-10 space-y-6 mx-auto max-w-6xl">
              {HOSPITALS.map((rs) => (
                <article
                  key={rs.name}
                  className="flex flex-col items-start justify-between rounded-[24px] border border-[#C7C7C7] bg-white px-6 py-5 shadow-[0_4px_12px_rgba(0,0,0,0.06)] md:flex-row md:items-center md:px-10 md:py-6"
                >
                  <div className="max-w-[70ch]">
                    <h2 className="text-[22px] font-medium text-[#000000] md:text-[26px] lg:text-[32px]">
                      {rs.name}
                    </h2>
                    <p className="mt-1 text-[16px] text-[#6A6A6A] md:text-[18px] lg:text-[24px]">
                      {rs.address}
                    </p>
                  </div>

                  <a
                    href={rs.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-10 items-center justify-center rounded-[9999px] bg-[#696FC7] px-6 text-[16px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.18)] md:mt-0 md:text-[18px] lg:text-[20px]"
                  >
                    Lihat Detail
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}