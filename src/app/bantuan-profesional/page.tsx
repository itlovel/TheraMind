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
  title: "Bantuan Profesional | RuangPulih",
};

export default function BantuanProfesionalPage() {
  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 right-0 -z-0 w-[420px] max-w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/game-wave(2).png"
          alt=""
          className="block h-auto w-[220px] md:w-[340px] lg:w-[430px] xl:w-[520px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-20 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          <section className="mt-10 md:mt-12 lg:mt-14">
            <h1 className="text-center text-[32px] font-semibold text-ruangpulih-text md:text-[40px] lg:text-[48px]">
              Cari Rumah Sakit Rujukan
            </h1>
            <p className="mt-3 text-center text-[16px] text-[#6A6A6A] md:text-[18px] lg:text-[22px]">
              Dapatkan bantuan profesional dari psikolog atau psikiater
            </p>

            <div className="mx-auto mt-10 max-w-6xl space-y-6">
              {HOSPITALS.map((rs) => (
                <article
                  key={rs.name}
                  className="flex flex-col gap-4 rounded-[24px] border border-[#C7C7C7] bg-white px-6 py-5 shadow-[0_4px_12px_rgba(0,0,0,0.06)] md:flex-row md:items-center md:justify-between md:gap-8 md:px-10 md:py-6"
                >
                  <div className="max-w-[70ch]">
                    <h2 className="text-[20px] font-medium text-ruangpulih-text md:text-[24px] lg:text-[28px]">
                      {rs.name}
                    </h2>
                    <p className="mt-1 text-[15px] text-[#6A6A6A] md:text-[17px] lg:text-[20px]">
                      {rs.address}
                    </p>
                  </div>

                  <a
                    href={rs.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex w-full items-center justify-center rounded-[9999px] bg-ruangpulih-button px-6 py-2 text-[16px] font-normal text-ruangpulih-text shadow-[0_3px_8px_rgba(0,0,0,0.18)] hover:brightness-105 md:mt-0 md:w-auto md:text-[18px] lg:text-[20px]"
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