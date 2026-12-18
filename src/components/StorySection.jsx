import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section id="story" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
              alt="Chef plating dish"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 md:-right-6 bg-[#111] border border-[#d4a359]/30 rounded-2xl px-6 py-4 backdrop-blur-md shadow-2xl">
            <p className="font-serif text-3xl font-bold text-[#d4a359]">12+</p>
            <p className="text-xs text-[#f5f0e8]/70 uppercase tracking-wider">
              Years of Craft
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4a359]">
            Our Philosophy
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
            Crafted over Charcoal, Perfected by Time.
          </h2>
          <p className="text-[#f5f0e8]/70 leading-relaxed">
            At Saffron &amp; Smoke, every dish begins with whole hand-roasted spices, seasonal local produce, and live wood-fire cooking. We blend centuries-old Indian techniques with modern culinary precision.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div>
              <p className="font-serif text-2xl text-[#d4a359]">Open Daily</p>
              <p className="text-sm text-[#f5f0e8]/65 mt-1">12:30 PM – 11:30 PM</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-[#d4a359]">Reservations</p>
              <p className="text-sm text-[#f5f0e8]/65 mt-1">Walk-ins &amp; Private Dining</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}