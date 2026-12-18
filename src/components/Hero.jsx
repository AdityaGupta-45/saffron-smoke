import { motion } from "framer-motion";
import RevealText from "./RevealText";

const MARQUEE_ITEMS = [
  "INVENTORY CHECKED",
  "RECIPE PLANNED",
  "GRILL",
  "TOAST",
  "CHOP",
  "COMBINE",
  "SERVE",
];

export default function Hero({ onBookClick }) {
  return (
    <section className="relative bg-[#F5D5B8] text-[#640D14] overflow-hidden">
      <div className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 px-6 md:px-12">
        {/* 4 Real Floating Cutout Ingredients */}
        <motion.img
          src="/images/herb.png"
          alt="Fresh Coriander and Basil"
          animate={{ y: [0, -14, 0], rotate: [-6, 8, -6] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[22%] left-[6%] w-16 md:w-24 object-contain drop-shadow-[0_18px_24px_rgba(100,13,20,0.28)] pointer-events-none select-none hidden sm:block"
        />
        <motion.img
          src="/images/garlic.png"
          alt="Fresh Garlic Bulb"
          animate={{ y: [0, 16, 0], rotate: [4, -12, 4] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[36%] right-[7%] w-16 md:w-24 object-contain drop-shadow-[0_18px_24px_rgba(100,13,20,0.28)] pointer-events-none select-none hidden sm:block"
        />
        <motion.img
          src="/images/chili.png"
          alt="Fresh Red Chili"
          animate={{ y: [0, 12, 0], rotate: [-12, 4, -12] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] left-[10%] w-16 md:w-24 object-contain drop-shadow-[0_18px_24px_rgba(100,13,20,0.28)] pointer-events-none select-none hidden lg:block"
        />
        <motion.img
          src="/images/onion.png"
          alt="Sliced Red Onion"
          animate={{ y: [0, -16, 0], rotate: [8, -8, 8] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[16%] right-[9%] w-16 md:w-24 object-contain drop-shadow-[0_18px_24px_rgba(100,13,20,0.28)] pointer-events-none select-none hidden lg:block"
        />

        {/* Center Editorial Display Lockup */}
        <div className="max-w-7xl mx-auto w-full text-center z-10 flex-1 flex flex-col justify-center">
          <RevealText y={18} blur={8} delay={0.05}>
            <p className="font-mono-label text-[10px] md:text-xs uppercase tracking-[0.35em] text-[#640D14]/65 mb-5">
              — VOL. 01 · A LIVE WOOD-FIRE KITCHEN —
            </p>
          </RevealText>

          <h1 className="font-display text-[15vw] md:text-[11vw] leading-[0.96] uppercase select-none flex flex-col items-center gap-1 md:gap-2 tracking-tight">
            <RevealText delay={0.1} blur={12} y={32}>
              <span className="block">PLACE AN</span>
            </RevealText>
            <RevealText delay={0.2} blur={12} y={32}>
              <span className="block font-editorial italic font-light uppercase text-[#DC2626] leading-[0.95] tracking-tight py-1">
                ORDER.
              </span>
            </RevealText>
            <RevealText delay={0.3} blur={12} y={32}>
              <span className="block">WATCH IT COOK.</span>
            </RevealText>
          </h1>

          <RevealText delay={0.4} blur={10} y={24}>
            <p className="max-w-lg mx-auto font-editorial text-base md:text-xl text-[#640D14]/80 mt-7 leading-relaxed">
              A live-fire culinary theatre where heirloom spices, fresh produce,
              and smoldering oak wood craft every dish right before you.
            </p>
          </RevealText>

          <RevealText delay={0.48} blur={8} y={20}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="px-6 py-2.5 bg-[#640D14] text-[#F5E6D3] font-mono-label text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#DC2626] transition-colors rounded-xs cursor-pointer"
              >
                BOOK A TABLE
              </button>
              <a
                href="#process"
                className="px-6 py-2.5 border border-[#640D14]/35 hover:border-[#640D14] font-mono-label text-[11px] font-medium tracking-[0.16em] uppercase transition-all rounded-xs"
              >
                SEE HOW IT WORKS ↓
              </a>
            </div>
          </RevealText>
        </div>

        {/* Bottom Meta Row */}
        <div className="max-w-7xl mx-auto w-full pt-8 flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.22em] text-[#640D14]/60 z-10">
          <span>VOL. 01 — A CINEMATIC KITCHEN</span>
          <span>SCROLL TO SEE THE WORKFLOW ↓</span>
        </div>
      </div>

      {/* Crimson Editorial Marquee Divider Strip */}
      <div className="w-full bg-[#640D14] text-[#F5E6D3] py-4 overflow-hidden border-y border-black/15">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="font-display text-3xl md:text-5xl leading-none uppercase tracking-tight inline-flex items-center gap-8"
                >
                  {item}
                  <span className="text-[#DC2626] text-xl md:text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}