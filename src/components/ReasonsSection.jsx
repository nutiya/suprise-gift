import { useEffect, useRef } from "react";

function ReasonsSection({ id, content }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll(".reveal-item") || [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} ref={sectionRef} className="reveal">
      <h2 className="section-title mb-8">{content.heading}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {content.items.map((item, index) => {
          const Icon = item.icon;
          return (
            <article
              key={`${item.text}-${index}`}
              className="reveal reveal-item rounded-2xl border border-pink-100/20 bg-pink-100/10 p-5 backdrop-blur-md shadow-flower"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-1 text-xl text-blush" />
                <p className="text-pink-50/90">{item.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ReasonsSection;
