import RevealText from "./RevealText";

const STACKED_WORDS = ["GRILL", "TOAST", "CHOP", "COMBINE", "SERVE"];

const SPARKS = [
  { top: "14%", left: "26%", rotate: "-28deg" },
  { top: "24%", right: "24%", rotate: "35deg" },
  { top: "42%", left: "22%", rotate: "18deg" },
  { top: "50%", right: "28%", rotate: "-40deg" },
  { top: "64%", left: "30%", rotate: "24deg" },
];

export default function KineticSection() {
  return (
    <section className="bg-[#F96900] text-[#640D14] py-24 px-6 md:px-14 relative overflow-hidden">
      {/* Top Meta Row */}
      <div className="max-w-7xl mx-auto flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.26em] text-[#640D14]/65 mb-12">
        <span>04 / KITCHEN TOOLS IN ACTION</span>
        <span className="hidden sm:inline">— EVERY STAGE, OVER LIVE FIRE</span>
      </div>

      {/* Giant Stacked Vertical Typography — Clean breathing gap, zero overlap */}
      <div className="max-w-5xl mx-auto relative py-8 text-center select-none">
        {SPARKS.map((spark, i) => (
          <span
            key={i}
            style={{
              top: spark.top,
              left: spark.left,
              right: spark.right,
              transform: `rotate(${spark.rotate})`,
            }}
            className="absolute w-3 h-0.5 bg-[#DC2626]/70 hidden md:block pointer-events-none"
          />
        ))}

        <div className="flex flex-col items-center gap-2 sm:gap-3 md:gap-4">
          {STACKED_WORDS.map((word) => (
            <RevealText key={word} blur={14} y={38} amount={0.3}>
              <span className="block font-display text-[18vw] sm:text-[14vw] md:text-[11vw] leading-[0.96] uppercase tracking-tighter text-[#640D14]">
                {word}
              </span>
            </RevealText>
          ))}
        </div>
      </div>

      {/* Chef Action Photo + Editorial Quote Split */}
      <div className="max-w-6xl mx-auto mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
        <RevealText className="lg:col-span-6" blur={10} y={36}>
          <div className="overflow-hidden rounded-xs shadow-2xl border border-[#640D14]/15">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
              alt="Chef slicing fresh ingredients on a wooden cutting board"
              className="w-full h-[380px] md:h-[440px] object-cover contrast-105"
            />
          </div>
        </RevealText>

        <RevealText className="lg:col-span-6 space-y-6 lg:pl-4" delay={0.14} blur={12} y={30}>
          <blockquote className="font-editorial italic text-2xl md:text-3xl leading-[1.4] text-[#640D14]/85">
            &ldquo;We fired the oak hearth, blistered the red peppers, tempered
            the whole spices, and finished every plate over live embers — right
            in front of the table.&rdquo;
          </blockquote>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.25em] text-[#640D14]/60">
            OPEN HEARTH · SAFFRON &amp; SMOKE
          </p>
        </RevealText>
      </div>
    </section>
  );
}