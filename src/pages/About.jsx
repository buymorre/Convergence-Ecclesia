import Navbar from "@/components/home/Navbar";
import PageHero from "@/components/home/PageHero";
import Distinctives from "@/components/home/Distinctives";
import Theology from "@/components/home/Theology";
import Pathway from "@/components/home/Pathway";
import Footer from "@/components/home/Footer";
import heroImage from "@/assets/images/opportunity_photo.jpeg";

export default function About() {
  return (
    <div className="bg-obsidian min-h-screen">
      <Navbar />
      <PageHero
        eyebrow="Who We Are"
        title="About The Convergence Ecclesia"
        subtitle="A catalytic ecosystem where diverse leaders converge around a shared Kingdom purpose."
        image={heroImage}
      />
      <Distinctives />
      <Theology />
      <Pathway />
      <Footer />
    </div>
  );
}