export default function Navbar({ onOpenKitchen }) {
  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-max max-w-[95vw]">
      <nav className="flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full bg-[#DC2626] text-[#F5E6D3] shadow-[0_10px_30px_rgba(100,13,20,0.35)] border border-white/15">
        <a
          href="#process"
          className="px-3.5 sm:px-4 py-1.5 rounded-full font-mono-label text-[10px] uppercase tracking-[0.18em] hover:bg-[#640D14] transition-colors"
        >
          HOW WE COOK
        </a>
        <a
          href="#craft"
          className="px-3.5 sm:px-4 py-1.5 rounded-full font-mono-label text-[10px] uppercase tracking-[0.18em] hover:bg-[#640D14] transition-colors"
        >
          THE FIRE
        </a>
        <button
          type="button"
          onClick={onOpenKitchen}
          className="px-4 sm:px-5 py-1.5 rounded-full bg-[#640D14] text-[#F5E6D3] font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] hover:bg-black transition-colors cursor-pointer"
        >
          LIVE KITCHEN →
        </button>
      </nav>
    </header>
  );
}