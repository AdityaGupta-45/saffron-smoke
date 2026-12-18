import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

export default function BookingModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#0D0A09]/75 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xs bg-[#F4EFE6] text-[#640D14] border border-[#640D14]/20 p-8 relative shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-[#640D14]/60 hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="mx-auto text-[#4C9A2A]" size={48} />
                <p className="font-mono-label text-[10px] uppercase tracking-[0.25em] text-[#4C9A2A]">
                  RESERVATION VERIFIED
                </p>
                <h3 className="font-display text-3xl uppercase tracking-tight">
                  TABLE RESERVED
                </h3>
                <p className="font-editorial text-sm text-[#640D14]/75">
                  We look forward to hosting you at the Saffron &amp; Smoke live hearth.
                </p>
              </div>
            ) : (
              <>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.25em] text-[#DC2626] mb-1">
                  LIVE COUNTER SEATING
                </p>
                <h3 className="font-display text-4xl uppercase leading-none mb-2">
                  RESERVE A{" "}
                  <span className="font-editorial italic font-light lowercase text-[#DC2626]">
                    table.
                  </span>
                </h3>
                <p className="font-editorial text-sm text-[#640D14]/70 mb-6">
                  Select your preferred date and party size.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-xs bg-white/70 border border-[#640D14]/20 px-4 py-3 font-editorial text-sm text-[#640D14] placeholder:text-[#640D14]/45 focus:outline-none focus:border-[#DC2626]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="date"
                      className="w-full rounded-xs bg-white/70 border border-[#640D14]/20 px-4 py-3 font-mono-label text-xs text-[#640D14] focus:outline-none focus:border-[#DC2626]"
                    />
                    <select className="w-full rounded-xs bg-white/70 border border-[#640D14]/20 px-4 py-3 font-mono-label text-xs text-[#640D14] focus:outline-none focus:border-[#DC2626]">
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                      <option>8+ Private</option>
                    </select>
                  </div>
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full rounded-xs bg-white/70 border border-[#640D14]/20 px-4 py-3 font-mono-label text-xs text-[#640D14] placeholder:text-[#640D14]/45 focus:outline-none focus:border-[#DC2626]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xs bg-[#DC2626] text-[#F5E6D3] font-mono-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#640D14] transition-colors cursor-pointer"
                  >
                    CONFIRM RESERVATION →
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}