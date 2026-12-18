import RevealText from "./RevealText";

const STEPS = [
  {
    num: "01",
    title: "RECEIVE ORDER",
    desc: "Guest selects a wood-fire dish — say, Smoked Bell Pepper Tikka. Kitchen locks the target.",
  },
  {
    num: "02",
    title: "CHECK PANTRY",
    desc: "Inspects live harvest inventory — red peppers, shallots, garlic, cremini mushrooms, whole spices.",
  },
  {
    num: "03",
    title: "REASON & PLAN",
    desc: "Maps exact ember temperature and station timing before touching a single blade.",
  },
  {
    num: "04",
    title: "CALL KITCHEN TOOLS",
    desc: "Executes one station at a time — slice, grill, temper, smoke — transforming every ingredient.",
  },
  {
    num: "05",
    title: "UPDATE INVENTORY",
    desc: "Each station updates fresh stock and hands off caramelized intermediate elements.",
  },
  {
    num: "06",
    title: "SERVE THE DISH",
    desc: "Finished with saffron reduction and herb oil directly onto warm stoneware.",
  },
  {
    num: "07",
    title: "VERIFY",
    desc: "Head chef checks char, aroma, and heat before it reaches your table.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#FAE282] text-[#640D14] py-28 px-6 md:px-14 relative overflow-hidden"
    >
      {/* Top Meta Row */}
      <div className="max-w-7xl mx-auto flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.26em] text-[#640D14]/60 mb-14">
        <span>01 / HOW IT WORKS</span>
        <span className="hidden sm:inline">— INSIDE THE HEARTH LOOP</span>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left Sticky Editorial Column + Terminal */}
        <div className="lg:col-span-5 space-y-6">
          <RevealText y={20} blur={8}>
            <span className="inline-block px-3 py-1 bg-[#640D14] text-[#FAE282] font-mono-label text-[10px] uppercase tracking-[0.2em] rounded-xs">
              ● THE CULINARY LOOP
            </span>
          </RevealText>

          <h2 className="leading-[0.98]">
            <RevealText delay={0.08} blur={12} y={32}>
              <span className="block font-display text-5xl sm:text-6xl md:text-7xl uppercase tracking-tight">
                HOW THE FIRE
              </span>
            </RevealText>
            <RevealText delay={0.18} blur={12} y={32}>
              <span className="block font-editorial italic font-light text-4xl sm:text-5xl md:text-6xl text-[#DC2626] mt-1">
                actually cooks.
              </span>
            </RevealText>
          </h2>

          <RevealText delay={0.26} blur={10} y={24}>
            <p className="font-editorial text-base md:text-lg text-[#640D14]/80 leading-relaxed max-w-md">
              Every order runs through the same disciplined hearth sequence. No
              shortcuts — each station fires live using only what is fresh in
              the pantry.
            </p>
          </RevealText>

          {/* Dark Terminal Log Box */}
          <RevealText delay={0.34} blur={10} y={28}>
            <div className="rounded-xs bg-[#181110] text-[#F5E6D3] border border-[#640D14]/25 shadow-2xl overflow-hidden mt-8">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[10px] font-mono-label text-white/45">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FAE282]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4C9A2A]" />
                </div>
                <span>saffron-smoke — live-hearth</span>
              </div>

              <div className="p-5 font-mono-label text-xs leading-relaxed space-y-2 text-[#F5E6D3]/85">
                <p className="text-[#FAE282]">
                  $ hearth.run(order=&quot;Smoked Pepper Tikka&quot;)
                </p>
                <p className="text-white/50">&gt; parsing order...</p>
                <p className="text-white/50">
                  &gt; checking pantry: bell_pepper, garlic, chili, onion, herbs
                </p>
                <p>
                  <span className="text-[#DC2626]">slice(bell_pepper)</span>{" "}
                  &rarr; halved cross-section
                </p>
                <p>
                  <span className="text-[#DC2626]">grill(pepper, 450C)</span>{" "}
                  &rarr; charred smoky skin
                </p>
                <p>
                  <span className="text-[#DC2626]">toast(garlic, spices)</span>{" "}
                  &rarr; aromatic saffron ghee
                </p>
                <p>
                  <span className="text-[#DC2626]">plate(pepper, herbs)</span>{" "}
                  &rarr; stoneware pass
                </p>
                <p className="pt-2 text-[#4C9A2A]">
                  ✓ verification: SUCCESS — seared dish matches live order
                </p>
              </div>
            </div>
          </RevealText>
        </div>

        {/* Right Numbered Steps Column */}
        <div className="lg:col-span-7 lg:pl-10 space-y-8">
          {STEPS.map((step, i) => (
            <RevealText key={step.num} delay={i * 0.05} blur={10} y={26}>
              <div className="flex items-start gap-5 pb-6 border-b border-[#640D14]/15">
                <span className="font-display text-3xl md:text-4xl leading-none text-[#DC2626] shrink-0 w-10">
                  {step.num}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl md:text-2xl uppercase tracking-wide leading-tight">
                    {step.title}
                  </h3>
                  <p className="font-editorial text-sm md:text-base text-[#640D14]/75 leading-relaxed max-w-lg">
                    {step.desc}
                  </p>
                </div>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}