import { useEffect, useMemo, useRef, useState } from "react";
import AnimatedCursor from "./components/AnimatedCursor";
import CountdownSection from "./components/CountdownSection";
import EasterEgg from "./components/EasterEgg";
import FinalSurpriseSection from "./components/FinalSurpriseSection";
import FloatingHearts from "./components/FloatingHearts";
import HeroSection from "./components/HeroSection";
import LoadingScreen from "./components/LoadingScreen";
import LoveLetterSection from "./components/LoveLetterSection";
import MemoriesGallery from "./components/MemoriesGallery";
import Navbar from "./components/Navbar";
import ReasonsSection from "./components/ReasonsSection";
import { appContent } from "./config";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [musicReady, setMusicReady] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    // Starts music after first user interaction to respect browser autoplay policies.
    const startMusic = async () => {
      if (!audioRef.current) return;
      try {
        audioRef.current.volume = 0.35;
        await audioRef.current.play();
        setMusicReady(true);
      } catch {
        setMusicReady(false);
      }
    };

    window.addEventListener("pointerdown", startMusic, { once: true });
    return () => window.removeEventListener("pointerdown", startMusic);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [isLoading]);

  const navigation = useMemo(
    () => [
      { label: "Home", href: "#hero" },
      { label: "Letter", href: "#letter" },
      { label: "Memories", href: "#memories" },
      { label: "Countdown", href: "#countdown" },
      { label: "Reasons", href: "#reasons" },
      { label: "Surprise", href: "#final" }
    ],
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_10%_5%,_rgba(255,195,218,0.45),_transparent_28%),radial-gradient(circle_at_88%_20%,_rgba(255,120,172,0.35),_transparent_35%),linear-gradient(160deg,#ffe8f2_0%,#e7b1cd_24%,#3b0f2e_58%,#190819_100%)] text-mist font-body">
      <audio ref={audioRef} src={appContent.backgroundMusicUrl} loop preload="auto" />
      <FloatingHearts />
      <AnimatedCursor />

      {isLoading ? (
        <LoadingScreen message={appContent.loadingMessage} />
      ) : (
        <>
          <Navbar items={navigation} musicReady={musicReady} />
          <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-4 pb-24 pt-28 sm:px-8">
            <HeroSection
              id="hero"
              content={appContent.hero}
              onHeartClick={() => setShowEasterEgg(true)}
            />
            <LoveLetterSection id="letter" content={appContent.letter} />
            <MemoriesGallery id="memories" content={appContent.memories} />
            <CountdownSection id="countdown" content={appContent.countdown} />
            <ReasonsSection id="reasons" content={appContent.reasons} />
            <FinalSurpriseSection
              id="final"
              content={appContent.finalSurprise}
              onOpenHeart={() => setShowFinalMessage(true)}
              onCloseHeart={() => setShowFinalMessage(false)}
              showFinalMessage={showFinalMessage}
              audioRef={audioRef}
            />
          </main>
          {showEasterEgg && <EasterEgg onClose={() => setShowEasterEgg(false)} />}
        </>
      )}
    </div>
  );
}

export default App;
