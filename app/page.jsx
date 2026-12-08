import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Medical from "@/components/Medical";
import Floors from "@/components/Floors";
import HealthBar from "@/components/HealthBar";
import Plans from "@/components/Plans";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Medical />
        <Floors />
        <HealthBar />
        <Plans />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
