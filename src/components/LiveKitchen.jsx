import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Sun,
  Moon,
  Flame,
  CheckCircle2,
  Clock,
  RotateCcw,
} from "lucide-react";

const PRESET_DISHES = [
  {
    id: "pepper-tikka",
    label: "SMOKED PEPPER",
    dishName: "Smoked Bell Pepper Tikka",
    ingredients: [
      { key: "pepper", name: "Red Bell Pepper", img: "/images/veg-sliced.png" },
      { key: "garlic", name: "Charred Garlic", img: "/images/garlic.png" },
      { key: "herb", name: "Fresh Herbs", img: "/images/herb.png" },
    ],
    tools: [
      {
        fn: "slice(red_bell_pepper)",
        station: "PREP STATION",
        detail: "Damascus blade cleanly halves fresh bell pepper across the core.",
        img: "/images/veg-sliced.png",
      },
      {
        fn: "grill(pepper, oak_embers_450C)",
        station: "CHARCOAL HEARTH",
        detail: "Oak wood fire blisters crimson skin for 90 seconds.",
        img: "/images/chili.png",
      },
      {
        fn: "toast(garlic, whole_spices)",
        station: "THE TANDOOR",
        detail: "Tempered in smoked ghee with roasted garlic and heirloom chili.",
        img: "/images/garlic.png",
      },
      {
        fn: "plate(pepper, saffron_ghee, herbs)",
        station: "ARTISANAL PASS",
        detail: "Finished on warm stoneware with herb oil. Sear & balance verified.",
        img: "/images/herb.png",
      },
    ],
  },
  {
    id: "charred-mushroom",
    label: "MUSHROOM GALOUTI",
    dishName: "Truffle Cremini Galouti",
    ingredients: [
      { key: "mushroom", name: "Cremini Mushroom", img: "/images/mushroom.png" },
      { key: "onion", name: "Red Onion", img: "/images/onion.png" },
      { key: "garlic", name: "Roasted Garlic", img: "/images/garlic.png" },
    ],
    tools: [
      {
        fn: "chop(cremini_mushroom, red_onion)",
        station: "PREP STATION",
        detail: "Fine brunoise cut preserving earthy moisture and purple layers.",
        img: "/images/mushroom.png",
      },
      {
        fn: "sear(mushroom, smoked_butter)",
        station: "CHARCOAL HEARTH",
        detail: "High-heat Maillard crust developed over glowing embers.",
        img: "/images/onion.png",
      },
      {
        fn: "infuse(saffron_smoke, cloves)",
        station: "THE TANDOOR",
        detail: "Dhungar live-coal smoke trapped under copper cloche.",
        img: "/images/garlic.png",
      },
      {
        fn: "plate(galouti, micro_herbs)",
        station: "ARTISANAL PASS",
        detail: "Served warm on crisp warqi paratha. Verification: READY.",
        img: "/images/herb.png",
      },
    ],
  },
  {
    id: "chili-lamb",
    label: "FIRE LAMB",
    dishName: "Oak-Fired Chili Lamb",
    ingredients: [
      { key: "chili", name: "Red Chili", img: "/images/chili.png" },
      { key: "onion", name: "Red Onion", img: "/images/onion.png" },
      { key: "herb", name: "Fresh Herbs", img: "/images/herb.png" },
    ],
    tools: [
      {
        fn: "marinate(lamb, crushed_chili)",
        station: "PREP STATION",
        detail: "Coated with fresh red chili paste and smoked mustard oil.",
        img: "/images/chili.png",
      },
      {
        fn: "grill(lamb_medallions, live_oak)",
        station: "CHARCOAL HEARTH",
        detail: "Direct flame sear locked in juices at 460°C.",
        img: "/images/onion.png",
      },
      {
        fn: "baste(garlic_ghee, saffron)",
        station: "THE TANDOOR",
        detail: "Slow-rested with aromatic garlic-saffron glaze.",
        img: "/images/garlic.png",
      },
      {
        fn: "plate(lamb, charred_onion, herbs)",
        station: "ARTISANAL PASS",
        detail: "Rested, sliced against the grain, and verified at the pass.",
        img: "/images/herb.png",
      },
    ],
  },
  {
    id: "onion-flatbread",
    label: "CHARRED NAAN",
    dishName: "Charred Onion & Garlic Naan",
    ingredients: [
      { key: "onion", name: "Red Onion", img: "/images/onion.png" },
      { key: "garlic", name: "Garlic Bulb", img: "/images/garlic.png" },
      { key: "herb", name: "Coriander Sprig", img: "/images/herb.png" },
    ],
    tools: [
      {
        fn: "slice(red_onion, garlic_cloves)",
        station: "PREP STATION",
        detail: "Paper-thin onion rings and minced aromatic garlic prepped.",
        img: "/images/onion.png",
      },
      {
        fn: "bake(sourdough_naan, clay_wall)",
        station: "THE TANDOOR",
        detail: "Slapped onto blazing clay oven walls until blistered.",
        img: "/images/garlic.png",
      },
      {
        fn: "brush(saffron_butter, coriander)",
        station: "ARTISANAL PASS",
        detail: "Glazed immediately out of the fire with fresh coriander.",
        img: "/images/herb.png",
      },
    ],
  },
];

