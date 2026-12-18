import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import RevealText from "./RevealText";

const NODES = [
  { id: "ORDER", x: 14, y: 20 },
  { id: "INVENTORY", x: 30, y: 66 },
  { id: "GRILL", x: 48, y: 26 },
  { id: "COMBINE", x: 62, y: 68 },
  { id: "SERVE", x: 80, y: 30 },
  { id: "VERIFIED", x: 84, y: 74 },
];

const EDGES = [
  [0, 1], [0, 2], [0, 3],
  [1, 2], [1, 3], [1, 4],
  [2, 3], [2, 4], [2, 5],
  [3, 4], [3, 5], [4, 5],
];

export default function KnifeSection() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const knifeX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.52, 0.85, 1],
    ["62vw", "26vw", "-10vw", "-52vw", "-78vw"]
  );
  const knifeY = useTransform(
    scrollYProgress,
    [0, 0.32, 0.52, 0.72, 1],
    [-10, -4, 18, 4, -12]
  );
  const knifeRotate = useTransform(
    scrollYProgress,
    [0, 0.34, 0.52, 0.75, 1],
    [5, 2, -4, -7, -9]
  );
  const bladeGlintOpacity = useTransform(
    scrollYProgress,
    [0.34, 0.48, 0.62],
    [0, 0.9, 0]
  );

  return (
    <section
      id="knife-section"
      className="bg-[#0D0A09] text-[#F5E6D3] relative overflow-x-clip"
    >
      {/* Stage 1: Sticky Slice Track */}
      <div id="knife-slice-track" ref={trackRef} className="relative h-[175vh]">
        <div className="sticky top-0 h-screen z-40 bg-transparent flex flex-col justify-between py-24 px-6 md:px-14 pointer-events-none overflow-hidden">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.28em] text-[#F5E6D3]/50">
            <span>02 / THE REASONING ENGINE</span>
            <span className="hidden sm:inline">— FIRE PLANS EVERY STEP</span>
          </div>

          <div className="max-w-7xl mx-auto w-full relative flex-1 flex items-center">
            <h2 className="font-display text-6xl sm:text-8xl md:text-[8vw] uppercase leading-[0.98] tracking-tight text-left select-none flex flex-col gap-1 md:gap-2">
              <RevealText delay={0.05} blur={12} y={32}>
                <span className="block">IT PLANS</span>
              </RevealText>
              <RevealText delay={0.16} blur={12} y={32}>
                <span className="block font-editorial italic font-light uppercase text-[#DC2626] tracking-normal leading-[0.95]">
                  BEFORE
                </span>
              </RevealText>
              <RevealText delay={0.26} blur={12} y={32}>
                <span className="block">IT COOKS.</span>
              </RevealText>
            </h2>

            {/* Damascus Chef Knife sliding straight across the bell pepper */}
            <motion.div
              style={{ x: knifeX, y: knifeY, rotate: knifeRotate }}
              className="absolute right-[-6vw] top-1/2 -translate-y-1/2 w-[78vw] max-w-[700px] drop-shadow-[0_26px_44px_rgba(0,0,0,0.9)] will-change-transform"
            >
              <img
                id="chef-knife-blade"
                src="/images/chef-knife.png"
                alt="Damascus Chef Knife"
                className="w-full h-auto object-contain -scale-x-100 select-none"
              />
              <motion.div
                style={{ opacity: bladeGlintOpacity }}
                className="absolute left-[6%] top-[48%] w-[52%] h-[3px] rounded-full bg-linear-to-r from-white via-[#F5E6D3] to-transparent blur-[1px]"
              />
            </motion.div>
          </div>

          <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[10px] font-mono-label uppercase tracking-[0.24em] text-[#F5E6D3]/40">
            <span>PRECISION CUT · 0.4MM EDGE</span>
            <span className="hidden sm:inline">SCROLL TO SLICE ↓</span>
          </div>
        </div>
      </div>

      {/* Stage 2: Constellation Node Graph */}
      <div className="max-w-6xl mx-auto px-6 md:px-14 pt-8 pb-28 relative">
        <RevealText blur={10} y={30}>
          <div className="relative w-full h-[320px] md:h-[400px]">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              {EDGES.map(([a, b], idx) => (
                <line
                  key={idx}
                  x1={NODES[a].x}
                  y1={NODES[a].y}
                  x2={NODES[b].x}
                  y2={NODES[b].y}
                  stroke="#DC2626"
                  strokeOpacity="0.4"
                  strokeWidth="0.22"
                />
              ))}
            </svg>

            {NODES.map((node) => (
              <div
                key={node.id}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 z-10"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shadow-[0_0_12px_#DC2626]" />
                <span className="font-mono-label text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#F5E6D3]/85 bg-[#0D0A09]/80 px-1.5 py-0.5">
                  {node.id}
                </span>
              </div>
            ))}
          </div>
        </RevealText>

        <RevealText delay={0.1} blur={8} y={18}>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#F5E6D3]/45 mt-4">
            KITCHEN LOOP · STEP 3 OF 7 · AWAITING HEARTH RESULT_
          </p>
        </RevealText>

        {/* Bottom Stats Bar */}
        <div className="grid grid-cols-3 gap-6 pt-12 border-t border-white/10 mt-10">
          <RevealText delay={0.05} blur={10} y={24}>
            <p className="font-display text-4xl md:text-5xl leading-none text-[#DC2626]">
              7
            </p>
            <p className="font-mono-label text-[9px] uppercase tracking-wider text-white/50 mt-2">
              COOKING STAGES PER ORDER
            </p>
          </RevealText>
          <RevealText delay={0.15} blur={10} y={24}>
            <p className="font-display text-4xl md:text-5xl leading-none text-[#DC2626]">
              &lt;2s
            </p>
            <p className="font-mono-label text-[9px] uppercase tracking-wider text-white/50 mt-2">
              TO FIRST FLAME CALL
            </p>
          </RevealText>
          <RevealText delay={0.25} blur={10} y={24}>
            <p className="font-display text-4xl md:text-5xl leading-none text-[#DC2626]">
              100%
            </p>
            <p className="font-mono-label text-[9px] uppercase tracking-wider text-white/50 mt-2">
              WOOD-FIRED ACCURACY
            </p>
          </RevealText>
        </div>
      </div>
    </section>
  );
}