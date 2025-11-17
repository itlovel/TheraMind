import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        thera: {
          bg: "#FFFBFF",          // latar belakang lembut (boleh kamu sesuaikan)
          primary: "#696FC7",     // ungu utama (navbar, button)
          primarySoft: "#A7AAE1", // ungu lembut
          peach: "#F5D3C4",       // tone peach
          pink: "#F2AEBB",        // pink accent
          text: "#1F1F1F",        // teks utama
          subtle: "#6B6B7A",      // teks sekunder
        },
      },

      borderRadius: {
        pill: "9999px",
      },

      // Type scale sesuai gambar (base 16px, ratio major second)
      fontSize: {
        h1: ["2rem", { lineHeight: "1.2" }],       // 32px
        h2: ["1.625rem", { lineHeight: "1.2" }],   // 26px
        h3: ["1.25rem", { lineHeight: "1.2" }],    // 20px
        h4: ["1.125rem", { lineHeight: "1.2" }],   // 18px

        base: ["1rem", { lineHeight: "1.5" }],     // 16px
        sm: ["0.875rem", { lineHeight: "1.5" }],   // 14px
        xs: ["0.75rem", { lineHeight: "1.5" }],    // 12px
        xxs: ["0.625rem", { lineHeight: "1.5" }],  // 10px
      },
    },
  },
  plugins: [],
};

export default config;
