function HeroSection({ id, content, onHeartClick }) {
  return (
    <section id={id} className="reveal visible relative text-center">
      <div className="romantic-card mx-auto max-w-4xl">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-pink-100/90">My Heart, My Home</p>
        <h1 className="font-display text-4xl leading-tight text-cream sm:text-6xl">{content.title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-pink-100/85 sm:text-lg">{content.subtitle}</p>
        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-pink-100/35 bg-pink-100/15 px-5 py-2 text-sm text-petal shadow-flower">
          <span>Our love started:</span>
          <strong>{content.loveStartDate}</strong>
        </div><br />
        <button onClick={onHeartClick} className="romantic-button mt-10 inline-flex items-center gap-2 animate-heartBeat" type="button">
          {content.buttonText}
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
