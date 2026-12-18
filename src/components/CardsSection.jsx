import RevealText from "./RevealText";

const CARDS = [
  {
    id: "hearth",
    isDockCard: true,
    bg: "bg-[#DC2626]",
    text: "text-[#F5E6D3]",
    muted: "text-[#F5E6D3]/80",
    border: "border-[#F5E6D3]/45 hover:bg-[#640D14]",
    tag: "01 — CHARCOAL HEARTH",
    sub: "TOOL CALL · TRANSFORM",
    title: "grill(pepper)",
    img: "/images/veg-sliced.png",
    imgAlt: "Sliced Red Bell Pepper",
    steps: [
      "Kitchen receives live wood-fire order.",
      "Checks fresh harvest peppers and heirloom spices.",
      "Calls grill() — oak embers blister at 450°C.",
    ],
  },
  {
    id: "tandoor",
    isDockCard: false,
    bg: "bg-[#F7D969]",
    text: "text-[#640D14]",
    muted: "text-[#640D14]/80",
    border: "border-[#640D14]/40 hover:bg-[#640D14] hover:text-[#F5E6D3]",
    tag: "02 — THE TANDOOR",
    sub: "TOOL CALL · TEMPER",
    title: "toast(masala)",
    img: "/images/onion.png",
    imgAlt: "Sliced Red Onion",
    steps: [
      "Whole spices and shallots are prepped.",
      "Tempers in smoked ghee over glowing clay.",
      "Aromatic oil infused, spice stock updated.",
    ],
  },
  {
    id: "finish",
    isDockCard: false,
    bg: "bg-[#4C9A2A]",
    text: "text-[#14280B]",
    muted: "text-[#14280B]/85",
    border: "border-[#14280B]/40 hover:bg-[#14280B] hover:text-white",
    tag: "03 — ARTISANAL FINISH",
    sub: "TOOL CALL · ASSEMBLE",
    title: "plate(pepper, ghee...)",
    img: "/images/mushroom.png",
    imgAlt: "Fresh Cremini Mushroom",
    steps: [
      "All roasted elements reach serving heat.",
      "Finished with saffron reduction & herb oil.",
      "Dish plated on warm stone. Verification: READY.",
    ],
  },
];

export default function CardsSection({ isPepperDocked = false }) {
  return (
    <section
      id="craft"
      className="bg-[#F5D5B8] text-[#640D14] py-28 px-6 md:px-14 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.25em] text-[#640D14]/60 mb-8">
        <span>03 / LIVE KITCHEN TOOLS</span>
        <span className="hidden sm:inline">— EVERY CALL, IN REAL TIME</span>
      </div>

      {/* Editorial Left-Aligned Header — 3 airy lines matching reference video */}
      <div className="max-w-7xl mx-auto mb-16">
        <RevealText y={20} blur={8}>
          <span className="inline-block px-3 py-1 bg-[#DC2626] text-[#F5E6D3] font-mono-label text-[10px] uppercase tracking-[0.2em] rounded-xs mb-6">
            ● 6 CALLABLE STATIONS
          </span>
        </RevealText>

        <h2 className="uppercase tracking-tight flex flex-col gap-2 md:gap-3">
          <RevealText delay={0.06} blur={12} y={34}>
            <span className="block font-display text-6xl sm:text-8xl md:text-[8vw] leading-[0.96] text-[#640D14]">
              TOOL BY
            </span>
          </RevealText>
          <RevealText delay={0.16} blur={12} y={34}>
            <span className="block font-editorial italic font-light text-6xl sm:text-8xl md:text-[7.5vw] leading-[0.98] text-[#DC2626]">
              TOOL, <span className="text-[#640D14]">IT</span>
            </span>
          </RevealText>
          <RevealText delay={0.26} blur={12} y={34}>
            <span className="block font-editorial italic font-light text-6xl sm:text-8xl md:text-[7.5vw] leading-[0.98] text-[#640D14]">
              COOKS.
            </span>
          </RevealText>
        </h2>

        <RevealText delay={0.34} blur={10} y={24}>
          <p className="max-w-md font-editorial text-base md:text-lg text-[#640D14]/80 mt-8 leading-relaxed">
            The kitchen never improvises blindly. Every dish passes through
            deterministic stations — chop, grill, temper, smoke, plate — one
            stage at a time.
          </p>
        </RevealText>
      </div>

      {/* 3 Colored Editorial Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {CARDS.map((card, idx) => (
          <RevealText key={card.id} delay={idx * 0.1} blur={10} y={36}>
            <div
              className={`${card.bg} ${card.text} p-8 rounded-xs flex flex-col justify-between min-h-[480px] h-full shadow-xl relative overflow-hidden`}
            >
              {/* Top Tag + Cutout / Dock Slot */}
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] opacity-75">
                  {card.tag}
                </span>

                {card.isDockCard ? (
                  <div
                    id="pepper-dock-slot"
                    className="w-28 h-28 md:w-32 md:h-32 -mt-2 -mr-2 shrink-0 flex items-center justify-center pointer-events-none select-none"
                  >
                    <img
                      src={card.img}
                      alt={card.imgAlt}
                      className={`w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(40,6,8,0.45)] ${
                        isPepperDocked ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>
                ) : (
                  <img
                    src={card.img}
                    alt={card.imgAlt}
                    className="w-28 h-28 md:w-32 md:h-32 object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.3)] -mt-2 -mr-2 shrink-0 pointer-events-none select-none"
                  />
                )}
              </div>

              {/* Body */}
              <div className="mt-6">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] opacity-75 block">
                  {card.sub}
                </span>
                <h3 className="font-editorial italic text-3xl md:text-4xl mt-2 leading-tight">
                  {card.title}
                </h3>

                <ol
                  className={`mt-6 space-y-3 font-editorial text-sm leading-relaxed ${card.muted}`}
                >
                  {card.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono-label text-[10px] mt-1 opacity-70">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Outlined Pill CTA */}
              <div className="mt-10">
                <a
                  href="#process"
                  className={`inline-block px-5 py-2 border ${card.border} font-mono-label text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors rounded-xs`}
                >
                  SEE LIVE →
                </a>
              </div>
            </div>
          </RevealText>
        ))}
      </div>
    </section>
  );
}