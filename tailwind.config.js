/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Merriweather_700Bold"],
        "heading-regular": ["Merriweather_400Regular"],
        sans: ["OpenSans_400Regular"],
        "sans-medium": ["OpenSans_500Medium"],
        "sans-semibold": ["OpenSans_600SemiBold"],
        "sans-bold": ["OpenSans_700Bold"],
      },
      colors: {
        blue: {
          100: "#F2F2FE",
          600: "#080DE0",
        },
        gray: {
          100: "#E7EAED",
          700: "#52577F",
        },
        green: {
          200: "#E9FAF3",
          700: "#2DCE89",
        },
      },
      boxShadow: {
        drop: "0 1px 3px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};
