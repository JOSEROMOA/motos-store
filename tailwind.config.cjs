/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        motoPurple: "#6C63FF",
        motoIndigo: "#3F3D56",
        motoGray: "#F3F4F6",
      },
    },
  },
  plugins: [],
}


