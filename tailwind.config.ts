import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#F2EDE7", // British Cozy Cream (Updated to match logo)
                foreground: "#3B352F", // text_primary
                card: {
                    DEFAULT: "#D3C3AB", // card_background
                    foreground: "#3B352F",
                },
                primary: {
                    DEFAULT: "#7D6E52", // action_primary
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#BA9370", // action_secondary
                    foreground: "#ffffff",
                },
                accent: {
                    DEFAULT: "#9E9F90", // accent_soft
                    cool: "#5F6B6F",   // accent_cool
                },
                text: {
                    DEFAULT: "#3B352F",
                    secondary: "#6A6259",
                },
                muted: {
                    DEFAULT: "#F3E6D8", // background_secondary
                    foreground: "#6A6259",
                },
                border: "#CFC7BB",
            },
            fontFamily: {
                serif: ["var(--font-serif)", "serif"], // Playfair Display
                sans: ["var(--font-sans)", "sans-serif"], // Noto Sans
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
        },
    },
    plugins: [],
};
export default config;
