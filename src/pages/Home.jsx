import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import Vision from "@/components/home/Vision";
import Mission from "@/components/home/Mission";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="bg-obsidian min-h-screen">
      <Navbar />
      <Hero />
      <Vision />
      <Mission />
      <Footer />
    </div>
  );
}