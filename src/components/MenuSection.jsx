import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["All", "Starters", "Mains", "Cocktails"];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Smoked Truffle Galouti",
    category: "Starters",
    price: "₹680",
    desc: "Melt-in-mouth lamb medallions on saffron warqi paratha with truffle oil.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Charcoal Burrata Chaat",
    category: "Starters",
    price: "₹590",
    desc: "Creamy burrata over spiced plum chutney, crispy kale, and pomegranate.",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "24-Hour Dal Saffron",
    category: "Mains",
    price: "₹720",
    desc: "Slow-simmered black lentils finished with smoked ghee and Kashmiri saffron.",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Tandoori Sea Bass",
    category: "Mains",
    price: "₹1,250",
    desc: "Wild-caught sea bass marinated in yellow chili, kokum reduction, and herb oil.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Cardamom Old Fashioned",
    category: "Cocktails",
    price: "₹650",
    desc: "Small-batch bourbon infused with green cardamom, jaggery bitters, and smoke.",
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Rose & Saffron Spritz",
    category: "Cocktails",
    price: "₹580",
    desc: "Botanical gin, sparkling wine, rose petal syrup, and saffron strands.",
    img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
  },
];

export default function MenuSection() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === active);

  return (
    <section id="menu" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4a359] mb-3">
          Curated Selection
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold">
          Signature Menu
        </h2>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
              active === cat
                ? "bg-[#d4a359] text-black border-[#d4a359]"
                : "bg-white/5 text-[#f5f0e8]/75 border-white/10 hover:border-[#d4a359]/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Animated Dish Cards Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4 }}
              className="group rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-[#d4a359]/40 transition-colors"
            >
              <div className="overflow-hidden h-52">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-serif text-xl font-semibold text-[#f5f0e8]">
                    {item.name}
                  </h3>
                  <span className="text-[#d4a359] font-semibold text-sm shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-[#f5f0e8]/65 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}