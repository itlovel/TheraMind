import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ruangpulih: {
          bg: "#FFFBFF",          // background
          primary: "var(--color-ruangpulih-primary)",     // biru utama (navbar, button)
          primarySoft: "var(--color-ruangpulih-primary-soft)", // biru lembut
          almond: "var(--color-ruangpulih-almond)",       // tone almond
          mint: "var(--color-ruangpulih-mint)",        // mint accent
          text: "var(--color-ruangpulih-black)",        // teks utama
          desc: "var(--color-ruangpulih-grey)",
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
