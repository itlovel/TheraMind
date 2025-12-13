"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Option = {
  id: string;
  label: string;
  isHealthy: boolean;
  modalTitle: string;
  modalBody: string;
};

type Scenario = {
  id: number;
  text: string;
  options: Option[];
};

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    text:
      "Kamu punya agenda presentasi hari ini. Namun, kamu menyadari bahwa belum sepenuhnya siap, dan merasa kewalahan.",
    options: [
      {
        id: "a",
        label: "Aku tidak bisa melakukannya",
        isHealthy: false,
        modalTitle: "Takut itu wajar, tapi bukan berarti kamu tidak mampu",
        modalBody:
          "Rasa takut sebelum presentasi itu sangat wajar. Tapi pikiran “aku tidak bisa” belum tentu benar. Kamu masih bisa mempersiapkan diri sebentar, atur napas, dan fokus pada hal-hal yang sudah kamu kuasai. Coba lihat ini sebagai kesempatan untuk belajar, bukan harus sempurna.",
      },
      {
        id: "b",
        label: "Aku akan berusaha sebaik mungkin",
        isHealthy: true,
        modalTitle: "Berusaha sebaik mungkin!",
        modalBody:
          "Presentasi adalah tempat kamu belajar dan berkembang, jadi tidak apa kalau belum sempurna. Yang penting kamu sudah berusaha menyiapkan diri sebisamu. Fokus pada langkah kecil: atur napas, lihat poin utama, dan mulai pelan-pelan. Semangat ya! 🎤",
      },
      {
        id: "c",
        label: "Aku akan diam saja",
        isHealthy: false,
        modalTitle: "Menarik diri justru bisa bikin makin cemas",
        modalBody:
          "Keinginan untuk diam saja sering muncul saat kita sangat cemas. Tapi menghindar bisa membuat rasa takut makin kuat di lain waktu. Kalau bisa, pilih langkah kecil: sampaikan bagian yang paling kamu kuasai dulu, atau minta waktu sebentar untuk menenangkan diri sebelum mulai.",
      },
    ],
  },
  {
    id: 2,
    text:
      "Kamu berjanji pada diri sendiri untuk belajar malam ini, tetapi kamu malah menunda dan sekarang merasa kecewa pada dirimu sendiri.",
    options: [
      {
        id: "a",
        label: "Kamu menilai dirimu tidak disiplin",
        isHealthy: false,
        modalTitle: "Jangan menilai dirimu dari satu momen saja",
        modalBody:
          "Merasa kecewa itu wajar, tapi melabeli dirimu sebagai “tidak disiplin” bisa membuatmu tambah berat melangkah. Satu kali menunda tidak menentukan seluruh dirimu. Yang lebih penting adalah apa yang ingin kamu lakukan setelah ini.",
      },
      {
        id: "b",
        label: "Kamu memilih mulai belajar",
        isHealthy: true,
        modalTitle: "Mulai belajar!",
        modalBody:
          "Walaupun tidak sesuai dengan waktu yang kamu rencanakan, kamu sudah berhasil memutuskan untuk mulai belajar sekarang. Itu kemajuan yang bagus. Fokus pada langkah kecil, misalnya belajar 15–25 menit dulu. Kamu keren! 📚",
      },
      {
        id: "c",
        label: "Kamu merasa tidak bisa berubah",
        isHealthy: false,
        modalTitle: "Perubahan itu mungkin, tapi butuh langkah kecil",
        modalBody:
          "Pikiran “aku tidak bisa berubah” bisa membuatmu putus asa, padahal faktanya, kamu masih punya kesempatan setiap hari untuk mencoba lagi. Coba lihat hari ini sebagai latihan, bukan kegagalan. Langkah kecil yang konsisten jauh lebih penting daripada sempurna.",
      },
    ],
  },
  {
    id: 3,
    text:
      "Kamu mengirim pesan penting ke seseorang tetapi dia belum membalas, dan kamu mulai memikirkan kemungkinan buruk.",
    options: [
      {
        id: "a",
        label: "Kamu yakin dia mengabaikanmu",
        isHealthy: false,
        modalTitle: "Otak sering mengisi kekosongan dengan asumsi negatif",
        modalBody:
          "Saat menunggu balasan, wajar kalau pikiran kita langsung lompat ke kemungkinan buruk. Tapi belum ada balasan bukan berarti kamu diabaikan. Bisa jadi orang itu sedang sibuk atau belum sempat membuka pesan.",
      },
      {
        id: "b",
        label: "Kamu berpikir dia mungkin sibuk",
        isHealthy: true,
        modalTitle: "Mungkin dia sibuk!",
        modalBody:
          "Perlu diingat bahwa orang lain punya kesibukan dan ritme masing-masing. Dengan memberi ruang kemungkinan positif seperti “mungkin dia sibuk”, kamu membantu dirimu sendiri untuk tidak tenggelam dalam overthinking. Tarik napas pelan dan alihkan fokus ke hal lain dulu, ya. 💬",
      },
      {
        id: "c",
        label: "Kamu merasa ada yang salah",
        isHealthy: false,
        modalTitle: "Perasaan tidak enak itu valid, tapi belum tentu fakta",
        modalBody:
          "Merasa ada yang salah itu manusiawi, tapi perasaan tidak selalu sama dengan kenyataan. Kamu boleh mencatat kekhawatiranmu, lalu ingatkan diri bahwa kamu baru bisa tahu yang sebenarnya setelah ada komunikasi lebih lanjut.",
      },
    ],
  },
];

