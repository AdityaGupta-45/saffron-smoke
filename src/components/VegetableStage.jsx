import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BASE_SIZE = 280;

const DROPLETS = [
  { x: -95, y: -48, size: 9, delay: 0 },
  { x: -68, y: 42, size: 7, delay: 0.02 },
  { x: 88, y: -56, size: 8, delay: 0.01 },
  { x: 102, y: 26, size: 10, delay: 0.03 },
  { x: -24, y: -88, size: 6, delay: 0.02 },
  { x: 32, y: 78, size: 7, delay: 0.04 },
  { x: -110, y: -6, size: 6, delay: 0.01 },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export default function VegetableStage({ isDocked, onDockedChange }) {
  const stageRef = useRef(null);
  const slicedRef = useRef(false);
  const dockedRef = useRef(false);

  const [isSliced, setIsSliced] = useState(false);
  const [sliceBurstId, setSliceBurstId] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updatePosition = () => {
      const el = stageRef.current;
      const dockEl = document.getElementById("pepper-dock-slot");
      if (!el || !dockEl) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const isDesktop = vw >= 768;

      const processEl = document.getElementById("process");
      const trackEl = document.getElementById("knife-slice-track");
      const bladeEl = document.getElementById("chef-knife-blade");

      const dockRect = dockEl.getBoundingClientRect();
      const slotCx = dockRect.left + dockRect.width / 2;
      const slotCy = dockRect.top + dockRect.height / 2;
      const slotDocCenterY = slotCy + scrollY;
      const slotScale = dockRect.width / BASE_SIZE;

      // Red card dock scroll point
      const dockTriggerY = vh * 0.38;
      const y3 = Math.max(300, slotDocCenterY - dockTriggerY);

      const processDocTop = processEl
        ? processEl.getBoundingClientRect().top + scrollY
        : y3 * 0.25;

      const trackRect = trackEl ? trackEl.getBoundingClientRect() : null;
      const y2Start = trackRect
        ? trackRect.top + scrollY
        : Math.max(processDocTop + vh * 0.8, y3 * 0.45);
      const y2End = trackRect
        ? Math.max(y2Start + vh * 0.5, trackRect.bottom + scrollY - vh)
        : Math.max(y2Start + 260, y3 - 260);

      const y1 = Math.max(100, Math.min(processDocTop + vh * 0.14, y2Start - 120));

      const heroScale = isDesktop ? 1.05 : 0.72;
      const processScale = isDesktop ? 0.9 : 0.65;
      const knifeScale = isDesktop ? 0.88 : 0.64;

      const targetKnifeX = isDesktop ? vw * 0.56 : vw * 0.5;
      const targetKnifeY = vh * 0.5;

      let cx;
      let cy;
      let scale;
      let rot;

      if (scrollY <= y1) {
        // Phase 1: Hero -> Yellow Process section
        const p = easeInOut(clamp01(scrollY / y1));
        cx = lerp(vw * 0.5, isDesktop ? vw * 0.74 : vw * 0.68, p);
        cy = lerp(vh * 0.48, vh * 0.52, p);
        scale = lerp(heroScale, processScale, p);
        rot = lerp(-6, 20, p);
      } else if (scrollY <= y2Start) {
        // Phase 2A: Yellow Process -> Knife slice zone center
        const p = easeInOut(clamp01((scrollY - y1) / Math.max(1, y2Start - y1)));
        cx = lerp(isDesktop ? vw * 0.74 : vw * 0.68, targetKnifeX, p);
        cy = lerp(vh * 0.52, targetKnifeY, p);
        scale = lerp(processScale, knifeScale, p);
        rot = lerp(20, 4, p);
      } else if (scrollY <= y2End) {
        // Phase 2B: Locked at center while Damascus knife slices straight through
        const p = clamp01((scrollY - y2Start) / Math.max(1, y2End - y2Start));
        cx = targetKnifeX;
        cy = targetKnifeY + Math.sin(p * Math.PI) * 6;
        scale = knifeScale;
        rot = lerp(4, -4, p);
      } else if (scrollY < y3) {
        // Phase 3: Sliced pepper -> flies straight into Card 1 top-right slot
        const p = easeInOut(clamp01((scrollY - y2End) / Math.max(1, y3 - y2End)));
        cx = lerp(targetKnifeX, slotCx, p);
        cy = lerp(targetKnifeY, dockTriggerY, p);
        scale = lerp(knifeScale, slotScale, p);
        rot = lerp(-4, 360, p);
      } else {
        // Phase 4: Docked inside Card 1
        cx = slotCx;
        cy = slotCy;
        scale = slotScale;
        rot = 0;
      }

      // Real-time blade tip vs bell pepper collision detection
      let nowSliced = slicedRef.current;

      if (scrollY < y2Start - vh * 0.1) {
        nowSliced = false;
      } else if (scrollY >= y2End) {
        nowSliced = true;
      } else if (bladeEl) {
        const bladeRect = bladeEl.getBoundingClientRect();
        // Knife points left (-scale-x-100); visible blade tip is ~7% inside left edge of PNG
        const bladeTipX = bladeRect.left + bladeRect.width * 0.07;
        const pepperHalfW = BASE_SIZE * scale * 0.36;

        // Hysteresis prevents flicker if user pauses right on the edge
        if (!slicedRef.current && bladeTipX <= cx + pepperHalfW * 0.65) {
          nowSliced = true;
        } else if (slicedRef.current && bladeTipX > cx + pepperHalfW * 0.85) {
          nowSliced = false;
        }
      }

      if (nowSliced !== slicedRef.current) {
        const justCut = nowSliced && !slicedRef.current;
        slicedRef.current = nowSliced;
        setIsSliced(nowSliced);
        if (justCut) {
          setSliceBurstId((n) => n + 1);
        }
      }

      const nowDocked = scrollY >= y3;
      if (nowDocked !== dockedRef.current) {
        dockedRef.current = nowDocked;
        onDockedChange(nowDocked);
      }

      el.style.transform = `translate3d(${cx - BASE_SIZE / 2}px, ${
        cy - BASE_SIZE / 2
      }px, 0) rotate(${rot}deg) scale(${scale})`;
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updatePosition);
    };

    scheduleUpdate();
    const settleTimer = setTimeout(scheduleUpdate, 200);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [onDockedChange]);

  return (
    <div
      ref={stageRef}
      style={{ width: BASE_SIZE, height: BASE_SIZE }}
      className={`fixed top-0 left-0 z-30 pointer-events-none select-none will-change-transform ${
        isDocked ? "opacity-0 invisible" : "opacity-100 visible"
      }`}
    >
      {/* Whole Red Bell Pepper — splits upward & shears away on blade contact */}
      <motion.img
        src="/images/veg-whole.png"
        alt="Whole Red Bell Pepper"
        initial={false}
        animate={
          isSliced
            ? {
                opacity: 0,
                y: -34,
                x: -16,
                rotate: -18,
                scale: 0.88,
              }
            : {
                opacity: 1,
                y: 0,
                x: 0,
                rotate: 0,
                scale: 1,
              }
        }
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_28px_38px_rgba(40,6,8,0.48)]"
      />

      {/* Sliced Cross-Section Red Bell Pepper — pops open with juicy recoil */}
      <motion.img
        src="/images/veg-sliced.png"
        alt="Sliced Red Bell Pepper"
        initial={false}
        animate={
          isSliced
            ? {
                opacity: 1,
                scale: [0.84, 1.1, 1],
                y: [14, -4, 0],
                rotate: [-10, 4, 0],
              }
            : {
                opacity: 0,
                scale: 0.84,
                y: 14,
                rotate: -10,
              }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_22px_32px_rgba(40,6,8,0.55)]"
      />

      {/* Slash Gleam + Crimson Juice Droplet Burst on Exact Blade Impact */}
      <AnimatePresence>
        {sliceBurstId > 0 && isSliced && (
          <div
            key={sliceBurstId}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Razor Slash Streak */}
            <motion.div
              initial={{ scaleX: 0, opacity: 1, rotate: -6 }}
              animate={{ scaleX: 1.45, opacity: 0, rotate: -6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[4px] origin-right rounded-full bg-linear-to-l from-white via-[#FCA5A5] to-transparent shadow-[0_0_16px_#EF4444]"
            />

            {/* Impact Ring Glow */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0.75 }}
              animate={{ scale: 1.35, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full border-2 border-[#EF4444]/80"
            />

            {/* Crimson Juice Droplets */}
            {DROPLETS.map((drop, i) => (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, scale: 1, opacity: 0.95 }}
                animate={{ x: drop.x, y: drop.y, scale: 0.25, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.46,
                  delay: drop.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ width: drop.size, height: drop.size }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#FCA5A5] via-[#DC2626] to-[#7F1D1D] shadow-[0_0_8px_rgba(220,38,38,0.8)]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}