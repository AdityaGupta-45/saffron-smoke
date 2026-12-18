import { useState } from "react";
import Navbar from "./components/Navbar";
import VegetableStage from "./components/VegetableStage";
import Hero from "./components/Hero";
import ProcessSection from "./components/ProcessSection";
import KnifeSection from "./components/KnifeSection";
import CardsSection from "./components/CardsSection";
import KineticSection from "./components/KineticSection";
import ShowcaseSection from "./components/ShowcaseSection";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import LiveKitchen from "./components/LiveKitchen";

export default function App() {
  const [view, setView] = useState("landing");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [isPepperDocked, setIsPepperDocked] = useState(false);

  const openKitchen = () => {
    setView("kitchen");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToLanding = () => {
    setIsPepperDocked(false);
    setView("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F5D5B8] text-[#640D14] relative overflow-x-clip">
      {view === "kitchen" ? (
        <LiveKitchen
          onBack={backToLanding}
          onBookClick={() => setBookingOpen(true)}
        />
      ) : (
        <>
          <VegetableStage
            isDocked={isPepperDocked}
            onDockedChange={setIsPepperDocked}
          />
          <Navbar onOpenKitchen={openKitchen} />

          <main>
            <Hero onBookClick={() => setBookingOpen(true)} />
            <ProcessSection />
            <KnifeSection />
            <CardsSection isPepperDocked={isPepperDocked} />
            <KineticSection />
            <ShowcaseSection
              onBookClick={() => setBookingOpen(true)}
              onOpenKitchen={openKitchen}
            />
          </main>

          <Footer />
        </>
      )}

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}