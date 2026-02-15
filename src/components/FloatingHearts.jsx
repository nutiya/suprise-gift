import { useMemo } from "react";

function FloatingHearts() {
  const petals = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 10}s`,
        duration: `${10 + Math.random() * 10}s`,
        size: `${14 + Math.random() * 18}px`,
        opacity: 0.28 + Math.random() * 0.5,
        drift: `${Math.random() * 40 - 20}px`
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute -top-10 text-pink-100"
          style={{
            left: petal.left,
            animation: `petalFall ${petal.duration} linear infinite`,
            animationDelay: petal.delay,
            fontSize: petal.size,
            opacity: petal.opacity,
            "--drift": petal.drift
          }}
        >
          ✿
        </span>
      ))}
      <style>{`
        @keyframes petalFall {
          0% { transform: translateY(-10vh) translateX(0) rotate(0deg); }
          50% { transform: translateY(45vh) translateX(var(--drift)) rotate(110deg); }
          100% { transform: translateY(115vh) translateX(calc(var(--drift) * -0.6)) rotate(260deg); }
        }
      `}</style>
    </div>
  );
}

export default FloatingHearts;
