"use client";
import { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Zones from "./Zones";
import Reviews from "./Reviews";
import Plans from "./Plans";
import Visit from "./Visit";
import Footer from "./Footer";
import TrialDialog from "./TrialDialog";

export default function HomeClient() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Free Trial Pass");

  const openTrial = (planName = "Free Trial Pass") => {
    setSelectedPlan(planName);
    setTrialOpen(true);
  };

  return (
    <>
      <Navbar onOpenTrial={openTrial} />
      <main id="main-content" tabIndex={-1}>
        <Hero onOpenTrial={openTrial} />
        <About />
        <Zones />
        <Reviews />
        <Plans onSelectPlan={openTrial} />
        <Visit onOpenTrial={openTrial} />
      </main>
      <Footer />
      <TrialDialog
        open={trialOpen}
        initialPlan={selectedPlan}
        onClose={() => setTrialOpen(false)}
      />
    </>
  );
}
