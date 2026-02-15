import { FaHeart, FaMusic } from "react-icons/fa";

function Navbar({ items, musicReady }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 border-b border-pink-100/20 bg-[#2a0e2b]/65 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
        <a href="#hero" className="font-display text-lg text-petal sm:text-2xl">
          For My Love <FaHeart className="ml-1 inline-block animate-bloom text-blush" />
        </a>
        <ul className="hidden items-center gap-5 text-sm text-pink-100/85 lg:flex">
          {items.map((item) => (
            <li key={item.href}>
              <a className="transition hover:text-petal" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 rounded-full border border-pink-100/25 bg-pink-100/10 px-3 py-1 text-xs text-pink-100/90 sm:text-sm">
          <FaMusic className={musicReady ? "text-petal" : "text-pink-100/40"} />
          <span>{musicReady ? "Music On" : "Tap Anywhere"}</span>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
