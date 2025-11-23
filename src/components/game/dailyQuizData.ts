// src/components/game/dailyQuizData.ts

export type QuizMood = "senang" | "sedih" | "marah" | "pusing";

export type QuizOption = {
  id: string;
  text: string;
  mood: QuizMood;
};

export type QuizQuestion = {
  id: number;
  step: number;
  question: string;
  imageSrc: string;
  options: QuizOption[];
};

export const DAILY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    step: 1,
    question:
      "Saat bangun tidur, bagaimana perasaan Anda terhadap hari ini?",
    imageSrc: "/images/game/daily-quiz-1.png",
    options: [
      {
        id: "1a",
        text: "Merasa berat dan sulit untuk bangkit dari tempat tidur.",
        mood: "sedih",
      },
      {
        id: "1b",
        text: "Merasa sedikit kesal karena ada hal yang harus segera diselesaikan.",
        mood: "marah",
      },
      {
        id: "1c",
        text: "Merasa sudah lelah, seolah belum tidur sama sekali.",
        mood: "pusing",
      },
      {
        id: "1d",
        text: "Merasa segar dan siap untuk memulai hari dengan hal baru.",
        mood: "senang",
      },
    ],
  },
  {
    id: 2,
    step: 2,
    question:
      "Bagaimana cara Anda menanggapi rencana yang tiba-tiba berubah?",
    imageSrc: "/images/game/daily-quiz-2.png",
    options: [
      {
        id: "2a",
        text: "Menganggapnya sebagai kemunduran besar yang harus diterima.",
        mood: "sedih",
      },
      {
        id: "2b",
        text: "Langsung merasa frustrasi dan menyalahkan perubahan tersebut.",
        mood: "marah",
      },
      {
        id: "2c",
        text: "Merasa kewalahan karena harus memikirkan ulang semuanya dari awal.",
        mood: "pusing",
      },
      {
        id: "2d",
        text: "Saya menyesuaikan diri dan melihatnya sebagai tantangan baru.",
        mood: "senang",
      },
    ],
  },
  {
    id: 3,
    step: 3,
    question:
      "Bagaimana interaksi Anda dengan orang di sekitar Anda hari ini?",
    imageSrc: "/images/game/daily-quiz-3.png",
    options: [
      {
        id: "3a",
        text: "Cenderung menarik diri, lebih suka sendiri.",
        mood: "sedih",
      },
      {
        id: "3b",
        text: "Cepat tersinggung atau mudah mengkritik perkataan mereka.",
        mood: "marah",
      },
      {
        id: "3c",
        text: "Menghindari interaksi karena takut menambah beban pikiran.",
        mood: "pusing",
      },
      {
        id: "3d",
        text: "Terbuka dan senang berbagi cerita atau ide dengan mereka.",
        mood: "senang",
      },
    ],
  },
  {
    id: 4,
    step: 4,
    question: "Bagaimana kondisi fokus Anda saat ini?",
    imageSrc: "/images/game/daily-quiz-4.png",
    options: [
      {
        id: "4a",
        text: "Sulit mengingat hal kecil, pikiran terasa lamban.",
        mood: "sedih",
      },
      {
        id: "4b",
        text: "Terganggu karena ada satu hal yang terus mengganjal dan membuat kesal.",
        mood: "marah",
      },
      {
        id: "4c",
        text: "Pikiran penuh dan bingung harus mulai dari mana saking banyaknya tugas.",
        mood: "pusing",
      },
      {
        id: "4d",
        text: "Jelas, saya bisa fokus pada satu hal dengan baik dan berurutan.",
        mood: "senang",
      },
    ],
  },
  {
    id: 5,
    step: 5,
    question:
      "Ketika menghadapi masalah kecil, apa reaksi spontan Anda?",
    imageSrc: "/images/game/daily-quiz-5.png",
    options: [
      {
        id: "5a",
        text: "Saya cenderung menunda atau memilih mengabaikannya.",
        mood: "sedih",
      },
      {
        id: "5b",
        text: "Saya merasa harus menyelesaikannya secepat mungkin.",
        mood: "marah",
      },
      {
        id: "5c",
        text: "Saya merasa panik dan tidak tahu harus mencari solusi ke mana.",
        mood: "pusing",
      },
      {
        id: "5d",
        text: "Saya menyusun rencana dan menyelesaikannya perlahan.",
        mood: "senang",
      },
    ],
  },
  {
    id: 6,
    step: 6,
    question:
      "Bagaimana pandangan Anda tentang masa depan saat ini?",
    imageSrc: "/images/game/daily-quiz-6.png",
    options: [
      {
        id: "6a",
        text: "Merasa pesimis dan kurang melihat harapan yang jelas.",
        mood: "sedih",
      },
      {
        id: "6b",
        text: "Saya yakin bisa melewatinya, tapi ada banyak hal yang menghalangi.",
        mood: "pusing",
      },
      {
        id: "6c",
        text: "Terlalu banyak hal yang harus saya pikirkan, jadi saya tidak memikirkannya.",
        mood: "pusing",
      },
      {
        id: "6d",
        text: "Optimis, saya punya tujuan yang baik dan saya tahu cara mencapainya.",
        mood: "senang",
      },
    ],
  },
  {
    id: 7,
    step: 7,
    question:
      "Saat melihat media sosial, apa yang paling sering Anda rasakan?",
    imageSrc: "/images/game/daily-quiz-7.png",
    options: [
      {
        id: "7a",
        text: "Membandingkan diri dengan pencapaian orang lain.",
        mood: "sedih",
      },
      {
        id: "7b",
        text: "Merasa jengkel dengan konten yang provokatif atau komentar tertentu.",
        mood: "marah",
      },
      {
        id: "7c",
        text: "Merasa terpaksa untuk terus scrolling meskipun sudah lelah.",
        mood: "pusing",
      },
      {
        id: "7d",
        text: "Santai, hanya melihat hal-hal yang menghibur dan menyenangkan.",
        mood: "senang",
      },
    ],
  },
  {
    id: 8,
    step: 8,
    question:
      "Apa yang kamu rasakan terhadap pencapaian kecil yang kamu lakukan hari ini?",
    imageSrc: "/images/game/daily-quiz-8.png",
    options: [
      {
        id: "8a",
        text: "Tidak berarti banyak, sesuatu yang semua orang bisa dapatkan.",
        mood: "sedih",
      },
      {
        id: "8b",
        text: "Merasa itu adalah kewajiban, tidak ada yang spesial.",
        mood: "marah",
      },
      {
        id: "8c",
        text: "Saya terlalu lelah untuk memikirkan atau merayakannya.",
        mood: "pusing",
      },
      {
        id: "8d",
        text: "Saya bangga dan menghargai usaha kecil yang sudah saya lakukan.",
        mood: "senang",
      },
    ],
  },
  {
    id: 9,
    step: 9,
    question:
      "Bagaimana kondisi fisik tubuh Anda saat ini?",
    imageSrc: "/images/game/daily-quiz-9.png",
    options: [
      {
        id: "9a",
        text: "Merasa lesu, lambat, atau sakit-sakitan. Tidak ada semangat apa pun.",
        mood: "sedih",
      },
      {
        id: "9b",
        text: "Merasa tegang, bahu atau rahang terasa kaku.",
        mood: "marah",
      },
      {
        id: "9c",
        text: "Merasa sakit kepala atau sulit untuk rileks secara fisik.",
        mood: "pusing",
      },
      {
        id: "9d",
        text: "Merasa nyaman dan bugar, tidak ada keluhan berarti.",
        mood: "senang",
      },
    ],
  },
  {
    id: 10,
    step: 10,
    question:
      "Bagaimana Anda menilai motivasi Anda untuk menyelesaikan tugas yang tersisa?",
    imageSrc: "/images/game/daily-quiz-10.png",
    options: [
      {
        id: "10a",
        text: "Merasa tugas-tugas itu sia-sia atau tidak layak dikerjakan.",
        mood: "sedih",
      },
      {
        id: "10b",
        text: "Merasa terdorong, tapi dengan didasari tekanan atau kritik diri.",
        mood: "marah",
      },
      {
        id: "10c",
        text: "Merasa sangat tertekan oleh tenggat waktu dan jumlahnya.",
        mood: "pusing",
      },
      {
        id: "10d",
        text: "Merasa termotivasi dan yakin bisa menyelesaikannya dengan baik.",
        mood: "senang",
      },
    ],
  },
];