import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#09090B", ivory: "#FAF9F6", gold: "#C5A059" },
    fontFamily: { serif: ["'Cormorant Garamond'", "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"] },
  } },
} satisfies Config;
