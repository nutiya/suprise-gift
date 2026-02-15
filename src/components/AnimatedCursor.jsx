import { useEffect, useState } from "react";

function AnimatedCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div
        className="fancy-cursor pointer-events-none fixed z-[60] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush"
        style={{ left: position.x, top: position.y }}
      />
      <div
        className="fancy-cursor-ring pointer-events-none fixed z-[59] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blush/65 transition-transform duration-100"
        style={{ left: position.x, top: position.y }}
      />
    </>
  );
}

export default AnimatedCursor;
