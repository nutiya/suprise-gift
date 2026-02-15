function EasterEgg({ onClose }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#140613]/80 px-5" onClick={onClose}>
      <div className="max-w-md rounded-3xl border border-pink-100/30 bg-gradient-to-br from-pink-100/20 to-fuchsia-200/15 p-7 text-center backdrop-blur-lg shadow-flower" onClick={(event) => event.stopPropagation()}>
        <h4 className="font-display text-3xl text-petal">A Note For You 💌</h4>
        <p className="mt-4 text-pink-50/90">
          If kisses were stars, I would give you the whole sky. You are my favorite part of every day.
        </p>
        <button onClick={onClose} className="romantic-button mt-6" type="button">
          Close
        </button>
      </div>
    </div>
  );
}

export default EasterEgg;
