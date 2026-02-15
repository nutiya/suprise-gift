import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import confetti from "canvas-confetti";

function FinalSurpriseSection({ id, content, onOpenHeart, onCloseHeart, showFinalMessage, audioRef }) {
  const launchConfetti = () => {
    confetti({
      particleCount: 170,
      spread: 90,
      origin: { y: 0.62 },
      colors: ["#ff4d88", "#ffb3c6", "#7b2cbf", "#fff8fc"]
    });
    onOpenHeart();

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (!showFinalMessage) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onCloseHeart();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [showFinalMessage, onCloseHeart]);

  return (
    <section id={id} className="reveal text-center">
      <button className="romantic-button" onClick={launchConfetti} type="button">
        {content.buttonText}
      </button>

      {showFinalMessage && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#140613]/80 px-5" onClick={onCloseHeart}>
          <div
            className="relative max-w-md rounded-3xl border border-pink-100/30 bg-gradient-to-br from-pink-100/20 to-fuchsia-200/15 p-7 text-center backdrop-blur-lg shadow-flower"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onCloseHeart}
              aria-label="Close surprise"
              className="absolute right-3 top-3 rounded-full border border-pink-100/30 bg-pink-100/10 p-2 text-pink-50 transition hover:bg-pink-100/20"
            >
              <FaTimes />
            </button>
            <h3 className="font-display text-3xl text-petal">{content.messageTitle}</h3>
            <p className="mt-4 text-pink-50/90">{content.messageBody}</p>
            <button type="button" onClick={onCloseHeart} className="romantic-button mt-6">
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default FinalSurpriseSection;