const INITIAL_PANTRY = {
  pepper: { name: "Red Bell Pepper", count: 8, img: "/images/veg-whole.png" },
  chili: { name: "Red Chili", count: 12, img: "/images/chili.png" },
  onion: { name: "Red Onion", count: 10, img: "/images/onion.png" },
  mushroom: { name: "Cremini Mushroom", count: 9, img: "/images/mushroom.png" },
  garlic: { name: "Garlic Bulb", count: 14, img: "/images/garlic.png" },
  herb: { name: "Fresh Herbs", count: 15, img: "/images/herb.png" },
};

function buildCustomRecipe(customName) {
  const clean = customName.trim();
  const slug = clean.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  return {
    id: `custom-${Date.now()}`,
    label: clean.toUpperCase(),
    dishName: clean,
    ingredients: [
      { key: "pepper", name: "Red Bell Pepper", img: "/images/veg-sliced.png" },
      { key: "onion", name: "Red Onion", img: "/images/onion.png" },
      { key: "herb", name: "Fresh Herbs", img: "/images/herb.png" },
    ],
    tools: [
      {
        fn: `prep(${slug}, fresh_produce)`,
        station: "PREP STATION",
        detail: `Portioning fresh peppers, red onion, and aromatics for ${clean}.`,
        img: "/images/veg-sliced.png",
      },
      {
        fn: `grill(${slug}, oak_embers)`,
        station: "CHARCOAL HEARTH",
        detail: "Seared over live oak coals to lock in smoky caramelization.",
        img: "/images/chili.png",
      },
      {
        fn: `temper(garlic_ghee, spices)`,
        station: "THE TANDOOR",
        detail: "Whole spices bloomed in warm ghee and folded into the dish.",
        img: "/images/garlic.png",
      },
      {
        fn: `plate(${slug}, herb_oil)`,
        station: "ARTISANAL PASS",
        detail: "Plated hot on artisan ceramic. Taste and temperature verified.",
        img: "/images/herb.png",
      },
    ],
  };
}

