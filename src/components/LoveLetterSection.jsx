import { useEffect, useState } from "react";

function LoveLetterSection({ id, content }) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTyped(content.message.slice(0, index));
      if (index >= content.message.length) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [content.message]);

  return (
    <section id={id} className="reveal romantic-card relative overflow-hidden">
      <div className="pointer-events-none absolute -right-10 -top-16 text-8xl text-pink-100/15">✿</div>
      <h2 className="font-display text-3xl text-petal sm:text-4xl">{content.heading}</h2>
      <p className="mt-6 min-h-[160px] whitespace-pre-line text-pink-50/90 sm:text-lg">{typed}</p>
    </section>
  );
}

export default LoveLetterSection;
