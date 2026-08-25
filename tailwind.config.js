/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: {
          light: "#FFFFFF",
          dark: "#0F172A"
        },
        foreground: {
          light: "#111827",
          dark: "#F8FAFC"
        },
        card: {
          light: "#F9FAFB",
          dark: "#1E293B"
        },
        border: {
          light: "#E5E7EB",
          dark: "#334155"
        },
        muted: {
          light: "#6B7280",
          dark: "#94A3B8"
        },
        primary: {
          light: "#202173",
          dark: "#4A4DDF"
        },
        accent: {
          light: "#E6181C",
          dark: "#FF3B3E"
        },
        announcementBg: {
          light: "#E8E9F2",
          dark: "#1A1C3C"
        }
      }
    },
  },
  plugins: [],
}