function LoadingScreen({ message }) {
  return (
    <div className="relative z-20 flex min-h-screen items-center justify-center px-6 text-center backdrop-grid">
      <div className="rounded-3xl border border-pink-100/25 bg-gradient-to-br from-pink-100/30 via-pink-200/10 to-fuchsia-300/20 px-8 py-10 shadow-flower backdrop-blur-lg animate-pulseSlow">
        <h1 className="font-display text-3xl text-wine sm:text-5xl">For My Love ❤️</h1>
        <p className="mt-4 text-base text-wine/80 sm:text-lg">{message}</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
