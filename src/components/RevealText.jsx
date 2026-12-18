import { motion } from "framer-motion";

export default function RevealText({
  children,
  delay = 0,
  y = 34,
  blur = 12,
  duration = 0.78,
  amount = 0.2,
  className = "",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        scale: 0.97,
        filter: `blur(${blur}px)`,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}