export function ThinkingGameScreen() {
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const scenario = SCENARIOS[currentIndex];

  function handleChoose(option: Option) {
    setSelectedOption(option);
    setIsAnswered(true);
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
  }

  function handleNextScenario() {
    if (currentIndex < SCENARIOS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowModal(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setShowModal(false);
      router.push("/game/regulation");
    }
  }

  return (
    <>
      {/* BAGIAN UTAMA GAME */}
      <section className="mt-10 md:mt-12 lg:mt-14">
        {/* Bar atas: kembali & lainnya */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push("/game/regulation")}
            className="flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text md:text-[22px]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button">
              <Image
                src="/images/icons/arrow-left-black.png"
                alt="Kembali"
                width={14}
                height={14}
              />
            </span>
            <span>Kembali</span>
          </button>

          <button
            type="button"
            onClick={() => router.push("/game/breathing")}
            className="flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text md:text-[22px]"
          >
            <span>Lainnya</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button">
              <Image
                src="/images/icons/arrow-right-black.png"
                alt="Game lain"
                width={14}
                height={14}
              />
            </span>
          </button>
        </div>

        <div className="flex flex-col items-center text-center">
          <h1 className="text-[32px] font-semibold text-ruangpulih-text md:text-[40px] lg:text-[48px]">
            Game Uji Pikiran
          </h1>
          <p className="mt-3 text-[15px] text-ruangpulih-text-desc md:text-[17px] lg:text-[19px]">
            Situasi {currentIndex + 1} dari {SCENARIOS.length}
          </p>

          {/* Card situasi */}
          <div className="mt-10 w-full max-w-4xl rounded-[32px] bg-ruangpulih-mint px-6 py-8 shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:px-10 md:py-10">
            <p className="mx-auto max-w-3xl text-[18px] font-medium leading-relaxed text-ruangpulih-text md:text-[20px] lg:text-[22px]">
              {scenario.text}
            </p>

            {/* Pilihan jawaban */}
            <div className="mt-8 flex flex-col items-center gap-4">
              {scenario.options.map((opt) => {
                const answered = isAnswered;
                let bgClass =
                  "bg-white text-ruangpulih-text hover:bg-[#f7f7f7]";

                if (answered) {
                  if (opt.isHealthy) {
                    bgClass = "bg-[#88CE9C] text-ruangpulih-text";
                  } else {
                    bgClass = "bg-ruangpulih-almond text-ruangpulih-text";
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChoose(opt)}
                    className={`w-full max-w-[420px] rounded-full px-6 py-3 text-[15px] md:text-[17px] lg:text-[18px] font-medium shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-transform hover:scale-[1.01] ${bgClass}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* POPUP HASIL */}
      {showModal && selectedOption && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/20 px-4">
          <div className="relative w-full max-w-3xl rounded-[32px] bg-ruangpulih-mint px-8 py-10 text-center shadow-[0_12px_32px_rgba(0,0,0,0.18)] md:px-10 md:py-12">
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button text-white"
            >
              <Image
                src="/images/icons/close-x-white.png"
                alt="Tutup"
                width={14}
                height={14}
              />
            </button>

            <h2 className="text-[24px] font-semibold text-ruangpulih-text md:text-[30px] lg:text-[34px]">
              {selectedOption.modalTitle}
            </h2>

            <p className="mt-6 text-[15px] leading-relaxed text-ruangpulih-text md:text-[17px] lg:text-[18px]">
              {selectedOption.modalBody}
            </p>

            <button
              type="button"
              onClick={handleNextScenario}
              className="mt-8 inline-flex h-10 items-center justify-center rounded-full bg-ruangpulih-button px-8 text-[15px] font-medium text-white shadow-[0_4px_12px_rgba(0,0,0,0.18)] md:text-[17px]"
            >
              {currentIndex < SCENARIOS.length - 1
                ? "Lanjut ke situasi berikutnya"
                : "Selesai & kembali ke Regulation Game"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
