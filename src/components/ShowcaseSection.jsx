import RevealText from "./RevealText";

export default function ShowcaseSection({ onBookClick, onOpenKitchen }) {
  return (
    <section className="bg-[#F4EFE6] text-[#640D14] py-28 px-6 md:px-14">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.26em] text-[#640D14]/55 mb-14">
        <span>05 / VERIFICATION</span>
        <span className="hidden sm:inline">— DID THE HEARTH DELIVER?</span>
      </div>

      {/* Giant Editorial Display Title — Exact blur-to-sharp reveal */}
      <div className="max-w-7xl mx-auto text-center mb-16 select-none">
        <h2 className="flex flex-col items-center gap-2 md:gap-3">
          <RevealText blur={16} y={40} duration={0.85} amount={0.3}>
            <span className="block font-display text-7xl sm:text-9xl md:text-[10vw] leading-[0.96] uppercase tracking-tight text-[#640D14]">
              ORDER
            </span>
          </RevealText>
          <RevealText delay={0.15} blur={16} y={40} duration={0.85} amount={0.3}>
            <span className="block font-editorial italic font-light text-6xl sm:text-8xl md:text-[8.5vw] leading-[0.98] uppercase tracking-tight text-[#DC2626]">
              VERIFIED.
            </span>
          </RevealText>
        </h2>
      </div>

      <RevealText blur={10} y={36}>
        <div className="max-w-5xl mx-auto overflow-hidden rounded-xs shadow-2xl border border-[#640D14]/10 mb-16">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80"
            alt="Signature charred dish plated on artisan ceramic"
            className="w-full h-[360px] md:h-[480px] object-cover"
          />
        </div>
      </RevealText>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start pt-4">
        <RevealText className="md:col-span-6" blur={10} y={28}>
          <p className="font-editorial text-lg md:text-xl text-[#640D14]/80 leading-relaxed">
            Before any dish leaves the pass, our head chef checks sear, char,
            spice balance, and plating temperature against the live order — so
            what lands on your table matches the fire that made it.
          </p>
        </RevealText>

        <RevealText className="md:col-span-6 space-y-5" delay={0.12} blur={10} y={28}>
          <h3 className="font-editorial italic text-5xl md:text-6xl leading-[1.02] text-[#DC2626]">
            Ready to <br /> order?
          </h3>
          <p className="font-editorial text-sm md:text-base text-[#640D14]/75 leading-relaxed max-w-sm">
            Test our live hearth simulator or reserve a seat at the wood-fire
            counter to watch every stage unfold in real time.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenKitchen}
              className="px-7 py-3.5 bg-[#DC2626] text-[#F5E6D3] font-mono-label text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#640D14] transition-colors rounded-xs cursor-pointer inline-flex items-center gap-2"
            >
              <span>★</span> TRY LIVE KITCHEN
            </button>
            <button
              type="button"
              onClick={onBookClick}
              className="px-6 py-3.5 border border-[#640D14]/35 hover:border-[#640D14] font-mono-label text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors rounded-xs cursor-pointer"
            >
              BOOK A TABLE
            </button>
          </div>

          <div className="pt-4 border-t border-[#640D14]/15 flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.2em] text-[#640D14]/55">
            <span>saffronandsmoke.kitchen</span>
            <button
              type="button"
              onClick={onBookClick}
              className="hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              RESERVE →
            </button>
          </div>
        </RevealText>
      </div>
    </section>
  );
}