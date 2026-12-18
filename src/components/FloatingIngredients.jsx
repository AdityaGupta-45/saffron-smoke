import { motion, useScroll, useTransform } from "framer-motion";

const INGREDIENTS = [
  {
    id: "tomato",
    emoji: "🍅",
    className: "top-[18%] left-[6%] text-6xl md:text-8xl blur-[0.5px]",
    yRange: [0, 260],
    rotateRange: [0, 140],
    floatY: [0, -18, 0],
    duration: 5.5,
  },
  {
    id: "chili",
    emoji: "🌶️",
    className: "top-[28%] right-[7%] text-5xl md:text-7xl",
    yRange: [0, -220],
    rotateRange: [-15, 110],
    floatY: [0, 20, 0],
    duration: 6.2,
  },
  {
    id: "herb",
    emoji: "🌿",
    className: "top-[65%] left-[4%] text-5xl md:text-7xl opacity-80",
    yRange: [0, -180],
    rotateRange: [0, -95],
    floatY: [0, -14, 0],
    duration: 4.8,
  },
  {
    id: "garlic",
    emoji: "🧄",
    className: "top-[72%] right-[5%] text-5xl md:text-6xl opacity-85",
    yRange: [0, 210],
    rotateRange: [0, 160],
    floatY: [0, 16, 0],
    duration: 5.9,
  },
];

function FloatingItem({ item }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1200], item.yRange);
  const rotate = useTransform(scrollY, [0, 1200], item.rotateRange);

  return (
    <motion.div
      style={{ y, rotate }}
      className={`fixed z-20 pointer-events-none select-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.65)] ${item.className}`}
    >
      <motion.span
        className="inline-block"
        animate={{ y: item.floatY }}
        transition={{
          duration: item.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {item.emoji}
      </motion.span>
    </motion.div>
  );
}

export default function FloatingIngredients() {
  return (
    <div aria-hidden="true">
      {INGREDIENTS.map((item) => (
        <FloatingItem key={item.id} item={item} />
      ))}
    </div>
  );
}