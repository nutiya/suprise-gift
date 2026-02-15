/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#ffb3c6",
        rose: "#ff4d88",
        berry: "#c2185b",
        plum: "#7b2cbf",
        mist: "#fff8fc",
        petal: "#ffe1ea",
        cream: "#fff6fb",
        wine: "#4a0f35"
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Poppins'", "sans-serif"]
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseSlow: "pulseSlow 2.2s ease-in-out infinite",
        fadeInUp: "fadeInUp 0.9s ease forwards",
        shimmer: "shimmer 2.8s linear infinite",
        heartBeat: "heartBeat 1.3s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
        bloom: "bloom 3.4s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseSlow: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.95" },
          "50%": { transform: "scale(1.06)", opacity: "1" }
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" }
        },
        heartBeat: {
          "0%, 100%": { transform: "scale(1)" },
          "20%": { transform: "scale(1.1)" },
          "40%": { transform: "scale(0.96)" },
          "60%": { transform: "scale(1.07)" }
        },
        drift: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(3deg)" }
        },
        bloom: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.75" },
          "50%": { transform: "scale(1.08)", opacity: "1" }
        }
      },
      boxShadow: {
        romantic: "0 12px 45px rgba(255, 77, 136, 0.28)",
        flower: "0 20px 60px rgba(108, 13, 62, 0.35)"
      }
    }
  },
  plugins: []
};
