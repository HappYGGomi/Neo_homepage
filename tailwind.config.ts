import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#D4402D", // 로고 배경색과 정확히 일치
          dark: "#B83525",    // 약간 어두운 빨간색
          light: "#E85A4A",   // 밝은 빨간색
        },
      },
    },
  },
  plugins: [],
};
export default config;
