/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bone: "#FAF9F5",
        ink: "#1A1A1C",
        tortoise: {
          DEFAULT: "#B4772C",
          deep: "#8C5A1F",
        },
        stone: "#EDEAE2",
        line: "#DAD5C8",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      keyframes: {
        focusIn: {
          "0%": { filter: "blur(10px)", opacity: "0" },
          "100%": { filter: "blur(0px)", opacity: "1" },
        },
        riseIn: {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "focus-in": "focusIn 1.1s ease-out forwards",
        "rise-in": "riseIn 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};
