/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        motoPurple: "#6d28d9",
        motoIndigo: "#2563eb",
        motoGold: "#facc15"
      }
    }
  },
  plugins: []
};