export default function LiveKitchen({ onBack, onBookClick }) {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [inputDish, setInputDish] = useState("");
  const [pantry, setPantry] = useState(INITIAL_PANTRY);
  const [activeOrder, setActiveOrder] = useState(null);
  const [visibleSteps, setVisibleSteps] = useState([]);
  const [isCooking, setIsCooking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [history, setHistory] = useState([]);

  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectPreset = (dish) => {
    setSelectedPreset(dish.id);
    setInputDish(dish.dishName);
  };

  const handleCook = (e) => {
    e.preventDefault();
    const query = inputDish.trim();
    if (!query || isCooking) return;

    clearTimers();

    const matchedPreset = PRESET_DISHES.find(
      (d) =>
        d.id === selectedPreset ||
        d.dishName.toLowerCase() === query.toLowerCase() ||
        d.label.toLowerCase() === query.toLowerCase()
    );

    const recipe = matchedPreset || buildCustomRecipe(query);

    setActiveOrder(recipe);
    setVisibleSteps([]);
    setIsCooking(true);
    setIsVerified(false);

    // Deduct pantry items
    setPantry((prev) => {
      const next = { ...prev };
      recipe.ingredients.forEach((ing) => {
        if (next[ing.key] && next[ing.key].count > 0) {
          next[ing.key] = { ...next[ing.key], count: next[ing.key].count - 1 };
        }
      });
      return next;
    });

    const timeline = [
      {
        stage: "01 / RECEIVE ORDER",
        fn: `order("${recipe.dishName}")`,
        station: "KITCHEN ENGINE",
        detail: "Order parsed. Calculating wood-fire timing and station sequence.",
        img: "/images/veg-whole.png",
      },
      {
        stage: "02 / INVENTORY CHECK",
        fn: `check_pantry([${recipe.ingredients.map((i) => i.key).join(", ")}])`,
        station: "PANTRY STOCK",
        detail: `Confirmed fresh stock: ${recipe.ingredients
          .map((i) => i.name)
          .join(", ")}.`,
        img: recipe.ingredients[0].img,
      },
      ...recipe.tools.map((t, idx) => ({
        stage: `0${idx + 3} / TOOL CALL`,
        ...t,
      })),
    ];

    timeline.forEach((step, index) => {
      const timerId = setTimeout(() => {
        setVisibleSteps((prev) => [...prev, step]);

        if (index === timeline.length - 1) {
          const finishId = setTimeout(() => {
            setIsCooking(false);
            setIsVerified(true);
            setHistory((prev) => [
              {
                id: Date.now(),
                dishName: recipe.dishName,
                time: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                steps: timeline,
                recipe,
              },
              ...prev,
            ]);
          }, 700);
          timersRef.current.push(finishId);
        }
      }, index * 950 + 250);

      timersRef.current.push(timerId);
    });
  };

  const handleLoadHistory = (entry) => {
    if (isCooking) return;
    setActiveOrder(entry.recipe);
    setVisibleSteps(entry.steps);
    setIsVerified(true);
  };

  const handleResetPantry = () => {
    setPantry(INITIAL_PANTRY);
  };

  const bgMain = darkMode
    ? "bg-[#0E0D0D] text-[#F5E6D3]"
    : "bg-[#F4EFE6] text-[#640D14]";
  const borderCol = darkMode ? "border-white/10" : "border-[#640D14]/15";
  const mutedText = darkMode ? "text-[#F5E6D3]/60" : "text-[#640D14]/65";
  const cardBg = darkMode
    ? "bg-white/[0.03] border-white/10"
    : "bg-white/65 border-[#640D14]/15";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgMain}`}>
      {/* Top Bar */}
      <header
        className={`sticky top-0 z-50 border-b ${borderCol} backdrop-blur-md ${
          darkMode ? "bg-[#0E0D0D]/90" : "bg-[#F4EFE6]/90"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className={`inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] hover:text-[#DC2626] transition-colors cursor-pointer`}
            >
              <ArrowLeft size={14} />
              SAFFRON &amp; SMOKE
            </button>
            <span className={`hidden sm:inline ${mutedText}`}>|</span>
            <span className="hidden sm:inline font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#DC2626]">
              LIVE KITCHEN
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBookClick}
              className="hidden sm:inline-block px-3.5 py-1.5 bg-[#DC2626] text-[#F5E6D3] font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] rounded-xs hover:bg-[#640D14] transition-colors cursor-pointer"
            >
              RESERVE TABLE
            </button>
            <button
              onClick={() => setDarkMode((d) => !d)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border ${borderCol} rounded-xs font-mono-label text-[10px] uppercase tracking-[0.18em] hover:border-[#DC2626] transition-colors cursor-pointer`}
            >
              {darkMode ? <Sun size={12} /> : <Moon size={12} />}
              {darkMode ? "LIGHT" : "DARK"}
            </button>
          </div>
        </div>
      </header>

      {/* Center Editorial Hero Banner */}
      <div className={`border-b ${borderCol} py-14 px-6 text-center`}>
        <p className="font-mono-label text-[10px] uppercase tracking-[0.32em] text-[#DC2626] mb-3">
          — LIVE WOOD-FIRE HEARTH —
        </p>
        <h1 className="leading-[0.88] select-none">
          <span className="block font-display text-6xl sm:text-7xl md:text-8xl uppercase tracking-tight">
            WATCH THE CHEF
          </span>
          <span className="block font-editorial italic font-light text-5xl sm:text-6xl md:text-7xl text-[#DC2626] mt-1">
            cook in real time.
          </span>
        </h1>
        <p
          className={`max-w-lg mx-auto font-editorial text-sm md:text-base mt-5 leading-relaxed ${mutedText}`}
        >
          Place an order. Watch the hearth plan every stage, fire kitchen tools,
          consume fresh ingredients, and plate the dish — step by step.
        </p>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[58vh]">
        {/* Left Control Sidebar */}
        <aside
          className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r ${borderCol} p-6 md:p-8 space-y-8`}
        >
          {/* 01 / Place Your Order */}
          <div>
            <p className={`font-mono-label text-[10px] uppercase tracking-[0.22em] mb-4 ${mutedText}`}>
              01 / PLACE YOUR ORDER
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {PRESET_DISHES.map((dish) => {
                const isSelected = selectedPreset === dish.id;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => handleSelectPreset(dish)}
                    className={`px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.14em] rounded-xs border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#DC2626] border-[#DC2626] text-[#F5E6D3]"
                        : `${borderCol} hover:border-[#DC2626]`
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? "bg-[#F5E6D3]" : "bg-[#DC2626]"
                      }`}
                    />
                    {dish.label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleCook} className="flex gap-2">
              <input
                type="text"
                value={inputDish}
                onChange={(e) => {
                  setInputDish(e.target.value);
                  setSelectedPreset(null);
                }}
                placeholder="Or type any dish..."
                className={`flex-1 px-3.5 py-2.5 text-sm font-editorial rounded-xs border ${borderCol} ${
                  darkMode
                    ? "bg-white/[0.04] text-[#F5E6D3] placeholder:text-[#F5E6D3]/35"
                    : "bg-white text-[#640D14] placeholder:text-[#640D14]/40"
                } focus:outline-none focus:border-[#DC2626]`}
              />
              <button
                type="submit"
                disabled={isCooking || !inputDish.trim()}
                className="px-5 py-2.5 bg-[#DC2626] text-[#F5E6D3] font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] rounded-xs hover:bg-[#640D14] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isCooking ? "FIRING..." : "COOK →"}
              </button>
            </form>
          </div>

          {/* 02 / Live Pantry Stock */}
          <div className={`pt-6 border-t ${borderCol}`}>
            <div className="flex items-center justify-between mb-3">
              <p className={`font-mono-label text-[10px] uppercase tracking-[0.22em] ${mutedText}`}>
                02 / LIVE PANTRY
              </p>
              <button
                onClick={handleResetPantry}
                className={`inline-flex items-center gap-1 font-mono-label text-[9px] uppercase tracking-wider hover:text-[#DC2626] transition-colors cursor-pointer ${mutedText}`}
              >
                <RotateCcw size={10} /> RESTOCK
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {Object.entries(pantry).map(([key, item]) => (
                <div
                  key={key}
                  className={`flex items-center justify-between px-2.5 py-2 rounded-xs border ${cardBg}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-6 h-6 object-contain shrink-0"
                    />
                    <span className="font-mono-label text-[9px] uppercase truncate">
                      {item.name.split(" ")[0]}
                    </span>
                  </div>
                  <span className="font-mono-label text-[10px] font-bold text-[#DC2626]">
                    ×{item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 03 / Order History */}
          <div className={`pt-6 border-t ${borderCol}`}>
            <p className={`font-mono-label text-[10px] uppercase tracking-[0.22em] mb-3 ${mutedText}`}>
              03 / ORDER HISTORY
            </p>
            {history.length === 0 ? (
              <p className={`font-editorial italic text-xs ${mutedText}`}>
                No orders yet.
              </p>
            ) : (
              <div className="space-y-2">
                {history.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => handleLoadHistory(entry)}
                    className={`w-full text-left px-3 py-2.5 rounded-xs border ${cardBg} hover:border-[#DC2626] transition-colors flex items-center justify-between cursor-pointer`}
                  >
                    <div>
                      <p className="font-editorial text-sm leading-tight">
                        {entry.dishName}
                      </p>
                      <p className={`font-mono-label text-[9px] mt-0.5 ${mutedText}`}>
                        {entry.time} · VERIFIED
                      </p>
                    </div>
                    <CheckCircle2 size={14} className="text-[#4C9A2A] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Right Live Execution Stage */}
        <main className="lg:col-span-8 p-6 md:p-10 flex flex-col justify-center">
          {!activeOrder ? (
            <div className="text-center max-w-md mx-auto py-16 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#DC2626]/15 border border-[#DC2626]/30 flex items-center justify-center text-[#DC2626]">
                <Flame size={26} />
              </div>
              <h2 className="font-display text-3xl uppercase tracking-wide">
                THE KITCHEN AWAITS
              </h2>
              <p className={`font-editorial text-sm leading-relaxed ${mutedText}`}>
                Choose a dish from the left panel and place your order to watch
                the hearth plan, fire tools, and plate in real time.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Active Order Header */}
              <div
                className={`flex flex-wrap items-center justify-between gap-4 pb-5 border-b ${borderCol}`}
              >
                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#DC2626]">
                    {isCooking ? "● LIVE EXECUTION IN PROGRESS" : "● ORDER COMPLETE"}
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl uppercase mt-1">
                    {activeOrder.dishName}
                  </h2>
                </div>

                {isVerified ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-[#4C9A2A]/15 border border-[#4C9A2A]/40 text-[#4C9A2A] font-mono-label text-[10px] font-bold uppercase tracking-[0.18em]">
                    <CheckCircle2 size={13} /> ORDER VERIFIED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-[#DC2626]/15 border border-[#DC2626]/40 text-[#DC2626] font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] animate-pulse">
                    <Clock size={13} /> HEARTH ACTIVE
                  </span>
                )}
              </div>

              {/* Step-by-step Tool Call Stream */}
              <div className="space-y-3">
                <AnimatePresence>
                  {visibleSteps.map((step, i) => (
                    <motion.div
                      key={`${activeOrder.id}-${i}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`p-4 md:p-5 rounded-xs border ${cardBg} flex items-center justify-between gap-4`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#DC2626]">
                            {step.stage}
                          </span>
                          <span className={`font-mono-label text-[9px] uppercase tracking-[0.18em] ${mutedText}`}>
                            · {step.station}
                          </span>
                        </div>
                        <p className="font-mono-label text-xs md:text-sm font-semibold">
                          {step.fn}
                        </p>
                        <p className={`font-editorial text-sm ${mutedText}`}>
                          {step.detail}
                        </p>
                      </div>

                      <img
                        src={step.img}
                        alt={step.station}
                        className="w-14 h-14 md:w-16 md:h-16 object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)] shrink-0"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Final Verified Footer Banner */}
              {isVerified && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-xs bg-[#DC2626] text-[#F5E6D3] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#F5E6D3]/80">
                      READY AT THE PASS
                    </p>
                    <p className="font-editorial italic text-xl mt-0.5">
                      {activeOrder.dishName} — seared, plated, and verified.
                    </p>
                  </div>
                  <button
                    onClick={onBookClick}
                    className="px-5 py-2.5 bg-[#640D14] text-[#F5E6D3] font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] rounded-xs hover:bg-black transition-colors cursor-pointer"
                  >
                    TASTE IT LIVE →
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}