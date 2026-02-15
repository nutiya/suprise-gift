import { useState } from "react";
import { FaTimes } from "react-icons/fa";

function MemoriesGallery({ id, content }) {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id={id} className="reveal">
      <h2 className="section-title mb-7">{content.heading}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.images.map((image) => (
          <button
            key={image.src}
            className="group relative overflow-hidden rounded-2xl border border-pink-100/20 shadow-flower"
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a0415]/80 via-[#1a0415]/35 to-transparent p-4 text-left text-sm text-white/95">
              {image.caption}
            </span>
          </button>
        ))}
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#130513]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveImage(null)}
        >
          <div className="relative w-full max-w-3xl" onClick={(event) => event.stopPropagation()}>
            <button
              className="absolute right-3 top-3 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
              onClick={() => setActiveImage(null)}
              type="button"
              aria-label="Close image"
            >
              <FaTimes />
            </button>
            <img src={activeImage.src} alt={activeImage.alt} className="max-h-[80vh] w-full rounded-2xl object-contain" />
            <p className="mt-3 text-center text-sm text-pink-50/90">{activeImage.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default MemoriesGallery;
